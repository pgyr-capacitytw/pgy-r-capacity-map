"use client";
import { useState } from "react";

// 頁尾的「關於」:和分享本站一樣的彈出視窗
export default function AboutSite({ spec, pgy }: { spec: string; pgy: string }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <button type="button" className="linkish" onClick={() => setOpen(true)}>關於</button>
      {open && (
        <div className="welcome share-pop" role="dialog" aria-modal="true" aria-label="關於本站" onClick={(e) => e.target === e.currentTarget && close()}>
          <div className="welcome-box">
            <div className="welcome-head"><h2>關於本站</h2><p>整理：醫學生 LHS</p></div>
            <div className="welcome-body about-text">
              <p>想比較各醫院 PGY 和各科名額，原本要一年一年翻衛福部公告，所以整理成這個網站。</p>
              <p>資料全部來自衛福部公告：專科 {spec} 學年度、PGY {pgy} 學年度。表格裡的數字可以點回原始公告，完整清單在<a href="/sources/">原始公告</a>。</p>
              <p>每天查衛福部有沒有新公告，有的話整理後更新。</p>
              <p>本站非官方網站，實際名額以衛福部及各醫院公告為準。</p>
            </div>
            <div className="share-actions"><button type="button" className="go" onClick={close}>關閉</button></div>
          </div>
        </div>
      )}
    </>
  );
}
