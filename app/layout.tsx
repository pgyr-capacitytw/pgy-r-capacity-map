import type { Metadata, Viewport } from "next";
import Header from "@/components/Header";
import { data } from "@/lib/data";
import ReportForm from "@/components/ReportForm";
import Welcome from "@/components/Welcome";
import ShareSite from "@/components/ShareSite";
import AboutSite from "@/components/AboutSite";
import { NOTION_URL, SITE_UPDATED } from "@/lib/site";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const TITLE = "PGY/R 容額地圖", HOME_TITLE = "PGY/R 容額地圖｜各醫院 PGY 容額與住院醫師訓練容額",
  DESC = `查台灣各醫院的 PGY 容額與住院醫師（R1）訓練容額，各科別容額可依地區比較，含 97 到 ${data.meta.specLatestYear} 學年歷年變化，資料整理自衛福部公告。`;
// 分享連結時的預覽(LINE、FB 等):各頁都用網站名稱和大圖,不跟著分頁標題變
export const metadata: Metadata = {
  metadataBase: new URL("https://pgyr-capacitytw.vercel.app"),
  title: HOME_TITLE, description: DESC, alternates: { canonical: "/" },
  keywords: ["PGY 容額", "PGY1", "PGY2", "住院醫師容額", "PGY容額", "科別容額", "各科住院醫師容額", "住院醫師名額", "住院醫師訓練容額", "專科醫師容額", "專科醫師訓練容額", "R1 名額", "各醫院名額", "選科", "內科", "外科", "家醫科", "皮膚科", "衛福部公告", "醫院 PGY 名額"],
  openGraph: { title: TITLE, description: DESC, siteName: TITLE, type: "website", locale: "zh_TW", images: [{ url: "/og-v1.png", width: 1280, height: 640, alt: TITLE }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/og-v1.png"] },
};
const range = (ys: string[]) => { const n = ys.map(Number); return `${Math.min(...n)}–${Math.max(...n)}`; };
export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function Layout({ children }: { children: React.ReactNode }) {
  const { meta } = data;
  return (
    <html lang="zh-Hant-TW">
      <body>
        <Header updated={[meta.specLatestDate, meta.pgyLatestDate, SITE_UPDATED].sort().at(-1)!} />
        <main>{children}</main>
        <footer>
          <ReportForm />
          <p>
            本站整理衛生福利部公告的 PGY 及專科醫師訓練容額，僅供參考。實際名額以衛福部及各醫院最新公告為準；
            公告常有回溯修正，本站可能尚未更新。本站非官方網站，與衛福部及各醫院無關。
          </p>
          <p>
            評鑑層級整理自衛福部醫院評鑑合格名單，地圖位置來自國土測繪中心醫療設施資料。
            最新公告日期：專科 {meta.specLatestDate}，PGY {meta.pgyLatestDate}。
          </p>
          <p className="links">
            <a href="/sources/">原始公告</a>
            <a href="https://dep.mohw.gov.tw/DOMA/fp-2713-46862-106.html" target="_blank" rel="noreferrer">專科容額公告頁</a>
            <a href="https://dep.mohw.gov.tw/DOMA/lp-964-106.html" target="_blank" rel="noreferrer">PGY 公告專區</a>
          </p>
          <p>
            整理：LHS｜<AboutSite spec={range(Object.values(data.specialties).flatMap((s) => Object.keys(s.years)))} pgy={range(data.hospitals.flatMap((h) => Object.keys(h.pgy)))} />｜<a href="mailto:capacitymaplhs@icloud.com">capacitymaplhs@icloud.com</a>｜
            <a href="https://github.com/pgyr-capacitytw/pgy-r-capacity-map" target="_blank" rel="noreferrer">原始碼 GitHub</a>｜
            <a href={NOTION_URL} target="_blank" rel="noreferrer">Notion 資料庫</a>｜<ShareSite />｜資料 CC BY 4.0、程式碼 MIT
          </p>
        </footer>
        <Welcome />
        <Analytics />
      </body>
    </html>
  );
}
