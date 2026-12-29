"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export type Row = { slug: string; name: string; points: { year: number; total: number }[] };

export default function SpecialtyIndex({ rows, pgy }: { rows: Row[]; pgy: Row["points"] }) {
  // PGY 公告比各科早出來:表格只列到各科最新學年度,PGY 較新的年度另外寫一行
  const router = useRouter();
  const [sort, setSort] = useState<"order" | "latest" | "diff">("order");
  const years = rows[0]?.points.map((p) => p.year) ?? [];
  const last = (r: Row) => r.points.at(-1)?.total ?? 0;
  const diff = (r: Row) => last(r) - (r.points[0]?.total ?? 0);
  const sorted = [...rows].sort((a, b) => sort === "latest" ? last(b) - last(a) : sort === "diff" ? diff(a) - diff(b) : 0);

  return (
    <>
      <h2>全台 PGY 及各科名額，{years[0]}–{years.at(-1)} 學年度</h2>
      {pgy.filter((p) => p.year > (years.at(-1) ?? Infinity)).map((p) => (
        <p key={p.year} className="small muted">PGY1 {p.year} 學年度已公告，全台 {p.total} 名；各科住院醫師 {p.year} 學年度尚未公告。</p>
      ))}
        <div className="scroll no-cap">
          <table className="rows">
            <thead>
              <tr>
                <th><button type="button" className="sort" aria-pressed={sort === "order"} onClick={() => setSort("order")}>科別</button></th>
                {years.map((y, i) => (
                  <th key={y} className="num">{i === years.length - 1
                    ? <button type="button" className="sort" aria-pressed={sort === "latest"} onClick={() => setSort("latest")}>{y}</button> : y}</th>
                ))}
                <th className="num"><button type="button" className="sort" aria-pressed={sort === "diff"} onClick={() => setSort("diff")}>{years[0]}→{years.at(-1)}</button></th>
                <th aria-hidden="true" />
              </tr>
            </thead>
            <tbody>
              {(() => {
                // PGY1 固定在第一列,不參與排序;點進去是 PGY 頁
                const byYear = new Map(pgy.map((p) => [p.year, p.total]));
                const first = byYear.get(years[0]), lastN = byYear.get(years.at(-1)!);
                const d = first !== undefined && lastN !== undefined ? lastN - first : null;
                return (
                  <tr className="pgy-row go" onClick={() => router.push("/specialty/pgy/")}>
                    <th scope="row"><Link href="/specialty/pgy/">PGY1</Link></th>
                    {years.map((y) => <td key={y} className="num">{byYear.get(y) ?? "—"}</td>)}
                    <td className={`num ${d === null ? "muted" : d < 0 ? "down" : d > 0 ? "up" : "muted"}`}>{d === null ? "—" : d > 0 ? `+${d}` : d === 0 ? "持平" : d}</td>
                    <td className="chev" aria-hidden="true">›</td>
                  </tr>
                );
              })()}
              {sorted.map((r) => {
                const d = diff(r);
                return (
                  <tr key={r.slug} className="go" onClick={() => router.push(`/specialty/${r.slug}/`)}>
                    <th scope="row"><Link href={`/specialty/${r.slug}/`}>{r.name}</Link></th>
                    {r.points.map((p) => <td key={p.year} className="num">{p.total}</td>)}
                    <td className={`num ${d < 0 ? "down" : d > 0 ? "up" : "muted"}`}>{d > 0 ? `+${d}` : d === 0 ? "持平" : d}</td>
                    <td className="chev" aria-hidden="true">›</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
    </>
  );
}
