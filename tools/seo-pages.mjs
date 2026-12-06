// 구글 검색용 상품 공개 페이지 (2026-12-06, 대표 요청 "구글에서 상품이 검색되게")
// 앱은 페이지 하나(index.html)라 상품마다 주소가 없어서 검색에 안 잡혔음 → 공개 상품마다 고정 HTML 페이지 + sitemap.xml
//   /p/<이름-id8>/   상품 페이지 (영어, 검색엔진용 구조화 데이터 Product, 앱에서 열기 = /?p=<id>)
//   /products/       전체 목록
//   /sitemap.xml, /robots.txt
// 서버 값: 같은 폴더 index.html 의 LEESSI_CONFIG (공개용 키, 브라우저에 원래 보이는 값). 비밀 키면 멈춤
// 테스트 상품("(테스트)", "(Test)")은 페이지를 만들지 않음 (검색에 가짜 상품이 잡히지 않게)
// 사용: node seo-pages.mjs <앱 폴더>   — 배포(tools/deploy-app.mjs)와 매일 GitHub Actions(.github/workflows/seo.yml)에서 실행
// 의존 패키지 없음 (Node 20 fetch)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
// 유입 기록 스크립트 (같은 폴더 ls-track.min.js, 배포 때 같이 복사)
const TRACK = fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), "ls-track.min.js"), "utf8").replace(/^\/\/.*\n/gm, "").replace(/<\/script/gi, "<\\/script");

const dir = path.resolve(process.argv[2] || ".");
const SITE = "https://app.leessilab.com";
const html0 = fs.readFileSync(path.join(dir, "index.html"), "utf8");
const cfg = JSON.parse((html0.match(/window\.LEESSI_CONFIG=(\{[^<]*?\})<\/script>/) || [])[1] || "null");
if (!cfg?.supabaseUrl || !cfg?.supabaseAnonKey) throw new Error("index.html 에 LEESSI_CONFIG 가 없습니다");
const K = cfg.supabaseAnonKey;
let pub = K.startsWith("sb_publishable_");
if (!pub && K.split(".").length === 3) { try { pub = JSON.parse(Buffer.from(K.split(".")[1], "base64url").toString()).role === "anon"; } catch { pub = false; } }
if (!pub) throw new Error("공개용 키가 아닙니다");
const H = { apikey: K, Authorization: `Bearer ${K}` };
const get = async q => { const r = await fetch(`${cfg.supabaseUrl}/rest/v1/${q}`, { headers: H }); if (!r.ok) throw new Error(`${q.split("?")[0]} ${r.status}`); return r.json(); };

const isTest = s => /\((테스트|test)\)|\[(테스트|test)\]|^\s*(테스트|test)\b/i.test(String(s || ""));
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const slug = p => `${String(p.name_en || "part").toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60) || "part"}-${p.id.slice(0, 8)}`;
const num = v => Number(v).toLocaleString("en-US", { maximumFractionDigits: 2 });
const hsDot = h => { const d = String(h || "").replace(/\D/g, ""); return d.length >= 6 ? `${d.slice(0, 4)}.${d.slice(4, 6)}${d.length > 6 ? "." + d.slice(6) : ""}` : String(h || ""); };
const unitOf = u => ({ pcs: "pcs", sets: "sets", kg: "kg", m: "m", lots: "lots" }[u] || "pcs");
const BADGE = [["badge_biz", "Business registration checked with Korea's National Tax Service"], ["badge_factory", "Factory registration on public record"],
  ["badge_export", "Export record confirmed"], ["badge_customs", "Customs exporter code"], ["badge_docs", "Documents reviewed by LEESSI LAB"], ["badge_approved", "Approved exporter (FTA origin)"]];

const all = await get("products?status=eq.published&select=*&order=published_at.desc");
const ps = process.env.SEO_PREVIEW_TEST ? all : all.filter(p => !isTest(p.name_en) && !isTest(p.name_ko));   // SEO_PREVIEW_TEST=1: 미리보기 폴더에서만 테스트 상품 포함
const cos = ps.length ? await get(`company_public?select=*&id=in.(${[...new Set(ps.map(p => p.company_id))].join(",")})`) : [];
const files = ps.length ? await get(`product_files?select=product_id,bucket,path,sort,created_at&kind=eq.photo&product_id=in.(${ps.map(p => p.id).join(",")})&order=sort,created_at`) : [];
const photoOf = p => { const f = files.find(x => x.product_id === p.id); return f ? `${cfg.supabaseUrl}/storage/v1/object/public/${f.bucket}/${f.path.split("/").map(encodeURIComponent).join("/")}` : null; };

const CSS = `body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#0A0A0A;line-height:1.55}
main{max-width:760px;margin:0 auto;padding:24px 20px 64px}a{color:#0040CC}header{display:flex;justify-content:space-between;align-items:center;max-width:760px;margin:0 auto;padding:16px 20px}
header b{font-weight:600;letter-spacing:.02em}h1{font-size:28px;font-weight:500;letter-spacing:-.02em;line-height:1.25;margin:8px 0}
.sub{color:#525252}.img{background:#F5F5F5;border-radius:8px;aspect-ratio:4/3;display:grid;place-items:center;overflow:hidden;margin:16px 0}.img img{width:100%;height:100%;object-fit:contain}
dl{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr);margin:16px 0}dt,dd{margin:0;padding:10px 0;border-bottom:1px solid #F0F0F0}dt{color:#525252}
.cta{display:inline-block;background:#0A0A0A;color:#fff;text-decoration:none;padding:14px 22px;border-radius:999px;font-weight:500;margin:18px 0}
ul.v{padding-left:18px}li{margin:4px 0}.list a{display:block;padding:14px 0;border-bottom:1px solid #F0F0F0;text-decoration:none;color:inherit}.list small{display:block;color:#525252}
footer{color:#737373;font-size:13px;max-width:760px;margin:0 auto;padding:0 20px 40px}`;
const page = ({ title, desc, canon, body, ld, img }) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${canon}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${canon}"><meta property="og:type" content="website">${img ? `<meta property="og:image" content="${esc(img)}">` : ""}
${ld ? `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>` : ""}<style>${CSS}</style></head>
<body><header><a href="${SITE}/products/" style="text-decoration:none;color:inherit"><b>LEESSI LAB</b></a><a href="${SITE}/">Open app</a></header><main>${body}</main>
<script data-site="seo">${TRACK}</script>
<footer>LEESSI LAB connects verified Korean manufacturers with overseas buyers. Landed cost uses official tariff schedules and central-bank exchange rates; freight is estimated.</footer></body></html>`;

// 분야별 페이지 /suppliers/<분야>/ (2026-12-06): 상품이 적어도 "korean injection mold supplier" 같은 검색에 걸리게.
// 내용은 실제 값만: 관세청 한국 수출 월별 최근 12개월(market_monthly_*, tariff-sync 가 매일 갱신)과 그 분야 공개 상품
const CATS = [
  { slug: "plastic-injection-molds", hs: ["848071", "848079"], name: "Plastic injection molds", h1: "Plastic injection molds from Korean mold makers",
    intro: "Injection and compression molds for plastic parts, made in Korea for automotive, electronics and home appliance programs. Most molds are built to the buyer's part drawing and approved through T0/T1 samples before mass production." },
  { slug: "die-casting-molds", hs: ["848041", "848049"], name: "Die casting molds", h1: "Die casting molds and metal molds from Korea",
    intro: "Molds for aluminum and zinc die casting and other metal forming, made in Korea to the buyer's part drawing." },
  { slug: "stamping-dies", hs: ["820730"], name: "Stamping and press dies", h1: "Stamping dies and press tools from Korea",
    intro: "Progressive, transfer and single-stage dies for sheet metal pressing, stamping and punching, made in Korea." },
  { slug: "end-mills", hs: ["820770"], name: "End mills and milling cutters", h1: "Carbide end mills and milling cutters from Korea",
    intro: "Solid carbide and HSS end mills and other milling tools from Korean cutting tool manufacturers, in catalog sizes or to your drawing." },
  { slug: "butt-weld-pipe-fittings", hs: ["730793"], name: "Butt-weld pipe fittings", h1: "Butt-weld pipe fittings from Korea",
    intro: "Elbows, tees, reducers and caps for butt welding, in carbon, alloy and stainless steel, made in Korea to ASME B16.9 and similar standards." },
  { slug: "steel-flanges", hs: ["730791"], name: "Steel flanges", h1: "Steel flanges from Korean manufacturers",
    intro: "Weld neck, slip-on, blind and other forged steel flanges made in Korea to ASME B16.5, EN 1092-1 and similar standards." },
  { slug: "diamond-grinding-wheels", hs: ["680421"], name: "Diamond and CBN grinding wheels", h1: "Diamond grinding wheels and tools from Korea",
    intro: "Grinding wheels, segments and saw blades with synthetic diamond or CBN, from Korean manufacturers." },
  { slug: "steel-wire-rope", hs: ["731210"], name: "Steel wire rope", h1: "Steel wire rope from Korea",
    intro: "Steel wire rope and strand for cranes, elevators, marine and construction use, made in Korea." },
  { slug: "precision-machined-parts", hs: ["848790", "732690", "761699", "846693"], name: "Precision machined parts", h1: "Precision CNC machined parts from Korea",
    intro: "Steel and aluminum parts machined to your drawing by Korean CNC shops, plus parts and fixtures for machine tools." },
];
const hs6 = h => String(h || "").replace(/\D/g, "").slice(0, 6);
const catOf = p => CATS.find(c => c.hs.includes(hs6(p.hs_code)));
fs.rmSync(path.join(dir, "p"), { recursive: true, force: true });
const urls = [];
for (const p of ps) {
  const co = cos.find(c => c.id === p.company_id) || {};
  const u = unitOf(p.moq_unit), img = photoOf(p), canon = `${SITE}/p/${slug(p)}/`;
  const price = p.price_type === "quote" ? "Quote from your drawing" : p.unit_price ? `${p.currency} ${num(p.unit_price)}${p.price_type === "range" && p.price_max ? `–${num(p.price_max)}` : ""} / ${u.replace(/s$/, "")} ${p.incoterm || ""}` : "";
  const desc = `${p.name_en} made in Korea by ${co.name_en || "a verified Korean manufacturer"}${co.city ? `, ${co.city}` : ""}. ${p.moq ? `MOQ ${num(p.moq)} ${u}. ` : ""}${p.lead_days ? `Lead time ${p.lead_days} days. ` : ""}See landed cost to your country, duties included.`.slice(0, 300);
  const rows = [["Supplier", `${co.name_en || "-"}${co.city ? ` · ${co.city}` : ""}, Korea`], ["Price", price], ["Minimum order", p.moq ? `${num(p.moq)} ${u}` : ""],
    ["Lead time", p.lead_days ? `${p.lead_days} days` : ""], ["Material", p.material], ["HS code", hsDot(p.hs_code)], ["Model", p.model],
    ["Certifications", (p.certifications || []).join(", ")], ["Origin", "Republic of Korea"]].filter(r => r[1]);
  const badges = BADGE.filter(([k]) => co[k]);
  const app = `${SITE}/?p=${p.id}`;
  const ld = { "@context": "https://schema.org", "@type": "Product", name: p.name_en, description: (p.description || desc).slice(0, 1000), ...(img ? { image: img } : {}),
    ...(p.model ? { mpn: p.model } : {}), countryOfOrigin: "KR", ...(p.material ? { material: p.material } : {}),
    manufacturer: { "@type": "Organization", name: co.name_en || undefined, address: { "@type": "PostalAddress", addressCountry: "KR", ...(co.city ? { addressLocality: co.city } : {}) } },
    ...(p.price_type === "fixed" && p.unit_price ? { offers: { "@type": "Offer", price: String(p.unit_price), priceCurrency: p.currency || "USD", url: canon, availability: "https://schema.org/InStock",
      eligibleQuantity: p.moq ? { "@type": "QuantitativeValue", minValue: Number(p.moq) } : undefined } } : {}) };
  const cat = catOf(p);
  const body = `<p class="sub"><a href="${SITE}/products/">All products</a>${cat ? ` · <a href="${SITE}/suppliers/${cat.slug}/">${esc(cat.name)}</a>` : ""}</p><h1>${esc(p.name_en)}</h1><p class="sub">${esc(co.name_en || "")}${co.city ? ` · ${esc(co.city)}` : ""} · Made in Korea</p>
${img ? `<div class="img"><img src="${esc(img)}" alt="${esc(p.name_en)}" loading="lazy"></div>` : ""}
<a class="cta" href="${app}">See landed cost to your country</a>
<dl>${rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>
${p.description ? `<h2 style="font-size:18px;font-weight:500">About this product</h2><p style="white-space:pre-wrap">${esc(p.description)}</p>` : ""}
${badges.length ? `<h2 style="font-size:18px;font-weight:500">What we checked about this supplier</h2><ul class="v">${badges.map(([, t]) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
<p class="sub">Request a quote in the app. Contact details stay private; quotes, documents and shipping are handled inside LEESSI LAB.</p><a class="cta" href="${app}">Request a quote</a>`;
  const out = path.join(dir, "p", slug(p));
  fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(path.join(out, "index.html"), page({ title: `${p.name_en} – Korean manufacturer | LEESSI LAB`, desc, canon, body, ld, img }));
  urls.push([canon, (p.updated_at || p.published_at || "").slice(0, 10)]);
}

const region = new Intl.DisplayNames(["en"], { type: "region" });
const usdM = v => v >= 1e9 ? `US$${(v / 1e9).toFixed(2)} billion` : v >= 1e6 ? `US$${(v / 1e6).toFixed(1)} million` : `US$${num(Math.round(v / 1e3))} thousand`;
// 관세청 품목별 국가별 수출입실적 월별 (market_monthly_*, 2026-12-06 — 연도 자료 대신 지난달까지, 매일 다시 만듦)
const getAll = async q => { const out = []; for (let o = 0; o < 20000; o += 1000) { const r = await get(`${q}&limit=1000&offset=${o}`); out.push(...r); if (r.length < 1000) break; } return out; };
const ymName = ym => new Date(`${ym}-01T00:00:00Z`).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
const ymShift = (ym, k) => { const n = Number(ym.slice(0, 4)) * 12 + Number(ym.slice(5, 7)) - 1 + k; return `${Math.floor(n / 12)}-${String((n % 12) + 1).padStart(2, "0")}`; };
async function exportsOf(hsList) {
  const inn = `in.(${hsList.join(",")})`;
  const m12 = await getAll(`market_monthly_12?select=partner,hs,usd12,prev12,last_ym&hs=${inn}`);
  const last = m12.find(r => r.last_ym)?.last_ym; if (!last) return null;
  const byP = {}; m12.forEach(r => { const o = (byP[r.partner] ||= { now: 0, prev: 0 }); o.now += Number(r.usd12 || 0); o.prev += Number(r.prev12 || 0); });
  const top = Object.entries(byP).map(([k, v]) => [k, v.now]).filter(([, v]) => v > 0).sort((x, y) => y[1] - x[1]);
  const total = top.reduce((t, [, v]) => t + v, 0), prevTotal = Object.values(byP).reduce((t, v) => t + v.prev, 0);
  const from = ymShift(last, -11);
  const rows = await getAll(`market_monthly_best?select=ym,usd,source&hs=${inn}&ym=gte.${from}`);
  const months = Array.from({ length: 12 }, (_, i) => ymShift(from, i)).map(ym => [ym, rows.filter(r => r.ym === ym).reduce((t, r) => t + Number(r.usd || 0), 0)]);
  return { last, total, n: top.length, top: top.slice(0, 8), change: prevTotal ? (total / prevTotal - 1) * 100 : null, months, kcs: rows.some(r => r.source === "kcs") };
}
// 12개월 막대 (스크립트 없이 SVG, 마지막 달만 진하게)
const bars = ms => { const mx = Math.max(...ms.map(m => m[1]), 1), W = 640, H = 120, bw = W / ms.length;
  return `<svg viewBox="0 0 ${W} ${H + 22}" width="100%" role="img" aria-label="Monthly exports, last 12 months" style="max-width:640px;display:block;margin:8px 0">${ms.map(([ym, v], i) => { const h = Math.max(1, (v / mx) * H); return `<rect x="${(i * bw + 1).toFixed(1)}" y="${(H - h).toFixed(1)}" width="${(bw - 2).toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${i === ms.length - 1 ? "#0050FF" : "#8CAEFF"}"><title>${ymName(ym)}: ${usdM(v)}</title></rect>${i % 3 === 2 || i === 0 ? `<text x="${(i * bw + bw / 2).toFixed(1)}" y="${H + 16}" font-size="11" text-anchor="middle" fill="#737373">${ym.slice(2, 4)}.${ym.slice(5)}</text>` : ""}`; }).join("")}</svg>`; };
const catUrls = [];
fs.rmSync(path.join(dir, "suppliers"), { recursive: true, force: true });
for (const c of CATS) {
  const mine = ps.filter(p => catOf(p) === c);
  let ex = null; try { ex = await exportsOf(c.hs); } catch (e) { console.warn(`${c.slug} 통계 못 읽음: ${e.message}`); }
  const canon = `${SITE}/suppliers/${c.slug}/`;
  const hsTxt = c.hs.map(hsDot).join(", ");
  const desc = `${c.h1}. ${ex ? `Korea exported ${usdM(ex.total)} (HS ${hsTxt}) to ${ex.n} markets in the 12 months to ${ymName(ex.last)}. ` : ""}Verified suppliers, quotes and landed cost to your country with official duties.`.slice(0, 300);
  const body = `<p class="sub"><a href="${SITE}/products/">All products</a></p><h1>${esc(c.h1)}</h1><p>${esc(c.intro)}</p>
<a class="cta" href="${SITE}/">Get quotes and landed cost</a>
${mine.length ? `<h2 style="font-size:18px;font-weight:500">Listed products</h2><div class="list">${mine.map(p => { const co = cos.find(x => x.id === p.company_id) || {}; return `<a href="${SITE}/p/${slug(p)}/">${esc(p.name_en)}<small>${esc(co.name_en || "")}${p.moq ? ` · MOQ ${num(p.moq)} ${unitOf(p.moq_unit)}` : ""}${p.lead_days ? ` · ${p.lead_days} days` : ""}</small></a>`; }).join("")}</div>`
  : `<p class="sub">Suppliers in this category are being verified. Open the app, describe your part and quantity, and verified Korean manufacturers will send quotes.</p>`}
${ex ? `<h2 style="font-size:18px;font-weight:500">Korea's exports, last 12 months</h2>
<p>${usdM(ex.total)} to the ${ex.n} markets we track in the 12 months to ${ymName(ex.last)} (HS ${esc(hsTxt)})${ex.change != null ? `, ${ex.change >= 0 ? "up" : "down"} ${Math.abs(ex.change).toFixed(0)}% on the 12 months before` : ""}. ${ymName(ex.last)} alone: ${usdM(ex.months[11][1])}.</p>
${bars(ex.months)}
<dl>${ex.top.map(([k, v]) => `<dt>${esc(region.of(k) || k)}</dt><dd>${usdM(v)}</dd>`).join("")}</dl>
<p class="sub" style="font-size:13px">Source: ${ex.kcs ? "Korea Customs Service, trade statistics by item and country" : "UN Comtrade (UN Statistics Division), monthly HS data reported by Korea"}, through ${ymName(ex.last)}. Updated daily; new months arrive around the 15th. <a href="${SITE}/">Live market data in the app</a></p>` : ""}
<h2 style="font-size:18px;font-weight:500">How buying works on LEESSI LAB</h2>
<ul class="v"><li>Suppliers' business registration is checked with Korea's National Tax Service; products are reviewed before they go public.</li>
<li>Each product shows the landed cost to your country, using official tariff schedules (including extra duties and anti-dumping where they apply) and central-bank exchange rates.</li>
<li>Quotes, drawings, sample approval, export documents and shipment tracking stay in one place. Contact details are not shared.</li></ul>
<a class="cta" href="${SITE}/">Open LEESSI LAB</a>
<p class="sub" style="font-size:13px">Other categories: ${CATS.filter(x => x !== c).map(x => `<a href="${SITE}/suppliers/${x.slug}/">${esc(x.name)}</a>`).join(" · ")}</p>`;
  const ld = [{ "@context": "https://schema.org", "@type": "CollectionPage", name: c.h1, description: desc, url: canon,
    ...(mine.length ? { mainEntity: { "@type": "ItemList", itemListElement: mine.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}/p/${slug(p)}/`, name: p.name_en })) } } : {}) },
  { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Products", item: `${SITE}/products/` }, { "@type": "ListItem", position: 2, name: c.name, item: canon }] }];
  fs.mkdirSync(path.join(dir, "suppliers", c.slug), { recursive: true });
  fs.writeFileSync(path.join(dir, "suppliers", c.slug, "index.html"), page({ title: `${c.h1} | LEESSI LAB`, desc, canon, body, ld }));
  catUrls.push([canon, new Date().toISOString().slice(0, 10)]);
}

// 전체 목록
fs.mkdirSync(path.join(dir, "products"), { recursive: true });
const listBody = `<h1>Korean industrial parts and tooling</h1><p class="sub">Molds, precision parts, cutting tools, pipe fittings, wire rope, power equipment and more from verified Korean manufacturers. Each product shows the landed cost to your country with official duties.</p>
<h2 style="font-size:18px;font-weight:500">Categories</h2><div class="list">${CATS.map(c => `<a href="${SITE}/suppliers/${c.slug}/">${esc(c.name)}<small>HS ${c.hs.map(hsDot).join(", ")}</small></a>`).join("")}</div>
${ps.length ? `<h2 style="font-size:18px;font-weight:500">Products</h2>` : ""}
${ps.length ? `<div class="list">${ps.map(p => { const co = cos.find(c => c.id === p.company_id) || {}; return `<a href="${SITE}/p/${slug(p)}/">${esc(p.name_en)}<small>${esc(co.name_en || "")} · ${p.hs_code ? `HS ${esc(hsDot(p.hs_code))}` : ""}${p.lead_days ? ` · ${p.lead_days} days` : ""}</small></a>`; }).join("")}</div>`
  : `<p>New suppliers are being verified. <a href="${SITE}/">Open the app</a> to describe the part you need and we will match Korean manufacturers.</p>`}
<a class="cta" href="${SITE}/">Open LEESSI LAB</a>`;
fs.writeFileSync(path.join(dir, "products", "index.html"), page({ title: "Korean industrial parts, molds and tooling suppliers | LEESSI LAB", desc: "Verified Korean manufacturers of molds, precision parts, cutting tools, pipe fittings and industrial equipment, with landed cost to 40 countries.", canon: `${SITE}/products/`, body: listBody }));

const today = new Date().toISOString().slice(0, 10);
const sm = [[`${SITE}/`, today], [`${SITE}/products/`, today], ...catUrls, ...urls];
fs.writeFileSync(path.join(dir, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sm.map(([u, d]) => `  <url><loc>${u}</loc>${d ? `<lastmod>${d}</lastmod>` : ""}</url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(dir, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`분야 페이지 ${catUrls.length}개, 상품 페이지 ${ps.length}개 (테스트 ${all.length - ps.length}개 제외), sitemap ${sm.length}줄`);
