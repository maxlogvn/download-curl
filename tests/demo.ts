import { curl } from "../src";

const DOWNLOAD_URL = "https://download.com.vn/google-chrome-8641";
const data = await curl(DOWNLOAD_URL);
console.log(data);
