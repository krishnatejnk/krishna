import { expect, test } from "@playwright/test";

test.describe("product advisor", () => {
  test("streams a recorded answer and its products", async ({ page }) => {
    await page.goto("/work/spa-advisor");
    const demo = page.getByRole("region", { name: "Product advisor demo" });
    await demo.getByRole("button", { name: /cheaper/ }).click();
    await expect(demo.getByText("Searching the catalogue").first()).toBeVisible();
    await expect(demo.getByText("2 prices match the catalogue")).toBeVisible();
    await expect(demo.getByRole("listitem")).toHaveCount(2, { timeout: 10_000 });
    await expect(demo.getByRole("status")).toContainText("Answer: Try the Gehwol Med Salve");
  });

  test("says so when the shop has nothing suitable", async ({ page }) => {
    await page.goto("/work/spa-advisor");
    await page.getByRole("button", { name: "Do you sell shampoo?" }).click();
    await expect(page.getByText(/shortened here/)).toBeVisible({ timeout: 10_000 });
    await expect(page.getByRole("region", { name: "Product advisor demo" }).getByRole("listitem")).toHaveCount(0);
  });

  test("can be stopped", async ({ page }) => {
    await page.goto("/work/spa-advisor");
    await page.getByRole("button", { name: /cheaper/ }).click();
    await page.getByRole("button", { name: "Stop" }).click();
    await expect(page.getByText("You stopped this answer.")).toBeVisible();
  });

  test("recovers from a dropped connection", async ({ page }) => {
    await page.goto("/work/spa-advisor");
    await page.getByRole("button", { name: "Test a dropped connection" }).click();
    await expect(page.getByText("so this answer is incomplete")).toBeVisible({ timeout: 10_000 });
    await page.getByRole("button", { name: "Ask again" }).click();
    await expect(page.getByText(/^Took 2.0 s/)).toBeVisible({ timeout: 10_000 });
  });
});

test("shows an error when the host closes a dropped stream cleanly", async ({ page }) => {
  // Vercel ends the response normally when the function's stream fails.
  await page.route("**/api/replay*", (route) =>
    route.fulfill({
      contentType: "application/x-ndjson",
      body: '{"type":"searching"}\n{"type":"checked","prices":2,"grounded":true}\n{"type":"text","delta":"Try the "}\n',
    }),
  );
  await page.goto("/work/spa-advisor");
  await page.getByRole("button", { name: "Something cheaper than my heel foam" }).click();
  await expect(page.getByText("so this answer is incomplete")).toBeVisible();
});

test("arrow keys walk through the agent run", async ({ page }) => {
  await page.goto("/work/agent-runs");
  await page.getByRole("tab", { name: /Fact-checker.*Failed/ }).focus();
  await expect(page.getByRole("tabpanel")).toContainText("Exports finish in under ten seconds");
  await page.keyboard.press("ArrowDown");
  await expect(page.getByRole("tabpanel")).toContainText("Rewrites with the failed claim attached");
});

test("the puppet waits for Play when motion is reduced", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/work/shadow-puppets");
  const canvas = page.locator("canvas");
  const picture = () => canvas.evaluate((c: HTMLCanvasElement) => c.toDataURL());
  await expect.poll(() => canvas.evaluate((c: HTMLCanvasElement) => c.getContext("2d")!.getImageData(480, 400, 1, 1).data[0])).toBeGreaterThan(0);
  const before = await picture();
  await page.waitForTimeout(400);
  expect(await picture()).toBe(before);
  await page.getByRole("button", { name: "Play" }).click();
  await expect.poll(picture).not.toBe(before);
});

test("an approval needs a reason, and focus returns afterwards", async ({ page }) => {
  await page.goto("/system");
  const review = page.getByRole("button", { name: "Review" });
  await review.click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("button", { name: "Approve" }).click();
  await expect(dialog.getByLabel("Reason")).toBeFocused();
  await expect(dialog.getByLabel("Reason")).toHaveAccessibleDescription(/Give a short reason/);
  await page.keyboard.press("Escape");
  await expect(review).toBeFocused();
  await review.click();
  await dialog.getByLabel("Reason").fill("Water is near the wiring");
  await dialog.getByRole("button", { name: "Approve" }).click();
  await expect(page.getByText("You said: Water is near the wiring")).toBeVisible();
});

test("the theme choice survives a reload", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Switch between light and dark" }).click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("the contact form explains what's missing", async ({ page }) => {
  await page.goto("/#contact");
  await page.getByRole("button", { name: "Write the email" }).click();
  await expect(page.getByLabel("Your name")).toBeFocused();
  await expect(page.getByText("Add your name so I know who's writing.")).toBeVisible();
});

test("the phone menu goes to a section", async ({ page, isMobile }) => {
  test.skip(!isMobile, "The menu button only shows on phones");
  await page.goto("/system");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("dialog").getByRole("link", { name: "Experience" }).click();
  await expect(page).toHaveURL("/#experience");
  await expect(page.getByRole("heading", { name: "Boats, trucks and trades" })).toBeInViewport();
});
