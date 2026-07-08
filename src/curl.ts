import { Page } from "playwright-core";

export class Curl {
  readonly url: string;

  constructor(url: string) {
    this.url = url;
  }

  async getId() {}
  async getTile(page: Page) {
    return (await page.locator("h1").first().textContent())?.trim() ?? "";
  }
  async getThumbnail(page: Page) {
    return (
      (
        await page
          .locator(".screenshots .featured-image img")
          .getAttribute("src")
      )?.trim() ?? ""
    );
  }
  async getContent(page: Page) {
    return (await page.locator(".textview").first().innerHTML())?.trim() ?? "";
  }
  async getDirectLink(page: Page) {
    return (
      (await page.locator("#permalink").getAttribute("downloadurl"))?.trim() ??
      ""
    );
  }
}
