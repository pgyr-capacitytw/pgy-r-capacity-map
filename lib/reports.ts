// 「回報處理狀況」頁的資料:新的一筆加在最上面。不寫回報者是誰。
export type Report = { date: string; issue: string; status: string; detail: string };

export const REPORTS: Report[] = [
  {
    date: "115/12/28",
    issue: "選「全台」看眼科容額時沒看到花蓮慈濟，選「東部」卻顯示每年都有 2 名。",
    status: "已確認資料無誤",
    detail: "花蓮慈濟眼科 110 學年度起每年都是 2 名，選「全台」時也有列出。首頁列表依縣市由北到南排，花蓮在最後面；眼科頁依 115 學年度名額排序，花蓮慈濟排在 26 家中的第 17 家。",
  },
];
