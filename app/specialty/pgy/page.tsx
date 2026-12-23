import SpecialtyPicker from "@/components/SpecialtyPicker";
import SpecialtyView, { type Row, type Source } from "@/components/SpecialtyView";
import { data } from "@/lib/data";

export const metadata = { title: "PGY 容額歷年變化（PGY1）｜PGY/R 容額地圖", alternates: { canonical: "/specialty/pgy/" } };

// PGY1 各院歷年名額,版面和科別頁相同
export default function Page() {
  const opts = Object.values(data.specialties).map((x) => ({ slug: x.slug, name: x.name, now: !!x.years[data.meta.specLatestYear] }));
  const rows: Row[] = data.hospitals.filter((h) => Object.keys(h.pgy).length).map((h) => ({
    key: h.key, label: h.short, slug: h.slug, county: h.county, level: h.level,
    years: Object.fromEntries(Object.entries(h.pgy).map(([y, p]) => [y, {
      cell: { own: p.n, shared: [], tb: 0 }, shared: "", names: [],
      // 原核定(113 學年全部醫院都有修正)不逐列放,改在上方一句帶過
      notes: p.military !== null ? [`軍費生 ${p.military} 名（依公告備註）`] : [],
    }])),
  }));
  const byYear = new Map<number, Source>();
  for (const h of data.hospitals) for (const [y, p] of Object.entries(h.pgy)) {
    const s = byYear.get(Number(y)) ?? { year: Number(y), total: 0, date: p.date, zip: p.url, file: p.file, docs: "", check: null };
    s.total += p.n ?? 0;
    byYear.set(Number(y), s);
  }
  return (
    <>
      <h1 className="sr-only">PGY1 訓練容額歷年變化</h1>
      <SpecialtyPicker current="pgy" options={opts.filter((o) => o.now)} older={opts.filter((o) => !o.now)} />
      <SpecialtyView name="PGY1" rows={rows} sources={[...byYear.values()]} pdf note="113 學年度為修正後名額，原核定名額見各醫院頁。" />
    </>
  );
}
