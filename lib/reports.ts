// 「回報處理狀況」頁的資料:新的一筆加在最上面。不寫回報者是誰。
// question:原本的問題;reply:回覆;change:改了什麼(沒改也要寫)
export type Report = { date: string; question: string; reply: string; change: string };

export const REPORTS: Report[] = [
  {
    date: "115/12/28",
    question: "系統點「全台」眼科看容額，沒有顯示花蓮慈濟，但是點「東部」眼科卻顯示每年都有 2 位，是不是全台顯示有錯？",
    reply: "花蓮慈濟在「全台」裡有列出，只是位置比較後面：首頁列表依縣市由北到南排，花蓮在最後一列；眼科頁依 115 學年度名額排序，花蓮慈濟在 26 家中的第 17 家。花蓮慈濟眼科 110 學年度起每年都是 2 名。",
    change: "資料與程式未修改。",
  },
];
