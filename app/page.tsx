import Finder from "@/components/Finder";
import { buildCards } from "@/lib/cards";
import { data } from "@/lib/data";

const URL_BASE = "https://pgyr-capacitytw.vercel.app/";
// 給搜尋引擎看的結構化資料(畫面上不顯示)
const jsonLd = [
  { "@context": "https://schema.org", "@type": "WebSite", name: "PGY/R 容額地圖", url: URL_BASE, inLanguage: "zh-Hant-TW" },
  { "@context": "https://schema.org", "@type": "Dataset", name: "台灣 PGY 容額與住院醫師訓練容額", url: URL_BASE,
    description: `台灣各醫院 PGY 訓練容額（108 到 ${data.meta.pgyLatestYear} 學年）與各科別住院醫師（R1）訓練容額（97 到 ${data.meta.specLatestYear} 學年），整理自衛生福利部公告。`,
    keywords: ["PGY 容額", "住院醫師訓練容額", "專科醫師訓練容額", "科別容額"], inLanguage: "zh-Hant-TW",
    license: "https://creativecommons.org/licenses/by/4.0/", creator: { "@type": "Person", name: "LHS" },
    isBasedOn: ["https://dep.mohw.gov.tw/DOMA/fp-2713-46862-106.html", "https://dep.mohw.gov.tw/DOMA/lp-964-106.html"],
    spatialCoverage: "台灣" },
];

export default function Page() {
  const { depts, cards } = buildCards();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <h1 className="sr-only">容額地圖：各醫院 PGY 容額與住院醫師訓練容額</h1>
      <Finder cards={cards} depts={depts} />
    </>
  );
}
