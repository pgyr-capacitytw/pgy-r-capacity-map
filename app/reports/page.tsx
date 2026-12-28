import { REPORTS } from "@/lib/reports";

export const metadata = { title: "回報處理狀況｜PGY/R 容額地圖", alternates: { canonical: "/reports/" } };

export default function Reports() {
  return (
    <>
      <h1>回報處理狀況</h1>
      <p className="note">頁尾信箱收到的回報及處理結果，新的在上面。</p>
      <ul className="reports">
        {REPORTS.map((r) => (
          <li key={r.date + r.content}>
            <dl>
              <dt>回報日期</dt><dd>{r.date}</dd>
              <dt>回報內容</dt><dd>{r.content}</dd>
              <dt>回覆</dt><dd>{r.reply}</dd>
              <dt>處理結果</dt><dd>{r.result}</dd>
            </dl>
          </li>
        ))}
      </ul>
    </>
  );
}
