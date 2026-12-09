// 구글 검색용 상품 공개 페이지 (2026-12-06, 대표 요청 "구글에서 상품이 검색되게")
// 앱은 페이지 하나(index.html)라 상품마다 주소가 없어서 검색에 안 잡혔음 → 공개 상품마다 고정 HTML 페이지 + sitemap.xml
//   /p/<이름-id8>/   상품 페이지 (영어, 검색엔진용 구조화 데이터 Product, 앱에서 열기 = /?p=<id>)
//   /products/       전체 목록
//   /sitemap.xml, /robots.txt
// 서버 값: 같은 폴더 index.html 의 LEESSI_CONFIG (공개용 키, 브라우저에 원래 보이는 값). 비밀 키면 멈춤
// 테스트 상품("(테스트)", "(Test)")은 페이지를 만들지 않음 (검색에 가짜 상품이 잡히지 않게)
// 사용: node seo-pages.mjs <앱 폴더>   — 배포(tools/deploy-app.mjs)와 매일 GitHub Actions(.github/workflows/seo.yml)에서 실행
// 의존 패키지 없음 (Node 20 fetch). 같은 폴더에 seo-pages.i18n.json(문구)·seo-landed.mjs(앱 계산 엔진 묶음, 배포 때 만듦) 필요
//   /suppliers/<분야>/ 와 /<언어>/suppliers/<분야>/ (es pt vi id ar tr pl hu sk) — 서로 hreflang 연결
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath, pathToFileURL } from "node:url";
// 유입 기록 스크립트 (같은 폴더 ls-track.min.js, 배포 때 같이 복사)
// 사업자 표시 값은 앱과 같은 한 곳에서 (market/bizinfo.js)
// 앱 저장소에서는 배포 도구가 옆에 복사해 둔 tools/bizinfo.js, 이 저장소에서는 원본을 읽음
const BIZ_DIR = path.dirname(fileURLToPath(import.meta.url));
const BIZ_FILE = [path.join(BIZ_DIR, "bizinfo.js"), path.join(BIZ_DIR, "../frontend_react/src/workspace/market/bizinfo.js")].find(f => fs.existsSync(f));
const { BIZ, BIZ_FTC_URL } = await import(pathToFileURL(BIZ_FILE).href);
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

const isTest = s => /\((테스트|test)\)|\[(테스트|test)\]/i.test(String(s || ""));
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
.ctas{display:flex;flex-wrap:wrap;align-items:center;column-gap:18px;margin:18px 0}.ctas .cta{margin:0}
.cta{display:inline-block;background:#0A0A0A;color:#fff;text-decoration:none;padding:14px 22px;border-radius:999px;font-weight:500;margin:18px 0}
ul.v{padding-left:18px}li{margin:4px 0}.list a{display:block;padding:14px 0;border-bottom:1px solid #F0F0F0;text-decoration:none;color:inherit}.list small{display:block;color:#525252}
.lcsel{display:block;margin:12px 0 4px;color:#525252}.lcsel select{font:inherit;padding:8px 10px;border-radius:8px;border:1px solid #D4D4D4;margin-inline-start:8px;max-width:100%}dd small{color:#737373}
footer{color:#737373;font-size:13px;max-width:760px;margin:0 auto;padding:0 20px 40px}`;
// 상담 창 파일 버전 (내용 해시, 바뀌면 브라우저가 새로 받음)
const SUPV = (() => { try { return crypto.createHash("sha1").update(fs.readFileSync(path.join(dir, "support.js"))).digest("hex").slice(0, 8); } catch { return "1"; } })();
const page = ({ title, desc, canon, body, ld, img, lang = "en", alts, U, app }) => `<!doctype html><html lang="${lang}"${lang === "ar" ? ' dir="rtl"' : ""}><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="robots" content="index, follow, noai, noimageai"><meta name="tdm-reservation" content="1"><meta name="description" content="${esc(desc)}"><link rel="canonical" href="${canon}"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="/apple-touch-icon.png">${(alts || []).map(([l, u]) => `<link rel="alternate" hreflang="${l}" href="${u}">`).join("")}
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${canon}"><meta property="og:type" content="website">${img ? `<meta property="og:image" content="${esc(img)}">` : ""}
${ld ? `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, "\\u003c")}</script>` : ""}<style>${CSS}</style></head>
<body><header><a href="${SITE}/" style="text-decoration:none;color:inherit"><b>LEESSI LAB</b></a><a href="${app || `${SITE}/`}">${esc(U?.openApp || "Open app")}</a></header><main>${body}</main>
<script data-site="seo">${TRACK}</script><script src="/support.js?v=${SUPV}" defer></script>
<footer>${esc(U?.footer || "LEESSI LAB connects Korean manufacturers with overseas buyers. A supplier's business registration is checked with Korea's National Tax Service before its products are listed. Landed cost uses official tariff schedules and central-bank exchange rates; freight is estimated.")}<p lang="ko" style="margin-top:12px">${esc(`${BIZ.nameEn} (${BIZ.name}) · 대표 ${BIZ.ceo} · 사업자등록번호 ${BIZ.bizNo} · 통신판매업신고 제${BIZ.mailOrderNo}호${BIZ.tradeNo ? ` · 무역업고유번호 ${BIZ.tradeNo}` : ""}`)} · <a href="${BIZ_FTC_URL}" target="_blank" rel="noopener" style="color:inherit">사업자정보 확인</a><br>${esc(BIZ.address)} · ${esc(BIZ.email)}</p></footer></body></html>`;

// 분야별 페이지 /suppliers/<분야>/ (2026-12-06): 상품이 적어도 "korean injection mold supplier" 같은 검색에 걸리게.
// 내용은 실제 값만: 관세청 한국 수출 월별 최근 12개월(market_monthly_*, tariff-sync 가 매일 갱신)과 그 분야 공개 상품
const CATS = [
  { slug: "plastic-injection-molds", g: "mold", hs: ["848071", "848079"], name: "Plastic injection molds", h1: "Plastic injection molds from Korean mold makers",
    intro: "Injection and compression molds for plastic parts, made in Korea for automotive, electronics and home appliance programs. Most molds are built to the buyer's part drawing and approved through T0/T1 samples before mass production." },
  { slug: "die-casting-molds", g: "mold", hs: ["848041", "848049"], name: "Die casting molds", h1: "Die casting molds and metal molds from Korea",
    intro: "Molds for aluminum and zinc die casting and other metal forming, made in Korea to the buyer's part drawing." },
  { slug: "stamping-dies", g: "mold", hs: ["820730"], name: "Stamping and press dies", h1: "Stamping dies and press tools from Korea",
    intro: "Progressive, transfer and single-stage dies for sheet metal pressing, stamping and punching, made in Korea." },
  { slug: "end-mills", g: "tool", hs: ["820770"], name: "End mills and milling cutters", h1: "Carbide end mills and milling cutters from Korea",
    intro: "Solid carbide and HSS end mills and other milling tools from Korean cutting tool manufacturers, in catalog sizes or to your drawing." },
  { slug: "butt-weld-pipe-fittings", g: "pipe", hs: ["730793", "730723"], name: "Butt-weld pipe fittings", h1: "Butt-weld pipe fittings from Korea",
    intro: "Elbows, tees, reducers and caps for butt welding, in carbon, alloy and stainless steel (HS 7307.93 and 7307.23), made in Korea to ASME B16.9 and similar standards." },
  { slug: "steel-flanges", g: "pipe", hs: ["730791"], name: "Steel flanges", h1: "Steel flanges from Korean manufacturers",
    intro: "Weld neck, slip-on, blind and other forged steel flanges made in Korea to ASME B16.5, EN 1092-1 and similar standards." },
  { slug: "diamond-grinding-wheels", g: "tool", hs: ["680421"], name: "Diamond and CBN grinding wheels", h1: "Diamond grinding wheels and tools from Korea",
    intro: "Grinding wheels, segments and saw blades with synthetic diamond or CBN, from Korean manufacturers." },
  { slug: "steel-wire-rope", g: "pipe", hs: ["731210"], name: "Steel wire rope", h1: "Steel wire rope from Korea",
    intro: "Steel wire rope and strand for cranes, elevators, marine and construction use, made in Korea." },
  { slug: "precision-machined-parts", g: "mold", hs: ["848790", "732690", "761699", "846693"], name: "Precision machined parts", h1: "Precision CNC machined parts from Korea",
    intro: "Steel and aluminum parts machined to your drawing by Korean CNC shops, plus parts and fixtures for machine tools." },
  // 품목 확대 2차 (2026-12-06, docs/STRATEGY.md "품목 확대 2차" 29개 → 검색어 기준 24개 분야, 7307.23 은 맞대기용접 이음쇠에 합침)
  { slug: "power-transformers", g: "power", hs: ["850421", "850422", "850434"], name: "Distribution and power transformers", h1: "Distribution and power transformers from Korea",
    intro: "Oil-immersed distribution transformers up to 10 MVA and dry-type (cast resin) transformers from Korean manufacturers, built to IEC, IEEE/ANSI or the buyer's utility specification." },
  { slug: "vacuum-circuit-breakers", g: "power", hs: ["853521"], name: "Medium-voltage vacuum circuit breakers", h1: "Medium-voltage vacuum circuit breakers from Korea",
    intro: "Vacuum circuit breakers and automatic circuit breakers for medium-voltage switchgear (above 1 kV, below 72.5 kV), made in Korea to IEC 62271 and similar standards." },
  { slug: "reactors-inductors", g: "power", hs: ["850450"], name: "Reactors and inductors", h1: "Reactors and inductors from Korea",
    intro: "Shunt and series reactors, filter reactors, chokes and inductors for power systems, inverters and industrial drives, made in Korea." },
  { slug: "automotive-metal-fittings", g: "auto", hs: ["830230"], name: "Automotive metal fittings", h1: "Automotive hinges, brackets and metal fittings from Korea",
    intro: "Door hinges, brackets, checkers and other base-metal fittings for motor vehicles, stamped and assembled by Korean automotive suppliers." },
  { slug: "engine-parts", g: "auto", hs: ["840991", "840999"], name: "Engine parts", h1: "Gasoline and diesel engine parts from Korea",
    intro: "Cylinder heads, pistons, liners, valves, manifolds and other parts for spark-ignition and diesel engines, from Korean engine-parts makers for OEM and aftermarket supply." },
  { slug: "ignition-and-lighting-parts", g: "auto", hs: ["851190", "851290"], name: "Ignition, starter and vehicle lighting parts", h1: "Ignition, starter and vehicle lighting parts from Korea",
    intro: "Parts for ignition coils, starters and alternators, and parts for vehicle lamps and signalling equipment, made by Korean automotive electrical suppliers." },
  { slug: "auto-parts", g: "auto", hs: ["870899"], name: "Auto parts", h1: "Auto parts from Korean suppliers",
    intro: "Motor vehicle parts and accessories not classified elsewhere, such as frames, cross members, mounts and chassis components, from Korean tier suppliers to global car makers." },
  { slug: "circular-saw-blades", g: "tool", hs: ["820239"], name: "Circular saw blades", h1: "Circular saw blades and diamond saw blades from Korea",
    intro: "Circular saw blades for metal, wood and stone, including diamond-segment blades, from Korean saw blade manufacturers." },
  { slug: "carbide-inserts", g: "tool", hs: ["820900"], name: "Carbide inserts", h1: "Carbide cutting inserts from Korea",
    intro: "Indexable cemented carbide inserts for turning, milling and drilling, and other unmounted carbide tool tips, from Korean cutting tool makers." },
  { slug: "taps-and-dies", g: "tool", hs: ["820740"], name: "Taps and threading dies", h1: "Taps and threading dies from Korea",
    intro: "Spiral, point and forming taps and threading dies in HSS and carbide, from Korean thread-cutting tool manufacturers." },
  { slug: "abrasive-cloth", g: "tool", hs: ["680510"], name: "Abrasive cloth", h1: "Coated abrasive cloth from Korea",
    intro: "Abrasive cloth rolls, belts and discs on woven textile backing, from Korean coated abrasive manufacturers." },
  { slug: "flux-cored-welding-wire", g: "weld", hs: ["831120"], name: "Flux-cored welding wire", h1: "Flux-cored welding wire from Korea",
    intro: "Flux-cored arc welding wire for carbon steel, low-alloy and stainless steel, used in shipbuilding, construction and plant fabrication, from Korean welding consumables makers." },
  { slug: "welding-machines", g: "weld", hs: ["851580"], name: "Welding machines", h1: "Laser and special welding machines from Korea",
    intro: "Laser welding machines, ultrasonic and other special welding and cutting equipment, from Korean welding equipment manufacturers." },
  { slug: "cnc-lathes", g: "machine", hs: ["845811"], name: "CNC lathes", h1: "Horizontal CNC lathes from Korea",
    intro: "Horizontal CNC lathes and turning centers for metal, from Korean machine tool builders, with local service networks in many export markets." },
  { slug: "machining-centers", g: "machine", hs: ["845710"], name: "Machining centers", h1: "Vertical and horizontal machining centers from Korea",
    intro: "Vertical and horizontal CNC machining centers for metal, from Korean machine tool builders." },
  { slug: "mechanical-presses", g: "machine", hs: ["846262"], name: "Mechanical presses", h1: "Mechanical stamping presses from Korea",
    intro: "Mechanical (crank and servo) presses for sheet metal stamping and forming, from Korean press builders." },
  { slug: "concrete-pumps", g: "construct", hs: ["841340"], name: "Concrete pumps", h1: "Concrete pumps from Korea",
    intro: "Truck-mounted boom pumps and stationary concrete pumps from Korean manufacturers, one of the largest suppliers in the world market." },
  { slug: "truck-mounted-cranes", g: "construct", hs: ["842691"], name: "Truck-mounted cranes", h1: "Truck-mounted cranes from Korea",
    intro: "Knuckle-boom and telescopic cranes designed for mounting on trucks, from Korean crane manufacturers." },
  { slug: "hydraulic-breakers", g: "construct", hs: ["843069"], name: "Hydraulic breakers", h1: "Hydraulic breakers and attachments from Korea",
    intro: "Hydraulic rock breakers and other demolition and excavation attachments for excavators, from Korean attachment makers." },
  { slug: "construction-machinery-parts", g: "construct", hs: ["843149"], name: "Construction machinery parts", h1: "Excavator buckets and construction machinery parts from Korea",
    intro: "Buckets, teeth, booms, track parts and other parts for excavators, loaders and other construction machinery, from Korean suppliers." },
  { slug: "heat-exchangers", g: "equip", hs: ["841950"], name: "Industrial heat exchangers", h1: "Industrial heat exchangers from Korea",
    intro: "Plate, shell-and-tube and other heat exchangers for plants, ships and HVAC, from Korean equipment makers." },
  { slug: "vacuum-pumps", g: "equip", hs: ["841410"], name: "Vacuum pumps", h1: "Vacuum pumps from Korea",
    intro: "Dry, rotary vane and other vacuum pumps for semiconductor, display, chemical and industrial use, from Korean pump manufacturers." },
  { slug: "instrumentation-tube-fittings", g: "pipe", hs: ["730729"], name: "Instrumentation tube fittings", h1: "Stainless steel instrumentation tube fittings from Korea",
    intro: "Double-ferrule compression tube fittings, adapters and other stainless steel fittings for instrumentation and hydraulic lines, from Korean fitting manufacturers." },
  { slug: "copper-pipe-fittings", g: "pipe", hs: ["741210"], name: "Copper pipe fittings", h1: "Copper pipe fittings from Korea",
    intro: "Refined copper elbows, tees, couplings and other fittings for HVAC, refrigeration and plumbing lines, from Korean manufacturers." },
];
const hs6 = h => String(h || "").replace(/\D/g, "").slice(0, 6);
const catOf = p => CATS.find(c => c.hs.includes(hs6(p.hs_code)));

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
const bars = (ms, l = "en", label = "Monthly exports, last 12 months") => { const mx = Math.max(...ms.map(m => m[1]), 1), W = 640, H = 120, bw = W / ms.length;
  return `<svg viewBox="0 0 ${W} ${H + 22}" width="100%" role="img" aria-label="${esc(label)}" style="max-width:640px;display:block;margin:8px 0">${ms.map(([ym, v], i) => { const h = Math.max(1, (v / mx) * H); return `<rect x="${(i * bw + 1).toFixed(1)}" y="${(H - h).toFixed(1)}" width="${(bw - 2).toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${i === ms.length - 1 ? "#0050FF" : "#8CAEFF"}"><title>${ymL(ym, l)}: ${usdL(v, l)}</title></rect>${i % 3 === 2 || i === 0 ? `<text x="${(i * bw + bw / 2).toFixed(1)}" y="${H + 16}" font-size="11" text-anchor="middle" fill="#737373">${ym.slice(2, 4)}.${ym.slice(5)}</text>` : ""}`; }).join("")}</svg>`; };
// ── 언어판 (2026-12-06 대표 요청 "품목 안내 페이지 번역 … 언어끼리 서로 연결(hreflang)") ──
// 영어 /suppliers/<분야>/, 그 외 /<언어>/suppliers/<분야>/. 문구는 tools/seo-pages.i18n.json (영어 원문 + 13개 언어. 2026-12-07 독일어·일본어·중국어 간체·번체 추가)
const HERE = path.dirname(fileURLToPath(import.meta.url));
const TR = JSON.parse(fs.readFileSync(path.join(HERE, "seo-pages.i18n.json"), "utf8"));
const LANGS = ["en", ...Object.keys(TR).filter(l => l !== "en")];
const fill = (s, v = {}) => String(s).replace(/\{(\w+)\}/g, (m, k) => (k in v ? v[k] : m));
const catPath = (l, c) => `${SITE}${l === "en" ? "" : `/${l}`}/suppliers/${c.slug}/`;
const appUrl = l => `${SITE}/${l === "en" ? "" : `?lang=${l}`}`;
// 이 품목 견적 요청 (2026-12-06): 앱이 가입 화면 → 품목·나라가 채워진 구매 요청 (frontend …/market/rfqLink.js)
const rfqUrl = (l, c, cc) => `${SITE}/?rfq=${c.slug}&c=${cc}${l === "en" ? "" : `&lang=${l}`}`;
const LOC = { en: "en-US", es: "es-ES", pt: "pt-BR", vi: "vi-VN", id: "id-ID", ar: "ar-SA-u-nu-latn", tr: "tr-TR", pl: "pl-PL", hu: "hu-HU", sk: "sk-SK", de: "de-DE", ja: "ja-JP", "zh-CN": "zh-CN", "zh-TW": "zh-TW" };
const DOT = l => (/^(ja|zh)/.test(l) ? "。" : ". ");   // 문장 끝 마침표: 일본어·중국어는 。
const nativeName = l => { const n = new Intl.DisplayNames([l], { type: "language" }).of(l); return n.charAt(0).toLocaleUpperCase(l) + n.slice(1); };
const usdL = (v, l) => `US$${new Intl.NumberFormat(LOC[l], { notation: "compact", compactDisplay: "long", maximumFractionDigits: v >= 1e9 ? 2 : 1 }).format(v)}`;
const ymL = (ym, l) => new Date(`${ym}-01T00:00:00Z`).toLocaleDateString(LOC[l], { month: "long", year: "numeric", timeZone: "UTC" });

// ── 나라별 도착 가격 예시 (2026-12-06 대표 요청 "나라만 고르면 관세·운임을 포함한 예시 가격") ──
// 앱과 같은 계산 엔진(engine.landedCost)을 seo-landed.mjs 로 묶어 씀 + 앱과 같은 공식 자료(tariff_rates·fx_rates·freight_index·tariff_changes)를 덮어씀
// 예시 화물은 분야마다 하나 (값·무게·부피는 예시라고 화면에 밝힘). 세율·환율·운임은 실제 공식 값
const EX = { "plastic-injection-molds": [30000, 1500, 2], "die-casting-molds": [40000, 2500, 2.5], "stamping-dies": [25000, 2000, 2], "end-mills": [5000, 30, 0.1],
  "butt-weld-pipe-fittings": [10000, 2000, 2], "steel-flanges": [10000, 2500, 1.5], "diamond-grinding-wheels": [5000, 100, 0.3], "steel-wire-rope": [10000, 4000, 3], "precision-machined-parts": [10000, 500, 1],
  // 2차 (값·무게·부피는 화면에 "예시"라고 밝힘)
  "power-transformers": [30000, 3500, 6], "vacuum-circuit-breakers": [20000, 600, 2], "reactors-inductors": [15000, 1500, 2], "automotive-metal-fittings": [10000, 1500, 2],
  "engine-parts": [20000, 1500, 3], "ignition-and-lighting-parts": [10000, 400, 2], "auto-parts": [20000, 3000, 6], "circular-saw-blades": [5000, 200, 0.3],
  "carbide-inserts": [10000, 30, 0.1], "taps-and-dies": [5000, 40, 0.1], "abrasive-cloth": [5000, 400, 1], "flux-cored-welding-wire": [10000, 6000, 4],
  "welding-machines": [30000, 800, 3], "cnc-lathes": [60000, 4500, 12], "machining-centers": [90000, 7000, 20], "mechanical-presses": [80000, 12000, 20],
  "concrete-pumps": [150000, 20000, 60], "truck-mounted-cranes": [60000, 5000, 20], "hydraulic-breakers": [15000, 1500, 2], "construction-machinery-parts": [15000, 3000, 4],
  "heat-exchangers": [30000, 2500, 8], "vacuum-pumps": [20000, 500, 1.5], "instrumentation-tube-fittings": [10000, 300, 0.5], "copper-pipe-fittings": [10000, 1500, 3] };
let LC = null, LC_DATE = "";
try {
  LC = await import(pathToFileURL(path.join(HERE, "seo-landed.mjs")).href);
  const since = new Date(Date.now() - 120 * 864e5).toISOString();
  const [tr, tc, fx, fi] = await Promise.all([
    getAll("tariff_rates?select=hs,country,origin,line,mfn,pref,pref_name,extra,note,method,source_title,source_url,doc_version,fetched_at,status&status=neq.error"),
    get(`tariff_changes?select=hs,country,origin,line,mfn_from,mfn_to,pref_from,pref_to,pref_name,source_title,source_url,detected_at&detected_at=gte.${since}`),
    get("fx_rates?select=currency,per_usd,as_of,source_title,source_url,fetched_at"),
    get("freight_index?select=code,route,value,prev,as_of,source_title,source_url,fetched_at")]);
  LC.applyOfficialRates(tr); LC.applyTariffChanges(tc); LC.applyFxRates(fx); LC.applyFreightIndex(fi);
  LC_DATE = [...fx.map(r => r.as_of), ...fi.map(r => r.as_of)].filter(Boolean).sort().pop() || new Date().toISOString().slice(0, 10);
} catch (e) { LC = null; console.warn(`도착 가격 예시 못 만듦: ${e.message}`); }
const landedOf = c => {
  const e = EX[c.slug]; if (!LC || !e) return null;
  const hs = `${c.hs[0].slice(0, 4)}.${c.hs[0].slice(4, 6)}`; const T = LC.TARIFF[hs]; if (!T) return null;
  const out = {};
  for (const d of LC.DEST) {
    if (!T[d.id]) continue;
    const r = LC.landedCost({ from: "KR", to: d.id, hs, qty: 1, unitPrice: e[0], cur: "USD", grossKg: e[1], cbm: e[2], mode: "SEA", originOk: true, outCur: d.cur });
    if (!r.tariffKnown || !Number.isFinite(r.cost)) continue;
    const sum = f => Math.round(r.lines.filter(f).reduce((a, l) => a + (Number.isFinite(l.amount) ? l.amount : 0), 0));
    out[d.id] = { c: d.cur, g: sum(l => l.id === "goods"), f: sum(l => l.id === "freight" || l.id === "insurance"), d: sum(l => l.id === "duty"), x: sum(l => l.id.startsWith("x-")),
      o: sum(l => l.id.startsWith("fee-") || l.id === "broker" || l.id === "dest"), t: Math.round(r.cost), v: Math.round(r.vat), r: r.rate, fta: r.ftaApplies ? r.prefName || "FTA" : "",
      u: Math.round(LC.convert(r.cost, d.cur, "USD")), days: r.transitDays || null };
  }
  return Object.keys(out).length ? { ex: e, by: out } : null;
};
const DEF_CC = { en: "US", es: "ES", pt: "PT", vi: "VN", id: "ID", ar: "SA", tr: "TR", pl: "PL", hu: "HU", sk: "SK", de: "DE", ja: "JP", "zh-CN": "CN", "zh-TW": "TW" };
// 서버에서 기본 나라 표를 그려 두고(검색엔진·스크립트 꺼진 브라우저), 고르면 스크립트가 다시 그림
const landedBox = (l, U, lc, app, c) => {
  const names = new Intl.DisplayNames([LOC[l]], { type: "region" });
  const ids = Object.keys(lc.by).sort((a, b) => names.of(a).localeCompare(names.of(b), LOC[l]));
  const def = lc.by[DEF_CC[l]] ? DEF_CC[l] : ids[0];
  const L = { goods: U.lGoods, fr: U.lFreight, duty: U.lDuty, extra: U.lExtra, fees: U.lFees, total: U.lTotal, vat: U.lVat, fta: U.lFta, mfn: U.lMfn, days: U.lDays };
  const rowsOf = (x, fm) => [[L.goods, fm(x.g)], [L.fr, fm(x.f)], [`${L.duty} · ${x.r}% · ${x.fta ? fill(L.fta, { fta: x.fta }) : L.mfn}`, fm(x.d)], ...(x.x ? [[L.extra, fm(x.x)]] : []),
    [L.fees, fm(x.o)], [`<b>${L.total}</b>`, `<b>${fm(x.t)}</b>${x.c !== "USD" ? ` <small>≈ US$${x.u.toLocaleString("en-US")}</small>` : ""}`], ...(x.v ? [[L.vat, fm(x.v)]] : [])];
  const fmS = c => v => new Intl.NumberFormat(LOC[l], { style: "currency", currency: c, maximumFractionDigits: 0 }).format(v);
  const x0 = lc.by[def];
  const dl = rows => rows.map(([k, v]) => `<dt>${k.startsWith("<b>") ? k : esc(k)}</dt><dd>${v}</dd>`).join("");
  const data = JSON.stringify(lc.by).replace(/</g, "\\u003c"), lab = JSON.stringify(Object.fromEntries(Object.entries(L).map(([k, v]) => [k, esc(v)]))).replace(/</g, "\\u003c");
  return `<h2 style="font-size:18px;font-weight:500" id="landed">${esc(U.lH)}</h2>
<p class="sub">${esc(fill(U.lEx, { value: `US$${lc.ex[0].toLocaleString("en-US")}`, kg: lc.ex[1].toLocaleString(LOC[l]), cbm: lc.ex[2].toLocaleString(LOC[l]) }))}</p>
<label class="lcsel">${esc(U.lCountry)} <select id="lc-c">${ids.map(id => `<option value="${id}"${id === def ? " selected" : ""}>${esc(names.of(id))}</option>`).join("")}</select></label>
<dl id="lc-t">${dl(rowsOf(x0, fmS(x0.c)))}</dl><p class="sub" id="lc-d">${x0.days ? esc(fill(L.days, { a: x0.days[0], b: x0.days[1] })) : ""}</p>
<p class="sub" style="font-size:13px">${esc(fill(U.lNote, { date: LC_DATE }))}</p><div class="ctas"><a class="cta" id="lc-q" href="${rfqUrl(l, c, def)}">${esc(U.rfqCta)}</a><a class="sub" href="${app}">${esc(U.lCta)}</a></div>
<script>(function(){var D=${data},L=${lab},loc=${JSON.stringify(LOC[l])},s=document.getElementById("lc-c"),q=document.getElementById("lc-q");
function f(c){return function(v){return new Intl.NumberFormat(loc,{style:"currency",currency:c,maximumFractionDigits:0}).format(v)}}
function show(){var x=D[s.value];if(!x)return;var m=f(x.c),r=[[L.goods,m(x.g)],[L.fr,m(x.f)],[L.duty+" · "+x.r+"% · "+(x.fta?L.fta.replace("{fta}",x.fta):L.mfn),m(x.d)]];
if(x.x)r.push([L.extra,m(x.x)]);r.push([L.fees,m(x.o)],["<b>"+L.total+"</b>","<b>"+m(x.t)+"</b>"+(x.c!=="USD"?" <small>≈ US$"+x.u.toLocaleString("en-US")+"</small>":"")]);if(x.v)r.push([L.vat,m(x.v)]);
document.getElementById("lc-t").innerHTML=r.map(function(a){return"<dt>"+a[0]+"</dt><dd>"+a[1]+"</dd>"}).join("");
document.getElementById("lc-d").textContent=x.days?L.days.replace("{a}",x.days[0]).replace("{b}",x.days[1]):"";q.href=q.href.replace(/([?&]c=)[A-Z]{2}/,"$1"+s.value);}
try{var g=(navigator.language||"").split("-")[1];if(g&&D[g.toUpperCase()]&&!sessionStorage.getItem("lc-pick")){s.value=g.toUpperCase();show();}}catch(e){}
s.addEventListener("change",function(){try{sessionStorage.setItem("lc-pick","1")}catch(e){}show()});})();</script>`;
};

const trOf0 = {};
if (ps.length) { try { for (const r of await getAll(`content_tr?select=ref_id,lang,fields&kind=eq.product&ref_id=in.(${ps.map(p => p.id).join(",")})`)) (trOf0[r.ref_id] ||= {})[r.lang] = r.fields || {}; } catch (e) { console.warn(`상품 번역 못 읽음: ${e.message}`); } }
const catUrls = [];
fs.rmSync(path.join(dir, "suppliers"), { recursive: true, force: true });
for (const l of LANGS) if (l !== "en") fs.rmSync(path.join(dir, l, "suppliers"), { recursive: true, force: true });
for (const c of CATS) {
  const mine = ps.filter(p => catOf(p) === c);
  let ex = null; try { ex = await exportsOf(c.hs); } catch (e) { console.warn(`${c.slug} 통계 못 읽음: ${e.message}`); }
  const lc = landedOf(c);
  const hsTxt = c.hs.map(hsDot).join(", ");
  const alts = [...LANGS.map(l => [l, catPath(l, c)]), ["x-default", catPath("en", c)]];
  for (const l of LANGS) {
    const U = TR[l].ui, C = { ...c, ...(TR[l].cats?.[c.slug] || {}) }, canon = catPath(l, c), app = appUrl(l);
    const ch = ex?.change != null ? fill(ex.change >= 0 ? U.up : U.down, { pct: Math.abs(ex.change).toFixed(0) }) : "";
    const desc = `${C.h1}${DOT(l)}${ex ? `${fill(U.descEx, { total: usdL(ex.total, l), hs: hsTxt, n: ex.n, month: ymL(ex.last, l) })} ` : ""}${U.descTail}`.slice(0, 300);
    const langRow = `<p class="sub" style="font-size:13px">${esc(U.language)}: ${LANGS.map(x => x === l ? `<b>${esc(nativeName(x))}</b>` : `<a href="${catPath(x, c)}" hreflang="${x}" lang="${x}">${esc(nativeName(x))}</a>`).join(" · ")}</p>`;
    const body = `<p class="sub"><a href="${SITE}/products/">${esc(U.allProducts)}</a></p><h1>${esc(C.h1)}</h1><p>${esc(C.intro)}</p>
<a class="cta" href="${lc ? "#landed" : rfqUrl(l, c, DEF_CC[l])}">${esc(U.ctaQuote)}</a>
${mine.length ? `<h2 style="font-size:18px;font-weight:500">${esc(U.listed)}</h2><div class="list">${mine.map(p => { const co = cos.find(x => x.id === p.company_id) || {}; return `<a href="${SITE}${l === "en" ? "" : `/${l}`}/p/${slug(p)}/">${esc((l !== "en" && trOf0[p.id]?.[l]?.name_en) || p.name_en)}<small>${esc(co.name_en || "")}${p.moq ? ` · ${esc(U.moq)} ${num(p.moq)} ${unitOf(p.moq_unit)}` : ""}${p.lead_days ? ` · ${esc(fill(U.days, { n: p.lead_days }))}` : ""}</small></a>`; }).join("")}</div>`
  : `<p class="sub">${esc(U.noSuppliers)}</p>`}
${lc ? landedBox(l, U, lc, app, c) : ""}
${ex ? `<h2 style="font-size:18px;font-weight:500">${esc(U.exportsH)}</h2>
<p>${esc(fill(U.exportsP, { total: usdL(ex.total, l), n: ex.n, month: ymL(ex.last, l), hs: hsTxt }))}${esc(ch)}${DOT(l)}${esc(fill(U.alone, { month: ymL(ex.last, l), v: usdL(ex.months[11][1], l) }))}</p>
${bars(ex.months, l, U.barsLabel)}
<dl>${ex.top.map(([k, v]) => `<dt>${esc(new Intl.DisplayNames([LOC[l]], { type: "region" }).of(k) || k)}</dt><dd>${usdL(v, l)}</dd>`).join("")}</dl>
<p class="sub" style="font-size:13px">${esc(fill(U.source, { src: ex.kcs ? U.srcKcs : U.srcCt, month: ymL(ex.last, l) }))} <a href="${app}">${esc(U.liveLink)}</a></p>` : ""}
<h2 style="font-size:18px;font-weight:500">${esc(U.howH)}</h2>
<ul class="v"><li>${esc(U.how1)}</li><li>${esc(U.how2)}</li><li>${esc(U.how3)}</li></ul>
<a class="cta" href="${app}">${esc(U.openLeessi)}</a>
<p class="sub" style="font-size:13px">${esc(U.otherCats)} ${CATS.filter(x => x !== c && x.g === c.g).map(x => `<a href="${catPath(l, x)}">${esc(TR[l].cats?.[x.slug]?.name || x.name)}</a>`).join(" · ")}</p>
${langRow}`;
    const ld = [{ "@context": "https://schema.org", "@type": "CollectionPage", name: C.h1, description: desc, url: canon, inLanguage: l,
      ...(mine.length ? { mainEntity: { "@type": "ItemList", itemListElement: mine.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}/p/${slug(p)}/`, name: p.name_en })) } } : {}) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: U.products, item: `${SITE}/products/` }, { "@type": "ListItem", position: 2, name: C.name, item: canon }] }];
    const out = l === "en" ? path.join(dir, "suppliers", c.slug) : path.join(dir, l, "suppliers", c.slug);
    fs.mkdirSync(out, { recursive: true });
    fs.writeFileSync(path.join(out, "index.html"), page({ title: `${C.h1} | LEESSI LAB`, desc, canon, body, ld, lang: l, alts, U, app }));
    catUrls.push([canon, new Date().toISOString().slice(0, 10), alts]);
  }
}

// ── 상품 페이지 10개 언어 (2026-12-06): /p/<이름-id8>/ (영어) + /<언어>/p/<이름-id8>/, 서로 hreflang
// 상품 글(이름·소개·재질·규격)은 content_tr 의 번역 (content-translate 가 매일 seo 모드로 미리 만듦). 없으면 원문(영어)
const trOf = trOf0;
const UNIT = { pcs: ["uPcs", "uPc"], sets: ["uSets", "uSet"], kg: ["uKg", "uKg"], m: ["uM", "uM"], lots: ["uLots", "uLot"] };
const BKEY = { badge_biz: "bBiz", badge_factory: "bFactory", badge_export: "bExport", badge_customs: "bCustoms", badge_docs: "bDocs", badge_approved: "bApproved" };
const pPath = (l, p) => `${SITE}${l === "en" ? "" : `/${l}`}/p/${slug(p)}/`;
fs.rmSync(path.join(dir, "p"), { recursive: true, force: true });
for (const l of LANGS) if (l !== "en") fs.rmSync(path.join(dir, l, "p"), { recursive: true, force: true });
const urls = [];
for (const p of ps) {
  const co = cos.find(c => c.id === p.company_id) || {};
  const img = photoOf(p), cat = catOf(p);
  const alts = [...LANGS.map(l => [l, pPath(l, p)]), ["x-default", pPath("en", p)]];
  for (const l of LANGS) {
    const U = TR[l].ui, tr = l === "en" ? {} : trOf[p.id]?.[l] || {}, canon = pPath(l, p);
    const nm = tr.name_en || p.name_en, about = tr.description || p.description, mat = tr.material || p.material;
    const un = UNIT[p.moq_unit] || UNIT.pcs, uPl = U[un[0]], uOne = U[un[1]];
    const nf = v => Number(v).toLocaleString(LOC[l], { maximumFractionDigits: 2 });
    const price = p.price_type === "quote" ? U.pQuote : p.unit_price ? `${p.currency} ${nf(p.unit_price)}${p.price_type === "range" && p.price_max ? `–${nf(p.price_max)}` : ""} ${fill(U.pPer, { unit: uOne })} ${p.incoterm || ""}`.trim() : "";
    const desc = fill(U.pDesc, { name: nm, maker: `${co.name_en || U.pMaker}${co.city ? `, ${co.city}` : ""}`, moq: p.moq ? fill(U.pMoqS, { n: nf(p.moq), unit: uPl }) : "", lead: p.lead_days ? fill(U.pLeadS, { n: p.lead_days }) : "" }).slice(0, 300);
    const rows = [[U.pSupplier, `${co.name_en || "-"}${co.city ? ` · ${co.city}` : ""}`], [U.pPrice, price], [U.pMoq, p.moq ? `${nf(p.moq)} ${uPl}` : ""],
      [U.pLead, p.lead_days ? fill(U.days, { n: p.lead_days }) : ""], [U.pMaterial, mat], [U.pHs, hsDot(p.hs_code)], [U.pModel, p.model],
      [U.pCerts, (p.certifications || []).join(", ")], [U.pOrigin, U.pKorea]].filter(r => r[1]);
    const specs = (tr.specs && tr.specs.length ? tr.specs : Array.isArray(p.specs) ? p.specs : []).filter(x => x && x.k && x.v).slice(0, 30);
    const badges = BADGE.filter(([k]) => co[k]).map(([k, t]) => U[BKEY[k]] || t);
    const app = `${SITE}/?p=${p.id}${l === "en" ? "" : `&lang=${l}`}`;
    const ld = { "@context": "https://schema.org", "@type": "Product", name: nm, description: (about || desc).slice(0, 1000), inLanguage: l, ...(img ? { image: img } : {}),
      ...(p.model ? { mpn: p.model } : {}), countryOfOrigin: "KR", ...(mat ? { material: mat } : {}),
      manufacturer: { "@type": "Organization", name: co.name_en || undefined, address: { "@type": "PostalAddress", addressCountry: "KR", ...(co.city ? { addressLocality: co.city } : {}) } },
      ...(p.price_type === "fixed" && p.unit_price ? { offers: { "@type": "Offer", price: String(p.unit_price), priceCurrency: p.currency || "USD", url: canon, availability: "https://schema.org/InStock",
        eligibleQuantity: p.moq ? { "@type": "QuantitativeValue", minValue: Number(p.moq) } : undefined } } : {}) };
    const catName = cat ? TR[l].cats?.[cat.slug]?.name || cat.name : "";
    const langRow = `<p class="sub" style="font-size:13px">${esc(U.language)}: ${LANGS.map(x => x === l ? `<b>${esc(nativeName(x))}</b>` : `<a href="${pPath(x, p)}" hreflang="${x}" lang="${x}">${esc(nativeName(x))}</a>`).join(" · ")}</p>`;
    const body = `<p class="sub"><a href="${SITE}/products/">${esc(U.allProducts)}</a>${cat ? ` · <a href="${catPath(l, cat)}">${esc(catName)}</a>` : ""}</p><h1>${esc(nm)}</h1><p class="sub">${esc(co.name_en || "")}${co.city ? ` · ${esc(co.city)}` : ""} · ${esc(U.pMadeIn)}</p>
${img ? `<div class="img"><img src="${esc(img)}" alt="${esc(nm)}" loading="lazy"></div>` : ""}
<a class="cta" href="${app}">${esc(U.pSee)}</a>
<dl>${rows.map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join("")}</dl>
${specs.length ? `<h2 style="font-size:18px;font-weight:500">${esc(U.pSpecs)}</h2><dl>${specs.map(x => `<dt>${esc(x.k)}</dt><dd>${esc(x.v)}</dd>`).join("")}</dl>` : ""}
${about ? `<h2 style="font-size:18px;font-weight:500">${esc(U.pAbout)}</h2><p style="white-space:pre-wrap">${esc(about)}</p>` : ""}
${l !== "en" && Object.keys(tr).length ? `<p class="sub" style="font-size:12px">${esc(U.pTrNote)}</p>` : ""}
${badges.length ? `<h2 style="font-size:18px;font-weight:500">${esc(U.pChecked)}</h2><ul class="v">${badges.map(t => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
<p class="sub">${esc(U.pPrivate)}</p><a class="cta" href="${app}">${esc(U.pRequest)}</a>
${langRow}`;
    const out = l === "en" ? path.join(dir, "p", slug(p)) : path.join(dir, l, "p", slug(p));
    fs.mkdirSync(out, { recursive: true });
    fs.writeFileSync(path.join(out, "index.html"), page({ title: fill(U.pTitle, { name: nm }), desc, canon, body, ld, img, lang: l, alts, U, app: appUrl(l) }));
    urls.push([canon, (p.updated_at || p.published_at || "").slice(0, 10), alts]);
  }
}

// 전체 목록
fs.mkdirSync(path.join(dir, "products"), { recursive: true });
const listBody = `<h1>Korean industrial parts and tooling</h1><p class="sub">Molds, precision parts, cutting tools, pipe fittings, wire rope, power equipment and more from Korean manufacturers. Each product shows the landed cost to your country with official duties.</p>
<h2 style="font-size:18px;font-weight:500">Categories</h2><div class="list">${CATS.map(c => `<a href="${SITE}/suppliers/${c.slug}/">${esc(c.name)}<small>HS ${c.hs.map(hsDot).join(", ")}</small></a>`).join("")}</div>
${ps.length ? `<h2 style="font-size:18px;font-weight:500">Products</h2>` : ""}
${ps.length ? `<div class="list">${ps.map(p => { const co = cos.find(c => c.id === p.company_id) || {}; return `<a href="${SITE}/p/${slug(p)}/">${esc(p.name_en)}<small>${esc(co.name_en || "")} · ${p.hs_code ? `HS ${esc(hsDot(p.hs_code))}` : ""}${p.lead_days ? ` · ${p.lead_days} days` : ""}</small></a>`; }).join("")}</div>`
  : `<p>No supplier has listed products yet. <a href="${SITE}/">Open the app</a> to describe the part you need and we will match Korean manufacturers.</p>`}
<a class="cta" href="${SITE}/">Open LEESSI LAB</a>`;
fs.writeFileSync(path.join(dir, "products", "index.html"), page({ title: "Korean industrial parts, molds and tooling suppliers | LEESSI LAB", desc: `Korean manufacturers of molds, precision parts, cutting tools, pipe fittings and industrial equipment, with landed cost to ${LC?.DEST?.length || 42} countries.`, canon: `${SITE}/products/`, body: listBody }));

// 언어별 분야 목록 (2026-12-07): /suppliers/ (영어) · /<언어>/suppliers/ — 홈페이지 번역본이 그 언어 목록으로 바로 보냄
const idxPath = l => `${SITE}${l === "en" ? "" : `/${l}`}/suppliers/`;
const idxUrls = [];
for (const l of LANGS) {
  const U = TR[l].ui, nm = c => TR[l].cats?.[c.slug]?.name || c.name;
  const langRow = `<p class="sub" style="font-size:13px">${esc(U.language)}: ${LANGS.map(x => x === l ? `<b>${esc(nativeName(x))}</b>` : `<a href="${idxPath(x)}" hreflang="${x}" lang="${x}">${esc(nativeName(x))}</a>`).join(" · ")}</p>`;
  const body = `<h1>${esc(U.products)}</h1><div class="list">${CATS.map(c => `<a href="${catPath(l, c)}">${esc(nm(c))}<small>HS ${c.hs.map(hsDot).join(", ")}</small></a>`).join("")}</div>
<a class="cta" href="${appUrl(l)}">${esc(U.ctaQuote)}</a>${langRow}`;
  const out = path.join(dir, ...(l === "en" ? [] : [l]), "suppliers");
  fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(path.join(out, "index.html"), page({ title: `${U.products} | LEESSI LAB`, desc: CATS.slice(0, 8).map(nm).join(", ").slice(0, 300), canon: idxPath(l), body, lang: l, alts: [...LANGS.map(x => [x, idxPath(x)]), ["x-default", idxPath("en")]], U, app: appUrl(l) }));
  idxUrls.push(idxPath(l));
}

const today = new Date().toISOString().slice(0, 10);
const sm = [[`${SITE}/`, today], [`${SITE}/products/`, today], ...idxUrls.map(u => [u, today]), ...catUrls, ...urls];
fs.writeFileSync(path.join(dir, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sm.map(([u, d, al]) => `  <url><loc>${u}</loc>${d ? `<lastmod>${d}</lastmod>` : ""}${(al || []).map(([l, h]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${h}"/>`).join("")}</url>`).join("\n")}\n</urlset>\n`);
// AI 학습·수집 봇은 막고 검색 엔진(구글·네이버·빙·다음)은 그대로 (2026-12-08 대표 요청). robots.txt 는 봇이 스스로 지키는 약속이라
// 지키지 않는 수집기는 못 막음 — 그쪽은 방화벽(Cloudflare 등)이 있어야 함. 목록은 각 회사가 공개한 봇 이름. deploy-app.mjs 의 AI_UA 와 같이 고칠 것
const AI_BOTS = ["GPTBot", "ChatGPT-User", "OAI-SearchBot", "ClaudeBot", "Claude-Web", "Claude-User", "Claude-SearchBot", "anthropic-ai", "Google-Extended", "GoogleOther", "Google-CloudVertexBot",
  "Applebot-Extended", "PerplexityBot", "Perplexity-User", "CCBot", "Bytespider", "TikTokSpider", "Amazonbot", "Meta-ExternalAgent", "Meta-ExternalFetcher", "FacebookBot", "cohere-ai", "cohere-training-data-crawler",
  "Diffbot", "Omgilibot", "Omgili", "YouBot", "AI2Bot", "Ai2Bot-Dolma", "Timpibot", "ImagesiftBot", "DuckAssistBot", "MistralAI-User", "Kangaroo Bot", "PetalBot", "PanguBot", "ICC-Crawler", "ISSCyberRiskCrawler",
  "Sidetrade indexer bot", "VelenPublicWebCrawler", "Webzio-Extended", "img2dataset", "FriendlyCrawler", "iaskspider", "QuillBot", "SemrushBot-OCOB", "SemrushBot-SWA", "DataForSeoBot", "AhrefsBot", "MJ12bot", "DotBot", "BLEXBot", "Scrapy"];
fs.writeFileSync(path.join(dir, "robots.txt"), `# AI training, AI answer engines and bulk data collection are not permitted on this site.\n# Text and data mining rights are reserved (see /.well-known/tdmrep.json).\n${AI_BOTS.map(b => `User-agent: ${b}`).join("\n")}\nDisallow: /\n\nUser-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
fs.mkdirSync(path.join(dir, ".well-known"), { recursive: true });
fs.writeFileSync(path.join(dir, ".well-known", "tdmrep.json"), JSON.stringify([{ location: "/", "tdm-reservation": 1 }]) + "\n");
fs.writeFileSync(path.join(dir, "ai.txt"), "# LEESSI LAB: no AI training, no automated extraction, no use by AI agents on behalf of competitors.\nUser-Agent: *\nDisallow: /\n");
console.log(`분야 페이지 ${catUrls.length}개, 상품 페이지 ${ps.length}개 (테스트 ${all.length - ps.length}개 제외), sitemap ${sm.length}줄`);
