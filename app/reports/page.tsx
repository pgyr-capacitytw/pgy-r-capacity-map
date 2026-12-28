import { REPORTS } from "@/lib/reports";

export const metadata = { title: "回報處理狀況｜PGY/R 容額地圖", alternates: { canonical: "/reports/" } };

export default function Reports() {
  return (
    <>
      <h1>回報處理狀況</h1>
      <p className="note">透過頁尾信箱收到的回報，處理結果列在這裡，新的在上面。</p>
      <ul className="reports">
        {REPORTS.map((r) => (
          <li key={r.date + r.issue}>
            <div className="reports-head">
              <span className="muted small">{r.date}</span>
              <span className="reports-status">{r.status}</span>
            </div>
            <p className="reports-issue">{r.issue}</p>
            <p className="small muted">{r.detail}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
