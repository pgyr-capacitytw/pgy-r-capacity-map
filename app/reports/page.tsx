import { REPORTS } from "@/lib/reports";

export const metadata = { title: "回報處理狀況｜PGY/R 容額地圖", alternates: { canonical: "/reports/" } };

export default function Reports() {
  return (
    <>
      <h1>回報處理狀況</h1>
      <p className="note">透過頁尾信箱收到的回報和我的回覆，新的在上面。</p>
      <ul className="reports">
        {REPORTS.map((r) => (
          <li key={r.date + r.question}>
            <div className="muted small">{r.date}</div>
            <dl>
              <dt>問題</dt><dd>{r.question}</dd>
              <dt>回覆</dt><dd>{r.reply}</dd>
              <dt>修改</dt><dd>{r.change}</dd>
            </dl>
          </li>
        ))}
      </ul>
    </>
  );
}
