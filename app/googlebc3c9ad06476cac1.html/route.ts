// Google Search Console 驗證檔（放 public/ 的 .html 在 Vercel 上會 404，所以改用路由輸出同樣內容）
export const dynamic = "force-static";

export function GET() {
  return new Response("google-site-verification: googlebc3c9ad06476cac1.html", {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
