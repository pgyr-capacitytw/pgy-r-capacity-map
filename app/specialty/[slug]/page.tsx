import SpecialtyPicker from "@/components/SpecialtyPicker";
import SpecialtyView, { type Row } from "@/components/SpecialtyView";
import { data } from "@/lib/data";
import { cellOf, sharedSentence, shortName } from "@/lib/util";

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(data.specialties).map((slug) => ({ slug }));
type Props = { params: Promise<{ slug: string }> };
// 常見的簡稱，放進分頁標題讓搜尋簡稱也找得到
const ALIAS: Record<string, string> = { family: "家醫科", emergency: "急診科", radiology: "放射科", neurology: "神經內科" };

export async function generateMetadata({ params }: Props) {
  const s = data.specialties[(await params).slug];
  const alias = ALIAS[s.slug] ? `（${ALIAS[s.slug]}）` : "";
  return { title: `${s.name}${alias}住院醫師容額（R1）｜PGY/R 容額地圖`, alternates: { canonical: `/specialty/${s.slug}/` } };
}

export default async function Page({ params }: Props) {
  const s = data.specialties[(await params).slug];
  const opts = Object.values(data.specialties).map((x) => ({ slug: x.slug, name: x.name, now: !!x.years[data.meta.specLatestYear] }));
  const rows = new Map<string, Row>();
  for (const [y, v] of Object.entries(s.years)) {
    for (const [key, entries] of Object.entries(v.hospitals)) {
      let row = rows.get(key);
      if (!row) {
        const info = data.names[key];
        rows.set(key, (row = { key, label: shortName(key, data.names), county: info.county, years: {}, ...(info.slug && { slug: info.slug }),
          level: data.hospitals.find((h) => h.key === key)?.level ?? data.attrOf[key]?.level ?? null }));
      }
      const cell = cellOf(v, key);
      row.years[y] = {
        cell, shared: sharedSentence(cell, data.names), notes: [...new Set(entries.flatMap((e) => e.notes ?? []))],
        names: entries.filter((e) => e.name !== key || entries.length > 1)
          .map((e) => (entries.length > 1 ? `${e.name}(${e.n ?? "—"} 名)` : e.name)),
      };
    }
  }
  const sources = Object.entries(s.years).map(([y, v]) => ({
    year: Number(y), total: v.total, date: v.date, zip: v.zip, file: v.file, docs: v.docs, check: v.check, r2: v.r2,
  }));
  return (
    <>
      <h1 className="sr-only">{s.name}住院醫師訓練容額</h1>
      <SpecialtyPicker current={s.slug} options={opts.filter((o) => o.now)} older={opts.filter((o) => !o.now)} />
      <SpecialtyView name={s.name} rows={[...rows.values()]} sources={sources} />
    </>
  );
}
