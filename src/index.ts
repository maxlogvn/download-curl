import { Curl } from "./curl";
import { chromium } from "playwright-core";

export async function curl(curl_link: string) {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto(curl_link, { waitUntil: "networkidle" });

  const curl = new Curl(curl_link);
  const title = await curl.getTitle(page);
  const thumbnail = await curl.getThumbnail(page);
  const content = await curl.getContent(page);
  const directDownload = await curl.getDirectLink(page);

  await browser.close();

  return {
    title: title,
    thumbnail: thumbnail,
    direct_download: directDownload,
    content: content,
  };
}
