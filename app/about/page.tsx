import Link from "next/link";
import { data } from "@/lib/data";

export const metadata = { title: "關於｜PGY/R 容額地圖", alternates: { canonical: "/about/" } };

export default function About() {
  const specYears = Object.values(data.specialties).flatMap((s) => Object.keys(s.years)).map(Number);
  const pgyYears = data.hospitals.flatMap((h) => Object.keys(h.pgy)).map(Number);
  const range = (ys: number[]) => `${Math.min(...ys)}–${Math.max(...ys)}`;
  return (
    <>
      <h1>關於本站</h1>
      <p>
        我是醫學生 LHS。想知道各醫院 PGY 和各科有幾個名額，原本要一年一年翻衛福部的公告檔案，很難比較，
        所以整理成這個網站。
      </p>

      <h2>資料來源</h2>
      <p>
        全部來自衛福部公告：專科醫師訓練容額 {range(specYears)} 學年度，PGY 訓練容額 {range(pgyYears)} 學年度。
        表格裡的數字可以點回原始公告，完整清單在<Link href="/sources/">原始公告</Link>。
      </p>

      <h2>多久更新</h2>
      <p>每天查衛福部有沒有新公告，有的話整理後更新。頁首會顯示資料更新日期。</p>

      <h2>注意</h2>
      <p>本站不是官方網站，和衛福部及各醫院無關。實際名額以衛福部及各醫院公告為準。</p>

      <h2>聯絡</h2>
      <p>
        發現錯誤或有建議，可以用頁尾的信箱，或寫信到 <a href="mailto:capacitymaplhs@icloud.com">capacitymaplhs@icloud.com</a>。
        程式碼和資料都公開在 <a href="https://github.com/pgyr-capacitytw/pgy-r-capacity-map" target="_blank" rel="noreferrer">GitHub</a>。
      </p>
    </>
  );
}
