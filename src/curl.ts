import { Page } from "playwright-core";

export class Curl {
  readonly url: string;

  constructor(url: string) {
    this.url = url;
  }

  // Lấy id của bài viết/nội dung (chưa implement)
  async getId() {}

  // Lấy tiêu đề bài viết (thẻ h1 đầu tiên trên trang)
  async getTitle(page: Page): Promise<string> {
    const title = await page.locator("h1").first().textContent();
    return title?.trim() ?? "";
  }

  // Lấy link ảnh thumbnail (ảnh đại diện trong phần screenshots)
  async getThumbnail(page: Page): Promise<string> {
    const thumbnailUrl = await page
      .locator(".screenshots .featured-image img")
      .getAttribute("src");
    return thumbnailUrl?.trim() ?? "";
  }

  // Lấy nội dung HTML của bài viết (phần textview)
  async getContent(page: Page): Promise<string> {
    const html = await page.locator(".textview").first().innerHTML();
    return html?.trim() ?? "";
  }

  // Lấy direct link (link tải trực tiếp) từ nút permalink
  async getDirectLink(page: Page): Promise<string> {
    const downloadUrl = await page
      .locator("#permalink")
      .getAttribute("downloadurl");
    return downloadUrl?.trim() ?? "";
  }
}
