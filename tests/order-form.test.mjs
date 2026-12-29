// The order form must send what the visitor asked for.
//
//   npm run build
//   PLAYWRIGHT_FROM=/path/to/a/project/with/playwright/ node --test tests/*.test.mjs
//
// Tests run on the exported site in out/. Set BASE to test a running site instead.
// Sending is always intercepted and other hosts are blocked, so no lead goes out.
import { after, before, describe, test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

const { chromium } = createRequire(process.env.PLAYWRIGHT_FROM || import.meta.url)("playwright");
const OUT = path.resolve(import.meta.dirname, "../out");
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".webp": "image/webp", ".svg": "image/svg+xml" };

let base = process.env.BASE;
let server;
let browser;

before(async () => {
  if (!base) {
    server = createServer((req, res) => {
      const name = decodeURIComponent(new URL(req.url, "http://x").pathname);
      const file = [name, `${name}.html`, `${name}index.html`]
        .map((f) => path.join(OUT, f))
        .find((f) => f.startsWith(OUT) && existsSync(f) && statSync(f).isFile());
      if (!file) return res.writeHead(404).end();
      res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" });
      res.end(readFileSync(file));
    });
    await new Promise((done) => server.listen(0, "127.0.0.1", done));
    base = `http://127.0.0.1:${server.address().port}`;
  }
  browser = await chromium.launch();
});

after(async () => {
  await browser?.close();
  server?.close();
});

async function visit(url, run) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  try {
    const page = await context.newPage();
    const leads = [];
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.route("**/*", (route) => {
      const target = route.request().url();
      if (target.includes("/api/submit")) {
        leads.push(route.request().postDataJSON());
        return route.fulfill({ status: 200, contentType: "application/json", body: '{"success":true}' });
      }
      return target.startsWith(base) ? route.continue() : route.abort();
    });
    await page.goto(base + url);
    // The menu announces itself to the bottom bar once the page is interactive
    await page.waitForFunction(() => document.querySelector(".floating-cta")?.children.length === 3 || !document.querySelector("#menu-builder-app"));
    await page.waitForTimeout(200);
    await run({ page, leads });
    assert.deepEqual(errors, []);
  } finally {
    await context.close();
  }
}

const guestsInput = (page) => page.locator(".guests-card .qty-input");
async function typeGuests(page, n) {
  await guestsInput(page).fill(String(n));
  await guestsInput(page).blur();
}
async function pick(page, ...names) {
  for (const name of names) await page.getByRole("checkbox", { name, exact: true, includeHidden: true }).evaluate((el) => el.closest(".dish-option").click());
}
async function send(page, leads, expected = 1) {
  await page.fill("#menu-lead-form [name=name]", "בדיקה");
  await page.fill("#menu-lead-form [name=phone]", "0521234567");
  await page.click("#menu-lead-form button[type=submit]");
  if (expected) await page.locator(".lead-success-card").waitFor();
  else await page.waitForTimeout(300);
  assert.equal(leads.length, expected);
  return leads[0];
}
const wholeShabbat = (page) => page.getByRole("radio", { name: /3 סעודות/ });

describe("order form", { concurrency: 4 }, () => {
  for (const [url, typed] of [["/shabbat-chatan", 32], ["/brit", 47], ["/bar-mitzvah", 82], ["/holidays/passover", 12]]) {
    test(`${url}: ${typed} guests stay ${typed}`, () => visit(url, async ({ page, leads }) => {
      await typeGuests(page, typed);
      assert.equal(await guestsInput(page).inputValue(), String(typed));
      const lead = await send(page, leads);
      assert.match(lead.subject, new RegExp(`${typed} אורחים`));
      assert.match(lead.message, new RegExp(`כמות אורחים: ${typed} איש`));
    }));
  }

  test("below the minimum: number kept, explained, not sent, then fixed", () => visit("/azkarot", async ({ page, leads }) => {
    await typeGuests(page, 20);
    assert.equal(await guestsInput(page).inputValue(), "20");
    assert.match(await page.innerText("#guests-error"), /30/);
    await send(page, leads, 0);
    assert.ok(await guestsInput(page).evaluate((el) => el === document.activeElement));
    await typeGuests(page, 30);
    assert.equal(await page.locator("#guests-error").count(), 0);
    assert.match((await send(page, leads)).subject, /30 אורחים/);
  }));

  test("empty guest field goes back to the minimum", () => visit("/brit", async ({ page }) => {
    await typeGuests(page, "");
    assert.equal(await guestsInput(page).inputValue(), "30");
  }));

  test("plus and minus still move by 5 and stop at the minimum", () => visit("/brit", async ({ page }) => {
    await page.getByRole("button", { name: "הוספת כמות אורחים" }).click();
    assert.equal(await guestsInput(page).inputValue(), "35");
    for (let i = 0; i < 3; i++) await page.getByRole("button", { name: "הפחתת כמות אורחים" }).click();
    assert.equal(await guestsInput(page).inputValue(), "30");
  }));

  test("Rosh Hashanah stays in multiples of 5, rounded up, and says so", () => visit("/holidays/rosh-hashanah", async ({ page, leads }) => {
    await typeGuests(page, 12);
    assert.equal(await guestsInput(page).inputValue(), "15");
    assert.match(await page.innerText(".guests-rounded"), /15/);
    assert.match((await send(page, leads)).subject, /ראש השנה, 15 אורחים/);
  }));

  for (const url of ["/shabbat-chatan", "/city/ashdod/shabbat-chatan"]) {
    test(`${url}: package button orders 3 meals at 149`, () => visit(url, async ({ page, leads }) => {
      await page.click(".package-btn");
      assert.ok(await wholeShabbat(page).isChecked());
      assert.equal(await page.locator(".menu-cat").count(), 0);
      await typeGuests(page, 40);
      assert.match(await page.innerText(".floating-cta"), /5,960/);
      const lead = await send(page, leads);
      assert.match(lead.subject, /^חבילת 3 סעודות: שבת חתן, 40 אורחים/);
      assert.match(lead.message, /₪149 לאורח/);
      assert.match(lead.message, /₪5,960/);
      assert.doesNotMatch(lead.message, /תפריט לא מלא|לא נבחרו מנות/);
    }));
  }

  test("city page opened from a Shabbat Chatan link: event and package", () => visit("/city/kiryat-gat?event=shabbat-chatan", async ({ page, leads }) => {
    await wholeShabbat(page).check();
    assert.match((await send(page, leads)).subject, /^חבילת 3 סעודות: שבת חתן, 30 אורחים/);
  }));

  test("dishes ticked before choosing the package are still sent, unpriced", () => visit("/shabbat-chatan", async ({ page, leads }) => {
    await pick(page, "קבב הבית", "אסאדו ביין");
    await wholeShabbat(page).check();
    const lead = await send(page, leads);
    assert.match(lead.message, /לא חושבו במחיר\):[\s\S]*קבב הבית[\s\S]*אסאדו ביין/);
    assert.match(lead.message, /₪4,470/);
  }));

  test("package, then back to one meal: regular price and dishes", () => visit("/shabbat-chatan", async ({ page, leads }) => {
    await pick(page, "קבב הבית");
    await wholeShabbat(page).check();
    await page.getByRole("radio", { name: /סעודה אחת/ }).check();
    const lead = await send(page, leads);
    assert.match(lead.subject, /^הזמנת תפריט: שבת חתן, 30 אורחים/);
    assert.match(lead.message, /קבב הבית[\s\S]*₪1,740/);
    assert.doesNotMatch(lead.message, /149/);
  }));

  for (const url of ["/", "/brit", "/city/ashdod", "/holidays/passover"]) {
    test(`${url}: no package choice`, () => visit(url, async ({ page }) => {
      assert.equal(await page.locator(".order-choice").count(), 0);
    }));
  }

  test("prices of a regular order are unchanged", () => visit("/hina", async ({ page, leads }) => {
    await typeGuests(page, 50);
    await pick(page, "רול טלה", "פילה סלמון נורבגי", "אסאדו ביין", "מגש קינוחים (60 יחידות)");
    // 50 x (58 + 25 + 7) + 180
    assert.match((await send(page, leads)).message, /₪4,680/);
  }));

  for (const [url, event] of [["/city/holon?event=brit", "ברית"], ["/city/kiryat-gat?event=azkarot", "אזכרה או שבעה"], ["/holidays/passover", "פסח"]]) {
    test(`${url}: both forms know the event is ${event}`, () => visit(url, async ({ page, leads }) => {
      const quick = page.locator(".quick-contact-form");
      assert.equal(await quick.locator("[name=eventType]").inputValue(), event);
      assert.match((await send(page, leads)).subject, new RegExp(event));
      await quick.locator("[name=name]").fill("בדיקה");
      await quick.locator("[name=phone]").fill("0521234567");
      await quick.locator("button[type=submit]").click();
      await page.locator(".quick-contact-done").waitFor();
      assert.match(leads[1].subject, new RegExp(event));
    }));
  }

  test("a visitor can change or clear the page's event", () => visit("/brit", async ({ page, leads }) => {
    await page.fill("#menu-lead-form [name=eventType]", "");
    assert.equal(await page.inputValue("#menu-lead-form [name=eventType]"), "");
    await page.fill("#menu-lead-form [name=eventType]", "זבד הבת");
    assert.match((await send(page, leads)).subject, /זבד הבת/);
  }));

  test("notes reach the email", () => visit("/brit", async ({ page, leads }) => {
    await page.fill("#menu-lead-form [name=notes]", "אלרגיה לאגוזים");
    assert.match((await send(page, leads)).message, /הערות: אלרגיה לאגוזים/);
  }));

  test("short phone number is still refused", () => visit("/brit", async ({ page, leads }) => {
    await page.fill("#menu-lead-form [name=name]", "בדיקה");
    await page.fill("#menu-lead-form [name=phone]", "05212345");
    await page.click("#menu-lead-form button[type=submit]");
    await page.locator("#builder-form-error").waitFor();
    assert.equal(leads.length, 0);
  }));

  test("saved menu brings back the exact guest number", () => visit("/brit", async ({ page }) => {
    await typeGuests(page, 47);
    await pick(page, "קבב הבית");
    await page.waitForTimeout(200);
    await page.reload();
    await page.locator(".saved-menu-note").waitFor();
    assert.equal(await guestsInput(page).inputValue(), "47");
  }));
});
