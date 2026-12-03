import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const next = (page: Page) => page.getByRole("button", { name: "Next step", exact: true }).click();
async function advance(page: Page, count: number) { for (let i = 0; i < count; i++) await next(page); }
const checks = (page: Page) => page.getByRole("region", { name: "Checks", exact: true });

test.beforeEach(async ({ page }) => { await page.setViewportSize({ width: 1366, height: 768 }); await page.goto("/"); });

test("initial workspace, control placement, and desktop fit at every workflow boundary", async ({ page }) => {
  await expect(page).toHaveTitle("Bank of America Demo");
  await expect(page.getByRole("tab", { name: /Release evidence/ })).toHaveAttribute("aria-selected", "true");
  await expect(page.getByText("Analysis pending", { exact: false })).toBeVisible();
  await expect(page.getByRole("button", { name: "Previous step" })).toBeDisabled();
  await expect(page.getByRole("article", { name: "Document MAN-014" })).toBeVisible();
  for (const workflow of ["Release evidence", "Close variance", "Servicing documents"]) {
    await page.getByRole("tab", { name: new RegExp(workflow) }).click();
    await advance(page, 4);
    const dimensions = await page.evaluate(() => {
      const frame = document.querySelector(".demo-frame")!.getBoundingClientRect();
      const controls = [...document.querySelectorAll('header button, header [role="progressbar"]')].map((e) => e.getBoundingClientRect().bottom);
      return { height: document.documentElement.scrollHeight, viewport: window.innerHeight, boundary: document.querySelector(".human-boundary")!.getBoundingClientRect().bottom, frame: frame.bottom, controlsBefore: controls.every((bottom) => bottom <= frame.top) };
    });
    expect(dimensions.height).toBeLessThanOrEqual(dimensions.viewport);
    expect(dimensions.frame).toBeLessThanOrEqual(768);
    expect(dimensions.boundary).toBeLessThanOrEqual(768);
    expect(dimensions.controlsBefore).toBe(true);
    const essentialsVisible = await page.evaluate(() => {
      const region = document.querySelector(".checks-scroll")!.getBoundingClientRect();
      const selector = document.querySelector(".reconciliation") ? ".reconciliation dd" : ".finding.flag h4";
      return [...document.querySelectorAll(selector)].every((e) => {
        const box = e.getBoundingClientRect();
        return box.top >= region.top && box.bottom <= region.bottom;
      });
    });
    expect(essentialsVisible).toBe(true);
    await expect(page.locator("main").getByRole("tab")).toHaveCount(0);
    await expect(page.locator("main").getByRole("group", { name: "Playback controls" })).toHaveCount(0);
  }
});

test("release findings, evidence viewer, backward reveal, clean case, and review boundary", async ({ page }) => {
  await advance(page, 2);
  await expect(checks(page).getByRole("heading", { name: "Version mismatch", exact: true })).toBeVisible();
  await expect(checks(page).getByText("Rollback plan: missing", { exact: false })).toBeVisible();
  await checks(page).getByRole("button", { name: "Open evidence EVAL-014", exact: true }).first().click();
  await expect(page.getByRole("article", { name: "Document EVAL-014" })).toContainText("2.3");
  await page.getByRole("button", { name: "Previous step" }).click();
  await expect(checks(page).getByRole("heading", { name: "Version mismatch" })).toHaveCount(0);
  await expect(checks(page).getByText("Analysis pending", { exact: false })).toBeVisible();
  await page.getByLabel("Synthetic case").selectOption("REL-015");
  await expect(page.getByRole("article", { name: "Document MAN-015" })).toBeVisible();
  await advance(page, 4);
  await expect(checks(page).getByText("Ready for human review", { exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: "Play playback" })).toBeDisabled();
  await expect(checks(page).getByText("No readiness exceptions", { exact: true })).toBeVisible();
  await next(page);
  await expect(page.getByRole("dialog", { name: "Let's discuss" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Next step" })).toBeDisabled();
  await expect(page.getByRole("button", { name: "Let's discuss" })).toBeFocused();
});

test("close reconciles supported, unsupported, and residual amounts with local evidence", async ({ page }) => {
  await page.getByRole("tab", { name: /Close variance/ }).click();
  await advance(page, 3);
  const amounts = checks(page).getByRole("definition");
  await expect(amounts).toHaveText(["$120,000", "$110,000", "$80,000", "$30,000", "$10,000"]);
  await expect(page.getByText("Draft review note", { exact: true })).toBeVisible();
  await expect(page.locator(".review-note")).toContainText("$30,000 unsupported");
  await checks(page).getByRole("button", { name: "Open evidence SUP-021A", exact: true }).click();
  await expect(page.getByRole("article", { name: "Document SUP-021A" })).toBeVisible();
  await expect(page.getByRole("button", { name: /SUP-021B/ })).toHaveCount(0);
  await page.getByLabel("Synthetic case").selectOption("VAR-022");
  await advance(page, 4);
  await expect(checks(page).getByRole("definition")).toHaveText(["$40,000", "$40,000", "$40,000", "$0", "$0"]);
  await expect(checks(page).getByText("Ready for human review", { exact: true })).toBeVisible();
});

test("servicing scope, fixed-date expiry, missing register, and clean packet", async ({ page }) => {
  await page.getByRole("tab", { name: /Servicing documents/ }).click();
  await expect(page.locator(".assumption-badge")).toContainText("provisionally interprets");
  await advance(page, 3);
  await expect(checks(page).getByRole("heading", { name: "Authorization expired", exact: true })).toBeVisible();
  await expect(checks(page).getByText("Supporting register: missing", { exact: false })).toBeVisible();
  await checks(page).getByRole("button", { name: "Open evidence AUTH-031", exact: true }).first().click();
  await expect(page.getByRole("article", { name: "Document AUTH-031" })).toContainText("2026-02-28");
  await page.getByLabel("Synthetic case").selectOption("SRV-032");
  await advance(page, 4);
  await expect(checks(page).getByText("Ready for human review", { exact: true })).toBeVisible();
  await expect(checks(page).getByRole("heading", { name: "Authorization current", exact: true })).toBeVisible();
});

test("playback timers stop on all boundaries and restore saved workflow state", async ({ page }) => {
  await page.clock.install();
  await page.getByRole("button", { name: "Play playback" }).click();
  await page.clock.runFor(1800);
  await expect(page.getByText("Step 2 of 6", { exact: false })).toBeVisible();
  await page.getByRole("button", { name: "Pause playback" }).click();
  await page.clock.runFor(5400);
  await expect(page.getByText("Step 2 of 6", { exact: false })).toBeVisible();
  await page.getByRole("button", { name: "Play playback" }).click();
  await page.getByRole("tab", { name: /Close variance/ }).click();
  await page.clock.runFor(3600);
  await expect(page.getByText("Step 1 of 6", { exact: false })).toBeVisible();
  await page.getByRole("tab", { name: /Release evidence/ }).click();
  await expect(page.getByText("Step 2 of 6", { exact: false })).toBeVisible();
  await page.getByRole("button", { name: "Play playback" }).click();
  await page.clock.runFor(1800);
  await expect(page.getByText("Step 3 of 6", { exact: false })).toBeVisible();
  await page.getByRole("button", { name: "Reset workflow" }).click();
  await page.clock.runFor(3600);
  await expect(page.getByText("Step 1 of 6", { exact: false })).toBeVisible();
  await page.getByRole("button", { name: "Play playback" }).click();
  await page.getByLabel("Synthetic case").selectOption("REL-015");
  await page.clock.runFor(3600);
  await expect(page.getByText("Step 1 of 6", { exact: false })).toBeVisible();
  for (const button of ["Research & assumptions", "Let's discuss"]) {
    await page.getByRole("button", { name: "Play playback" }).click();
    await page.getByRole("button", { name: button, exact: true }).click();
    await page.clock.runFor(3600);
    await page.keyboard.press("Escape");
    await expect(page.getByText("Step 1 of 6", { exact: false })).toBeVisible();
  }
  await page.getByRole("button", { name: "Play playback" }).click();
  await page.clock.runFor(1800 * 10);
  await expect(page.getByText("Step 5 of 6", { exact: false })).toBeVisible();
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Play playback" })).toBeDisabled();
});

test("keyboard tabs, dialog focus trapping and restoration, research separation", async ({ page }) => {
  await page.getByRole("tab", { name: /Release evidence/ }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: /Close variance/ })).toBeFocused();
  await expect(page.getByRole("tab", { name: /Close variance/ })).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("End");
  await expect(page.getByRole("tab", { name: /Servicing documents/ })).toBeFocused();
  await page.keyboard.press("Home");
  await expect(page.getByRole("tab", { name: /Release evidence/ })).toBeFocused();
  await page.getByRole("button", { name: "Let's discuss", exact: true }).click();
  await expect(page.getByRole("button", { name: "Close dialog" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Close dialog" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Let's discuss", exact: true })).toBeFocused();
  await page.getByRole("button", { name: "Research & assumptions" }).click();
  const dialog = page.getByRole("dialog");
  await expect(dialog.getByText("Existing tools may already cover these checks.", { exact: true })).toBeVisible();
  await expect(dialog.getByRole("link")).toHaveCount(16);
  await page.keyboard.press("Shift+Tab");
  await expect(dialog.getByRole("link").last()).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Close dialog" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("button", { name: "Research & assumptions" })).toBeFocused();
  await expect(page.locator("main a[href^='http']")).toHaveCount(0);
});

test("AA accessibility including findings, mobile stacking, and reduced motion", async ({ page }) => {
  for (const workflow of ["Release evidence", "Close variance", "Servicing documents"]) {
    await page.getByRole("tab", { name: new RegExp(workflow) }).click();
    await advance(page, 4);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze();
    expect(results.violations).toEqual([]);
  }
  await page.getByRole("button", { name: "Let's discuss", exact: true }).click();
  expect((await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze()).violations).toEqual([]);
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Research & assumptions" }).click();
  expect((await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa"]).analyze()).violations).toEqual([]);
  await page.keyboard.press("Escape");
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [320, 390, 768]) {
    await page.setViewportSize({ width, height: 844 });
    for (const workflow of ["Release evidence", "Close variance", "Servicing documents"]) {
      await page.getByRole("tab", { name: new RegExp(workflow) }).click();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
      await expect(page.getByRole("button", { name: "Reset workflow" })).toBeVisible();
      if (width <= 600) {
        const boxes = await page.locator(".panel").evaluateAll((elements) => elements.map((e) => e.getBoundingClientRect().top));
        expect(boxes[0]).toBeLessThan(boxes[1]);
        expect(boxes[1]).toBeLessThan(boxes[2]);
      }
    }
  }
  expect(await page.locator("button").first().evaluate((e) => getComputedStyle(e).transitionDuration)).toBe("0s");
});

test("no runtime external requests or unsupported visible identity claims", async ({ page }) => {
  const external: string[] = [];
  page.on("request", (request) => { if (!request.url().startsWith("http://127.0.0.1:4817/")) external.push(request.url()); });
  await page.reload();
  for (const workflow of ["Release evidence", "Close variance", "Servicing documents"]) {
    await page.getByRole("tab", { name: new RegExp(workflow) }).click();
    await advance(page, 4);
    await expect(page.locator("body")).not.toContainText(/\b(Sid|Brandon|Soverflow|Kathryn|Moncur|Approved)\b/);
  }
  expect(external).toEqual([]);
});
