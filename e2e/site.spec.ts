import { test, expect } from "@playwright/test";

test.describe("Dutch browser", () => {
  test.use({ locale: "nl-NL" });
  test("root redirects to /nl", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/\/nl$/);
    await expect(page.locator("html")).toHaveAttribute("lang", "nl");
  });
});

test.describe("English browser", () => {
  test.use({ locale: "en-GB" });
  test("root redirects to /en (Accept-Language detection)", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL(/\/en$/);
  });
});

test("language switch keeps the same page with a localized slug", async ({ page }) => {
  await page.goto("/nl/hoe-het-werkt");
  await page.getByRole("button", { name: "English" }).first().click();
  await expect(page).toHaveURL(/\/en\/how-it-works$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.getByRole("button", { name: "Nederlands" }).first().click();
  await expect(page).toHaveURL(/\/nl\/hoe-het-werkt$/);
});

test("lead form: validation, multi-step flow and thank-you page", async ({ page }) => {
  await page.goto("/en");

  // Hero mini form validates, then hands over to the full form
  await page.getByRole("button", { name: "Get my offer" }).click();
  await expect(page.getByText("This field is required.").first()).toBeVisible();
  await page.getByLabel("Postcode").fill("3511 AB");
  await page.getByLabel("No.").fill("10");
  await page.getByLabel("Property type").selectOption("apartment");
  await page.getByRole("button", { name: "Get my offer" }).click();
  await expect(page).toHaveURL(/\/en\/get-an-offer$/);

  // Step 1 is prefilled from the hero
  await expect(page.getByLabel("Postcode")).toHaveValue("3511 AB");
  await page.getByLabel("City").fill("Utrecht");
  await page.getByRole("button", { name: "Next" }).click();

  // Step 2
  await page.getByText("Fully rented").click();
  await page.getByLabel("Type of rent").selectOption("free");
  await page.getByText("Good", { exact: true }).click();
  await page.getByRole("button", { name: "Next" }).click();

  // Step 3
  await page.getByLabel("Reason for selling").selectOption("retirement");
  await page.getByText("As soon as possible").click();
  await page.getByRole("button", { name: "Next" }).click();

  // Step 4: consent is required
  await page.getByLabel("First name").fill("Test");
  await page.getByLabel("Last name").fill("Owner");
  await page.getByLabel("Email address").fill("test@example.com");
  await page.getByLabel("Phone number").fill("06 12345678");
  await page.waitForTimeout(2600); // stay above the anti-bot time trap
  await page.getByRole("button", { name: "Send request" }).click();
  await expect(page.getByText("Please give consent so we can contact you.")).toBeVisible();
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Send request" }).click();

  await expect(page).toHaveURL(/\/en\/thank-you$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Thank you, Test!");
  await expect(page.getByText(/HB-\d{6}-[A-Z0-9]{4}/)).toBeVisible();
});

test("unknown pages render the branded 404", async ({ page }) => {
  const res = await page.goto("/en/does-not-exist");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("never existed");
});

test("no horizontal overflow on key pages", async ({ page }) => {
  for (const path of ["/nl", "/en/get-an-offer", "/nl/voor-eigenaren", "/en/contact"]) {
    await page.goto(path);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow, path).toBeLessThanOrEqual(0);
  }
});
