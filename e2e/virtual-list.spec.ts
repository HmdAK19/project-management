import { expect, test } from "@playwright/test";

test.describe("large virtual list", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/e2e/fixtures/virtual-list.html");
  });

  test("keeps the DOM bounded while rendering ten thousand records", async ({
    page,
  }) => {
    await expect(page.getByTestId("item-count")).toHaveText("10000");
    const renderedItems = page.getByTestId("virtual-item");

    await expect(renderedItems.first()).toBeVisible();
    expect(await renderedItems.count()).toBeLessThan(100);
  });

  test("loads the next page once and preserves the scroll position", async ({
    page,
  }) => {
    const scroller = page.getByLabel("Large virtual list");
    await expect(scroller).toBeVisible();

    const scrollTopBefore = await scroller.evaluate((element) => {
      element.scrollTop = element.scrollHeight;
      return element.scrollTop;
    });

    await expect(page.getByTestId("request-count")).toHaveText("1");
    await expect(page.getByTestId("item-count")).toHaveText("10100");
    await expect(page.getByText("Virtual item 9999")).toBeVisible();

    const scrollTopAfter = await scroller.evaluate(
      (element) => element.scrollTop,
    );
    expect(scrollTopAfter).toBeGreaterThanOrEqual(scrollTopBefore);
    await scroller.evaluate((element) => {
      element.scrollTop = element.scrollHeight;
    });
    await expect(page.getByText("Virtual item 10099")).toBeVisible();
    await page.waitForTimeout(150);
    await expect(page.getByTestId("request-count")).toHaveText("1");
    expect(await page.getByTestId("virtual-item").count()).toBeLessThan(100);
  });
});
