"use client";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect, useRef } from "react";

export type Point = { slug: string; href: string; name: string; coord: [number, number]; n: number; color: string; hollow: boolean; lines: string[] };

type Mk = { m: L.CircleMarker; r: number; weight: number; color: string; coord: [number, number]; n: number };

export default function MapView({ points, highlight, onShare }: { points: Point[]; highlight?: string | null; onShare?: (slug: string) => void }) {
  const share = useRef(onShare);
  share.current = onShare;
  const el = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const layer = useRef<L.LayerGroup | null>(null);
  const markers = useRef(new Map<string, Mk>());
  // 疊在一起的點合成一個圈:圈裡的醫院 slug → 那個圈
  const groupOf = useRef(new Map<string, L.Marker>());

  // 依目前縮放重新分組:圓點彼此重疊的就合成一個寫著家數的圈,點下去放大展開
  const regroup = () => {
    const m = map.current, lg = layer.current;
    if (!m || !lg) return;
    lg.clearLayers();
    groupOf.current.clear();
    const z = m.getZoom();
    const groups: { px: L.Point; r: number; items: [string, Mk][] }[] = [];
    // 大的先放,當作圈的中心
    for (const it of [...markers.current].sort((a, b) => b[1].n - a[1].n)) {
      const px = m.project(it[1].coord, z);
      const g = groups.find((g) => g.px.distanceTo(px) < g.r + it[1].r);
      if (g) g.items.push(it); else groups.push({ px, r: it[1].r, items: [it] });
    }
    for (const g of groups) {
      if (g.items.length === 1) { g.items[0][1].m.addTo(lg); continue; }
      const bounds = L.latLngBounds(g.items.map(([, k]) => k.coord));
      const size = Math.round(26 + Math.min(16, g.items.length * 1.5));
      const c = L.marker(m.unproject(g.px, z), {
        icon: L.divIcon({ className: "map-group", html: `<span>${g.items.length}</span>`, iconSize: [size, size] }),
        keyboard: true, title: `${g.items.length} 家醫院，點一下放大`,
      }).addTo(lg);
      c.on("click", () => {
        const next = m.getBoundsZoom(bounds.pad(0.3));
        if (next > z) m.flyToBounds(bounds.pad(0.3), { duration: 0.4 }); else m.setView(bounds.getCenter(), z + 2);
      });
      for (const [slug] of g.items) groupOf.current.set(slug, c);
    }
  };

  useEffect(() => {
    // 手機(沒有滑鼠):單指留給捲動頁面,兩指才移動或縮放地圖
    const touch = window.matchMedia("(hover: none)").matches;
    const m = L.map(el.current!, { dragging: !touch }).setView([23.7, 120.95], 8);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 18, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(m);
    map.current = m;
    layer.current = L.layerGroup().addTo(m);
    m.on("zoomend", regroup);
    return () => { m.remove(); map.current = null; };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // 父元件每次重繪都會給新陣列,用內容比對,滑過列表時才不會整批重畫圓點
  const sig = JSON.stringify(points);
  useEffect(() => {
    markers.current.clear();
    // 電腦(有滑鼠)才加滑過提示;手機維持點一下開彈出視窗
    const hover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    for (const p of points) {
      const box = document.createElement("div");
      const title = box.appendChild(document.createElement("strong"));
      title.textContent = p.name;
      for (const line of p.lines) box.appendChild(document.createElement("div")).textContent = line;
      const link = box.appendChild(document.createElement("a"));
      link.href = p.href;
      link.textContent = p.href.startsWith("/hospital/") ? "看醫院頁" : "看科別頁";
      if (share.current) {
        const btn = box.appendChild(document.createElement("button"));
        btn.type = "button";
        btn.className = "pop-share";
        btn.textContent = "分享";
        btn.onclick = () => share.current?.(p.slug);
      }
      const r = 4 + Math.sqrt(p.n) * 1.2, color = p.hollow ? p.color : "#fff";
      const m = L.circleMarker(p.coord, {
        radius: r, color, weight: 2,
        fillColor: p.color, fillOpacity: p.hollow ? 0 : 0.85,
      }).bindPopup(box);
      if (hover) {
        const tip = document.createElement("div");
        tip.appendChild(document.createElement("strong")).textContent = p.name;
        for (const line of p.lines) tip.appendChild(document.createElement("div")).textContent = line;
        m.bindTooltip(tip, { direction: "top", offset: [0, -r - 4], className: "dot-tip" });
      }
      markers.current.set(p.slug, { m, r, weight: 2, color, coord: p.coord, n: p.n });
    }
    regroup();
  }, [sig]); // eslint-disable-line react-hooks/exhaustive-deps

  // 滑過列表的某一列時,地圖上對應的點放大、加黑框並顯示名稱;點在圈裡的話,標出那個圈
  useEffect(() => {
    const k = highlight ? markers.current.get(highlight) : undefined;
    if (!k || !highlight) return;
    const g = groupOf.current.get(highlight);
    if (g) {
      const node = g.getElement();
      node?.classList.add("hl");
      return () => node?.classList.remove("hl");
    }
    k.m.setStyle({ radius: k.r + 4, color: "#0b0b0b", weight: 3 }).bringToFront();
    k.m.openTooltip();
    return () => { k.m.setStyle({ radius: k.r, color: k.color, weight: k.weight }); k.m.closeTooltip(); };
  }, [highlight, sig]);

  // 只在點位集合改變時重新框景,換科別不動視角
  const ids = points.map((p) => p.slug).join();
  useEffect(() => {
    map.current!.invalidateSize(); // 容器尺寸在掛載後才確定,不先更新會框錯範圍
    if (points.length) map.current!.fitBounds(L.latLngBounds(points.map((p) => p.coord)), { padding: [24, 24], maxZoom: 13 });
  }, [ids]); // eslint-disable-line react-hooks/exhaustive-deps

  return <div ref={el} className="map" />;
}
