# download-curl

Thư viện trích xuất thông tin tải xuống từ trang download.com.vn sử dụng Playwright.

## Cài đặt

```bash
npm install github:maxlogvn/download-curl
npx playwright install chromium
```

## Sử dụng

```ts
import { curl } from "download-curl";

const data = await curl("https://download.com.vn/google-chrome-8641");
console.log(data);
// {
//   title: "Google Chrome 150 Trình duyệt web nhanh và bảo mật Chrome",
//   thumbnail: "https://st.download.com.vn/data/image/2022/03/30/Chrome-200.png",
//   content: "...",
//   direct_download: "https://fa.getpedia.net/data?q===..."
// }
```

## Chạy thử

```bash
npm run demo
```
