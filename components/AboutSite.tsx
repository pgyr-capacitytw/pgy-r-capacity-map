"use client";
import { useState } from "react";

// 頁尾的「關於」:和分享本站一樣的彈出視窗,文字是作者自己寫的
const ext = { target: "_blank", rel: "noreferrer" } as const;

export default function AboutSite() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <button type="button" className="linkish" onClick={() => setOpen(true)}>關於</button>
      {open && (
        <div className="welcome share-pop about-pop" role="dialog" aria-modal="true" aria-label="關於本站" onClick={(e) => e.target === e.currentTarget && close()}>
          <div className="welcome-box">
            <div className="welcome-head"><h2>關於本站</h2></div>
            <div className="welcome-body about-text">
          <p className="about-author">本站作者：LHS</p>
              <p>我是 2026 年申請 PGY 的<b>大六醫學生</b>。</p>
              <p>準備申請時，會想知道各醫院 PGY 收幾個人、哪幾家有我想走的科、這幾年名額是增加還是減少。這些數字其實都公開在衛福部，不過散在每一年的公告 PDF 裡，要一份一份下載下來對照，要花很多時間還是挺麻煩的。</p>
              <p>所以我把專科 97–115 學年度、PGY 108–115 學年度的公告整理起來，做成這個網站：</p>
              <ul>
                <li><b>容額地圖：</b>看各地區有哪些醫院、名額多少</li>
                <li><b>歷年變化：</b>看各科和 PGY 名額這幾年怎麼變</li>
                <li><b>我想要：</b>選幾個想走的科，找出同時都有的醫院</li>
              </ul>
              <p>系統每日會上<a href="https://dep.mohw.gov.tw/DOMA/" {...ext}>衛福部官網</a>查有沒有新公告並更新。而本站不是官方網站，實際名額請以衛福部及各醫院公告為準。</p>
              <p>本站程式碼和資料都已在 <a href="https://github.com/pgyr-capacitytw/pgy-r-capacity-map" {...ext}>GitHub 開源</a>，歡迎交流或提出建議，發現錯誤也可以透過<a href="mailto:capacitymaplhs@icloud.com">信箱</a>聯絡我。</p>
              <p>希望這個網站對正在申請 PGY 和住院醫師的人有幫助，也祝大家申請順利！覺得好用的話，歡迎分享給同學，或加入書籤方便之後查。</p>
            </div>
            <div className="share-actions"><button type="button" className="go" onClick={close}>關閉</button></div>
          </div>
        </div>
      )}
    </>
  );
}
