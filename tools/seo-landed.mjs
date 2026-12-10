// frontend_react/src/workspace/data/sourcing.js
var clip = (hs10) => ({ title: `\uAD00\uC138\uCCAD CLIP: 2026 \uC138\uC728 ${hs10} (2026-12-04 \uC870\uD68C)`, url: `https://unipass.customs.go.kr/clip/index.do` });
var KR_TARIFF = {
  "8483.40": {
    mfn: 8,
    pref: null,
    prefName: null,
    source: clip("8483409050"),
    note: { ko: "8483.40-9050 \uBCFC\uC2A4\uD06C\uB8E8: \uAE30\uBCF8 8% (WTO 13%\uBCF4\uB2E4 \uB0AE\uC740 \uAE30\uBCF8\uC138\uC728 \uC801\uC6A9). RCEP \uC77C\uBCF8 \uC591\uD5C8 \uC5C6\uC74C: \uC77C\uBC18 \uC138\uC728 \uC801\uC6A9" }
  },
  "8481.20": {
    mfn: 8,
    pref: 0,
    prefName: "\uD55C-EU FTA",
    source: clip("8481201000"),
    note: { ko: "8481.20-1000 \uC720\uC555\uBC38\uBE0C: \uAE30\uBCF8 8%, \uD55C-EU FTA 0%" }
  },
  "8505.11": {
    mfn: 8,
    pref: 1.6,
    prefName: "\uD55C-\uC911 FTA",
    source: clip("8505119000"),
    note: { ko: "8505.11-9000: \uAE30\uBCF8 8%, \uD55C-\uC911 FTA 1.6% (RCEP \uC911\uAD6D 5.3%\uBCF4\uB2E4 \uC720\uB9AC). \uD560\uB2F9\uAD00\uC138 0%\uB294 \uCE5C\uD658\uACBD\uCC28 \uBD80\uD488 \uC81C\uC870\uC6A9\uC5D0\uB9CC" }
  },
  "3911.90": {
    mfn: 6.5,
    pref: 0,
    prefName: "\uD55C-\uBBF8 FTA",
    source: clip("3911909000"),
    note: { ko: "3911.90-9000: \uAE30\uBCF8 8%\uBCF4\uB2E4 \uB0AE\uC740 WTO \uC591\uD5C8 6.5% \uC801\uC6A9. \uD55C-\uBBF8 FTA 0%" }
  },
  "8542.31": {
    mfn: 0,
    pref: null,
    prefName: null,
    source: clip("8542311000"),
    note: { ko: "ITA \uBB34\uC138" }
  }
};

// frontend_react/src/workspace/data/countries.js
var p = (id, name, mode = "SEA") => ({ id, name, mode, en: name.replace(/\s*\([^)]*[가-힣][^)]*\)/g, "").trim() });
var a = (cc, iata, city, id) => ({ id: id || `${cc}${iata}-A`, name: `${city} \uACF5\uD56D (${iata})`, mode: "AIR", en: `${city} (${iata})`, iata });
var DEST = [
  // ── 북미
  {
    id: "US",
    region: "na",
    cur: "USD",
    names: ["United States", "\uBBF8\uAD6D", "\u30A2\u30E1\u30EA\u30AB", "\u7F8E\u570B", "\u7F8E\u56FD", "USA"],
    ports: [p("USLAX", "Los Angeles"), p("USLGB", "Long Beach"), p("USOAK", "Oakland"), p("USSEA", "Seattle"), p("USNYC", "New York"), p("USSAV", "Savannah"), p("USCHS", "Charleston"), p("USORF", "Norfolk"), p("USHOU", "Houston"), a("US", "LAX", "Los Angeles"), a("US", "ORD", "Chicago O'Hare"), a("US", "JFK", "New York JFK"), a("US", "ATL", "Atlanta"), a("US", "DFW", "Dallas-Fort Worth")]
  },
  {
    id: "MX",
    region: "na",
    cur: "MXN",
    names: ["Mexico", "\uBA55\uC2DC\uCF54", "\u30E1\u30AD\u30B7\u30B3", "\u58A8\u897F\u54E5", "\u58A8\u897F\u54E5", "Mexiko"],
    ports: [p("MXZLO", "Manzanillo"), p("MXLZC", "L\xE1zaro C\xE1rdenas"), p("MXVER", "Veracruz"), p("MXATM", "Altamira"), a("MX", "MEX", "Mexico City"), a("MX", "GDL", "Guadalajara"), a("MX", "MTY", "Monterrey")],
    demo: { company: "Baj\xEDo Moldes y Componentes S.A. de C.V.", city: "Quer\xE9taro", contact: "Luis Hern\xE1ndez", email: "compras@bajiomoldes.example" }
  },
  {
    id: "CA",
    region: "na",
    cur: "CAD",
    names: ["Canada", "\uCE90\uB098\uB2E4", "\u30AB\u30CA\u30C0", "\u52A0\u62FF\u5927", "\u52A0\u62FF\u5927", "Kanada"],
    ports: [p("CAVAN", "Vancouver"), p("CAPRR", "Prince Rupert"), p("CAMTR", "Montreal"), p("CAHAL", "Halifax"), a("CA", "YYZ", "Toronto"), a("CA", "YVR", "Vancouver")],
    demo: { company: "Great Lakes Tooling Ltd.", city: "Windsor, ON", contact: "Emily Tremblay", email: "purchasing@greatlakestooling.example" }
  },
  // ── EU 27 (관세 공동, 부가세·항구만 다름)
  {
    id: "DE",
    region: "eu",
    eu: true,
    vat: 19,
    lane: "eu-n",
    cur: "EUR",
    names: ["Germany", "\uB3C5\uC77C", "\u30C9\u30A4\u30C4", "\u5FB7\u570B", "\u5FB7\u56FD", "Deutschland"],
    ports: [p("DEHAM", "Hamburg"), p("DEBRV", "Bremerhaven"), a("DE", "FRA", "Frankfurt", "DEFRA"), a("DE", "MUC", "Munich"), a("DE", "LEJ", "Leipzig/Halle")]
  },
  { id: "FR", region: "eu", eu: true, vat: 20, lane: "eu-n", cur: "EUR", names: ["France", "\uD504\uB791\uC2A4", "\u30D5\u30E9\u30F3\u30B9", "\u6CD5\u570B", "\u6CD5\u56FD", "Frankreich"], ports: [p("FRLEH", "Le Havre"), p("FRFOS", "Marseille-Fos"), a("FR", "CDG", "Paris Charles de Gaulle"), a("FR", "LYS", "Lyon")] },
  { id: "IT", region: "eu", eu: true, vat: 22, lane: "eu-m", cur: "EUR", names: ["Italy", "\uC774\uD0C8\uB9AC\uC544", "\u30A4\u30BF\u30EA\u30A2", "\u7FA9\u5927\u5229", "\u610F\u5927\u5229", "Italien"], ports: [p("ITGOA", "Genoa"), p("ITSPE", "La Spezia"), p("ITTRS", "Trieste"), a("IT", "MXP", "Milan Malpensa"), a("IT", "FCO", "Rome Fiumicino")] },
  { id: "ES", region: "eu", eu: true, vat: 21, lane: "eu-m", cur: "EUR", names: ["Spain", "\uC2A4\uD398\uC778", "\u30B9\u30DA\u30A4\u30F3", "\u897F\u73ED\u7259", "\u897F\u73ED\u7259", "Spanien"], ports: [p("ESVLC", "Valencia"), p("ESBCN", "Barcelona"), p("ESALG", "Algeciras"), a("ES", "MAD", "Madrid"), a("ES", "BCN", "Barcelona")] },
  { id: "NL", region: "eu", eu: true, vat: 21, lane: "eu-n", cur: "EUR", names: ["Netherlands", "\uB124\uB35C\uB780\uB4DC", "\u30AA\u30E9\u30F3\u30C0", "\u8377\u862D", "\u8377\u5170", "Niederlande"], ports: [p("NLRTM", "Rotterdam"), a("NL", "AMS", "Amsterdam Schiphol")] },
  { id: "PL", region: "eu", eu: true, vat: 23, lane: "eu-n", cur: "EUR", names: ["Poland", "\uD3F4\uB780\uB4DC", "\u30DD\u30FC\u30E9\u30F3\u30C9", "\u6CE2\u862D", "\u6CE2\u5170", "Polen"], ports: [p("PLGDN", "Gda\u0144sk"), p("PLGDY", "Gdynia"), a("PL", "WAW", "Warsaw")] },
  { id: "CZ", region: "eu", eu: true, vat: 21, lane: "eu-n", cur: "EUR", names: ["Czechia", "\uCCB4\uCF54", "\u30C1\u30A7\u30B3", "\u6377\u514B", "\u6377\u514B", "Tschechien"], ports: [p("DEHAM", "Hamburg (\u2192 \uCCB4\uCF54 \uB0B4\uB959)"), a("CZ", "PRG", "Prague")], inland: true },
  { id: "HU", region: "eu", eu: true, vat: 27, lane: "eu-m", cur: "EUR", names: ["Hungary", "\uD5DD\uAC00\uB9AC", "\u30CF\u30F3\u30AC\u30EA\u30FC", "\u5308\u7259\u5229", "\u5308\u7259\u5229", "Ungarn"], ports: [p("SIKOP", "Koper (\u2192 \uD5DD\uAC00\uB9AC \uB0B4\uB959)"), a("HU", "BUD", "Budapest")], inland: true },
  { id: "SK", region: "eu", eu: true, vat: 23, lane: "eu-n", cur: "EUR", names: ["Slovakia", "\uC2AC\uB85C\uBC14\uD0A4\uC544", "\u30B9\u30ED\u30D0\u30AD\u30A2", "\u65AF\u6D1B\u4F10\u514B", "\u65AF\u6D1B\u4F10\u514B", "Slowakei"], ports: [p("DEHAM", "Hamburg (\u2192 \uC2AC\uB85C\uBC14\uD0A4\uC544 \uB0B4\uB959)"), p("SIKOP", "Koper (\u2192 \uC2AC\uB85C\uBC14\uD0A4\uC544 \uB0B4\uB959)"), a("SK", "BTS", "Bratislava")], inland: true },
  { id: "AT", region: "eu", eu: true, vat: 20, lane: "eu-m", cur: "EUR", names: ["Austria", "\uC624\uC2A4\uD2B8\uB9AC\uC544", "\u30AA\u30FC\u30B9\u30C8\u30EA\u30A2", "\u5967\u5730\u5229", "\u5965\u5730\u5229", "\xD6sterreich"], ports: [p("SIKOP", "Koper (\u2192 \uC624\uC2A4\uD2B8\uB9AC\uC544 \uB0B4\uB959)"), p("DEHAM", "Hamburg (\u2192 \uC624\uC2A4\uD2B8\uB9AC\uC544 \uB0B4\uB959)"), a("AT", "VIE", "Vienna")], inland: true },
  { id: "BE", region: "eu", eu: true, vat: 21, lane: "eu-n", cur: "EUR", names: ["Belgium", "\uBCA8\uAE30\uC5D0", "\u30D9\u30EB\u30AE\u30FC", "\u6BD4\u5229\u6642", "\u6BD4\u5229\u65F6", "Belgien"], ports: [p("BEANR", "Antwerp"), p("BEZEE", "Zeebrugge"), a("BE", "BRU", "Brussels"), a("BE", "LGG", "Li\xE8ge")] },
  { id: "SE", region: "eu", eu: true, vat: 25, lane: "eu-n", cur: "EUR", names: ["Sweden", "\uC2A4\uC6E8\uB374", "\u30B9\u30A6\u30A7\u30FC\u30C7\u30F3", "\u745E\u5178", "\u745E\u5178", "Schweden"], ports: [p("SEGOT", "Gothenburg"), a("SE", "ARN", "Stockholm Arlanda"), a("SE", "GOT", "Gothenburg Landvetter")] },
  { id: "RO", region: "eu", eu: true, vat: 21, lane: "eu-m", cur: "EUR", names: ["Romania", "\uB8E8\uB9C8\uB2C8\uC544", "\u30EB\u30FC\u30DE\u30CB\u30A2", "\u7F85\u99AC\u5C3C\u4E9E", "\u7F57\u9A6C\u5C3C\u4E9A", "Rum\xE4nien"], ports: [p("ROCND", "Constan\u021Ba"), a("RO", "OTP", "Bucharest Otopeni")] },
  { id: "PT", region: "eu", eu: true, vat: 23, lane: "eu-n", cur: "EUR", names: ["Portugal", "\uD3EC\uB974\uD22C\uAC08", "\u30DD\u30EB\u30C8\u30AC\u30EB", "\u8461\u8404\u7259", "\u8461\u8404\u7259", "Portugal"], ports: [p("PTSIE", "Sines"), p("PTLEI", "Leix\xF5es"), a("PT", "LIS", "Lisbon"), a("PT", "OPO", "Porto")] },
  { id: "SI", region: "eu", eu: true, vat: 22, lane: "eu-m", cur: "EUR", names: ["Slovenia", "\uC2AC\uB85C\uBCA0\uB2C8\uC544", "\u30B9\u30ED\u30D9\u30CB\u30A2", "\u65AF\u6D1B\u7DAD\u5C3C\u4E9E", "\u65AF\u6D1B\u6587\u5C3C\u4E9A", "Slowenien"], ports: [p("SIKOP", "Koper"), a("SI", "LJU", "Ljubljana")] },
  { id: "DK", region: "eu", eu: true, vat: 25, lane: "eu-n", cur: "EUR", names: ["Denmark", "\uB374\uB9C8\uD06C", "\u30C7\u30F3\u30DE\u30FC\u30AF", "\u4E39\u9EA5", "\u4E39\u9EA6", "D\xE4nemark"], ports: [p("DKAAR", "Aarhus"), p("DKCPH", "Copenhagen"), a("DK", "CPH", "Copenhagen")] },
  { id: "FI", region: "eu", eu: true, vat: 25.5, lane: "eu-n", cur: "EUR", names: ["Finland", "\uD540\uB780\uB4DC", "\u30D5\u30A3\u30F3\u30E9\u30F3\u30C9", "\u82AC\u862D", "\u82AC\u5170", "Finnland"], ports: [p("FIHEL", "Helsinki"), p("FIKTK", "Kotka"), a("FI", "HEL", "Helsinki-Vantaa")] },
  { id: "IE", region: "eu", eu: true, vat: 23, lane: "eu-n", cur: "EUR", names: ["Ireland", "\uC544\uC77C\uB79C\uB4DC", "\u30A2\u30A4\u30EB\u30E9\u30F3\u30C9", "\u611B\u723E\u862D", "\u7231\u5C14\u5170", "Irland"], ports: [p("IEDUB", "Dublin"), p("IEORK", "Cork"), a("IE", "DUB", "Dublin")] },
  { id: "GR", region: "eu", eu: true, vat: 24, lane: "eu-m", cur: "EUR", names: ["Greece", "\uADF8\uB9AC\uC2A4", "\u30AE\u30EA\u30B7\u30E3", "\u5E0C\u81D8", "\u5E0C\u814A", "Griechenland"], ports: [p("GRPIR", "Piraeus"), p("GRSKG", "Thessaloniki"), a("GR", "ATH", "Athens")] },
  { id: "BG", region: "eu", eu: true, vat: 20, lane: "eu-m", cur: "EUR", names: ["Bulgaria", "\uBD88\uAC00\uB9AC\uC544", "\u30D6\u30EB\u30AC\u30EA\u30A2", "\u4FDD\u52A0\u5229\u4E9E", "\u4FDD\u52A0\u5229\u4E9A", "Bulgarien"], ports: [p("BGVAR", "Varna"), p("BGBOJ", "Burgas"), a("BG", "SOF", "Sofia")] },
  { id: "HR", region: "eu", eu: true, vat: 25, lane: "eu-m", cur: "EUR", names: ["Croatia", "\uD06C\uB85C\uC544\uD2F0\uC544", "\u30AF\u30ED\u30A2\u30C1\u30A2", "\u514B\u7F85\u57C3\u897F\u4E9E", "\u514B\u7F57\u5730\u4E9A", "Kroatien"], ports: [p("HRRJK", "Rijeka"), a("HR", "ZAG", "Zagreb")] },
  { id: "LT", region: "eu", eu: true, vat: 21, lane: "eu-n", cur: "EUR", names: ["Lithuania", "\uB9AC\uD22C\uC544\uB2C8\uC544", "\u30EA\u30C8\u30A2\u30CB\u30A2", "\u7ACB\u9676\u5B9B", "\u7ACB\u9676\u5B9B", "Litauen"], ports: [p("LTKLJ", "Klaip\u0117da"), a("LT", "VNO", "Vilnius")] },
  { id: "LV", region: "eu", eu: true, vat: 21, lane: "eu-n", cur: "EUR", names: ["Latvia", "\uB77C\uD2B8\uBE44\uC544", "\u30E9\u30C8\u30D3\u30A2", "\u62C9\u812B\u7DAD\u4E9E", "\u62C9\u8131\u7EF4\u4E9A", "Lettland"], ports: [p("LVRIX", "Riga"), a("LV", "RIX", "Riga")] },
  { id: "EE", region: "eu", eu: true, vat: 24, lane: "eu-n", cur: "EUR", names: ["Estonia", "\uC5D0\uC2A4\uD1A0\uB2C8\uC544", "\u30A8\u30B9\u30C8\u30CB\u30A2", "\u611B\u6C99\u5C3C\u4E9E", "\u7231\u6C99\u5C3C\u4E9A", "Estland"], ports: [p("EETLL", "Tallinn (Muuga)"), a("EE", "TLL", "Tallinn")] },
  { id: "LU", region: "eu", eu: true, vat: 17, lane: "eu-n", cur: "EUR", names: ["Luxembourg", "\uB8E9\uC148\uBD80\uB974\uD06C", "\u30EB\u30AF\u30BB\u30F3\u30D6\u30EB\u30AF", "\u76E7\u68EE\u5821", "\u5362\u68EE\u5821", "Luxemburg"], ports: [p("BEANR", "Antwerp (\u2192 \uB8E9\uC148\uBD80\uB974\uD06C \uB0B4\uB959)"), a("LU", "LUX", "Luxembourg")], inland: true },
  { id: "CY", region: "eu", eu: true, vat: 19, lane: "eu-m", cur: "EUR", names: ["Cyprus", "\uD0A4\uD504\uB85C\uC2A4", "\u30AD\u30D7\u30ED\u30B9", "\u8CFD\u666E\u52D2\u65AF", "\u585E\u6D66\u8DEF\u65AF", "Zypern"], ports: [p("CYLMS", "Limassol"), a("CY", "LCA", "Larnaca")] },
  { id: "MT", region: "eu", eu: true, vat: 18, lane: "eu-m", cur: "EUR", names: ["Malta", "\uBAB0\uD0C0", "\u30DE\u30EB\u30BF", "\u99AC\u723E\u4ED6", "\u9A6C\u8033\u4ED6", "Malta"], ports: [p("MTMAR", "Marsaxlokk"), a("MT", "MLA", "Malta")] },
  // ── 유럽 기타
  {
    id: "GB",
    region: "eur",
    cur: "GBP",
    names: ["United Kingdom", "\uC601\uAD6D", "\u30A4\u30AE\u30EA\u30B9", "\u82F1\u570B", "\u82F1\u56FD", "Vereinigtes K\xF6nigreich"],
    ports: [p("GBFXT", "Felixstowe"), p("GBSOU", "Southampton"), p("GBLGP", "London Gateway"), p("GBLIV", "Liverpool"), a("GB", "LHR", "London Heathrow"), a("GB", "EMA", "East Midlands")],
    demo: { company: "Midlands Precision Plastics Ltd.", city: "Coventry", contact: "Oliver Hughes", email: "buying@midlandsprecision.example" }
  },
  {
    id: "TR",
    region: "eur",
    cur: "TRY",
    names: ["T\xFCrkiye", "\uD280\uB974\uD0A4\uC608", "\u30C8\u30EB\u30B3", "\u571F\u8033\u5176", "\u571F\u8033\u5176", "T\xFCrkei"],
    ports: [p("TRAMR", "Ambarl\u0131 (Istanbul)"), p("TRGEM", "Gemlik (Bursa)"), p("TRMER", "Mersin"), p("TRIZM", "Izmir"), a("TR", "IST", "Istanbul")],
    demo: { company: "Bursa Otomotiv Kal\u0131p San. A.\u015E.", city: "Bursa", contact: "Mehmet Y\u0131lmaz", email: "satinalma@bursakalip.example" }
  },
  // ── 아시아
  {
    id: "CN",
    region: "asia",
    cur: "CNY",
    names: ["China", "\uC911\uAD6D", "\u4E2D\u56FD", "\u4E2D\u570B", "\u4E2D\u56FD", "China"],
    ports: [p("CNSHA", "Shanghai"), p("CNNBG", "Ningbo"), p("CNYTN", "Yantian (Shenzhen)"), p("CNQDG", "Qingdao"), p("CNTXG", "Tianjin Xingang"), p("CNXMG", "Xiamen"), p("CNNSA", "Nansha (Guangzhou)"), a("CN", "PVG", "Shanghai Pudong", "CNPVG"), a("CN", "PEK", "Beijing Capital"), a("CN", "CAN", "Guangzhou"), a("CN", "SZX", "Shenzhen")]
  },
  {
    id: "JP",
    region: "asia",
    cur: "JPY",
    names: ["Japan", "\uC77C\uBCF8", "\u65E5\u672C", "\u65E5\u672C", "\u65E5\u672C", "Japan"],
    ports: [p("JPOSA", "Osaka"), p("JPTYO", "Tokyo"), p("JPYOK", "Yokohama"), p("JPNGO", "Nagoya"), p("JPUKB", "Kobe"), p("JPHKT", "Hakata (Fukuoka)"), a("JP", "NRT", "Tokyo Narita", "JPNRT"), a("JP", "HND", "Tokyo Haneda"), a("JP", "KIX", "Osaka Kansai"), a("JP", "NGO", "Nagoya Chubu")]
  },
  {
    id: "TW",
    region: "asia",
    cur: "TWD",
    names: ["Taiwan", "\uB300\uB9CC", "\u53F0\u6E7E", "\u53F0\u7063", "\u53F0\u6E7E", "Taiwan"],
    ports: [p("TWKEL", "Keelung"), p("TWKHH", "Kaohsiung"), p("TWTXG", "Taichung"), a("TW", "TPE", "Taipei Taoyuan", "TWTPE")]
  },
  {
    id: "IN",
    region: "asia",
    cur: "USD",
    names: ["India", "\uC778\uB3C4", "\u30A4\u30F3\u30C9", "\u5370\u5EA6", "\u5370\u5EA6", "Indien"],
    ports: [p("INNSA", "Nhava Sheva (Mumbai)"), p("INMAA", "Chennai"), p("INMUN", "Mundra"), a("IN", "MAA", "Chennai"), a("IN", "DEL", "Delhi"), a("IN", "BOM", "Mumbai")]
  },
  {
    id: "VN",
    region: "asia",
    cur: "USD",
    names: ["Vietnam", "\uBCA0\uD2B8\uB0A8", "\u30D9\u30C8\u30CA\u30E0", "\u8D8A\u5357", "\u8D8A\u5357", "Vietnam"],
    ports: [p("VNHPH", "Hai Phong"), p("VNSGN", "Ho Chi Minh (Cat Lai)"), p("VNDAD", "Da Nang"), a("VN", "HAN", "Hanoi Noi Bai"), a("VN", "SGN", "Ho Chi Minh Tan Son Nhat")]
  },
  {
    id: "TH",
    region: "asia",
    cur: "THB",
    names: ["Thailand", "\uD0DC\uAD6D", "\u30BF\u30A4", "\u6CF0\u570B", "\u6CF0\u56FD", "Thailand"],
    ports: [p("THLCH", "Laem Chabang"), p("THBKK", "Bangkok"), a("TH", "BKK", "Bangkok Suvarnabhumi")],
    demo: { company: "Eastern Seaboard Auto Parts Co., Ltd.", city: "Rayong", contact: "Somchai Prasert", email: "purchase@esautoparts.example" }
  },
  {
    id: "ID",
    region: "asia",
    cur: "IDR",
    names: ["Indonesia", "\uC778\uB3C4\uB124\uC2DC\uC544", "\u30A4\u30F3\u30C9\u30CD\u30B7\u30A2", "\u5370\u5C3C", "\u5370\u5EA6\u5C3C\u897F\u4E9A", "Indonesien"],
    ports: [p("IDTPP", "Tanjung Priok (Jakarta)"), p("IDSUB", "Surabaya (Tanjung Perak)"), a("ID", "CGK", "Jakarta Soekarno-Hatta")],
    demo: { company: "PT Cikarang Presisi Komponen", city: "Cikarang", contact: "Budi Santoso", email: "pembelian@cikarangpresisi.example" }
  },
  // 싱가포르 (2026-12-07): 관세 0%(주류·담배·자동차·석유만 과세) + 수입 GST. 통화 SGD (유럽중앙은행 고시)
  {
    id: "SG",
    region: "asia",
    cur: "SGD",
    names: ["Singapore", "\uC2F1\uAC00\uD3EC\uB974", "\u30B7\u30F3\u30AC\u30DD\u30FC\u30EB", "\u65B0\u52A0\u5761", "\u65B0\u52A0\u5761", "Singapur"],
    ports: [p("SGSIN", "Singapore"), a("SG", "SIN", "Singapore Changi")],
    demo: { company: "Tuas Precision Engineering Pte. Ltd.", city: "Singapore", contact: "Tan Wei Ming", email: "purchasing@tuasprecision.example" }
  },
  // ── 중동
  {
    id: "SA",
    region: "me",
    cur: "USD",
    names: ["Saudi Arabia", "\uC0AC\uC6B0\uB514\uC544\uB77C\uBE44\uC544", "\u30B5\u30A6\u30B8\u30A2\u30E9\u30D3\u30A2", "\u6C99\u70CF\u5730\u963F\u62C9\u4F2F", "\u6C99\u7279\u963F\u62C9\u4F2F", "Saudi-Arabien"],
    ports: [p("SADMM", "Dammam"), p("SAJED", "Jeddah"), a("SA", "RUH", "Riyadh"), a("SA", "JED", "Jeddah"), a("SA", "DMM", "Dammam")]
  },
  // 아랍에미리트 (2026-12-07): 한-UAE CEPA. 통화 AED (미국 달러 고정 3.6725, UAE 중앙은행)
  {
    id: "AE",
    region: "me",
    cur: "AED",
    names: ["United Arab Emirates", "\uC544\uB78D\uC5D0\uBBF8\uB9AC\uD2B8", "\u30A2\u30E9\u30D6\u9996\u9577\u56FD\u9023\u90A6", "\u963F\u62C9\u4F2F\u806F\u5408\u5927\u516C\u570B", "\u963F\u8054\u914B", "Vereinigte Arabische Emirate"],
    ports: [p("AEJEA", "Jebel Ali (Dubai)"), p("AEKHL", "Khalifa Port (Abu Dhabi)"), a("AE", "DXB", "Dubai", "AEDXB"), a("AE", "AUH", "Abu Dhabi")],
    demo: { company: "Khaleej Industrial Components L.L.C.", city: "Dubai", contact: "Omar Al Mansoori", email: "procurement@khaleejcomponents.example" }
  }
];
var flagOf = (id) => String.fromCodePoint(...[...id].map((ch) => 127462 + ch.charCodeAt(0) - 65));
DEST.forEach((c) => {
  c.flag = flagOf(c.id);
});
var DEST_BY_ID = Object.fromEntries(DEST.map((c) => [c.id, c]));
var DEST_IDS = DEST.map((c) => c.id);
var EU_IDS = DEST.filter((c) => c.eu).map((c) => c.id);
var WORLD_IDS = "AD AE AF AG AI AL AM AO AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GT GU GW GY HK HN HR HT HU ID IE IL IM IN IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW".split(" ");
var WORLD_FIRST_DEST = [...DEST_IDS.filter((id) => id !== "KR"), ...WORLD_IDS.filter((id) => !DEST_BY_ID[id])];

// frontend_react/src/workspace/data/tariff2.js
var n = (en, ko) => ({ en, ko });
var taric = (code) => ({ title: `EU TARIC ${code} / KR (2026-12-04)`, url: `https://ec.europa.eu/taxation_customs/dds2/taric/measures.jsp?Lang=en&SimDate=20261204&Area=KR&Taric=${code}&LangDescr=en` });
var uk = (code) => ({ title: `UK Trade Tariff ${code} (2026-12-04)`, url: `https://www.trade-tariff.service.gov.uk/commodities/${code}` });
var TR_IRK = { title: "T.C. Ticaret Bakanl\u0131\u011F\u0131, \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek 1 (3351)", url: "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir" };
var EU = "EU\u2013Korea FTA";
var UKF = "UK\u2013Korea FTA";
var TRF = "Korea\u2013T\xFCrkiye FTA";
var CBAM_STEEL = [{
  id: "cbam",
  name: n("CBAM applies (iron & steel, heading 7326)", "CBAM \uB300\uC0C1 (\uCCA0\uAC15, 7326 \uC804\uCCB4)"),
  text: n(
    "EU importers report embedded emissions for 2026 imports and must surrender CBAM certificates for them by 2027-09-30 (certificate sales start 2027-02-01). Importers under 50 t/year are exempt.",
    "EU \uC218\uC785\uC790\uAC00 2026\uB144 \uC218\uC785\uBD84\uC758 \uB0B4\uC7AC \uBC30\uCD9C\uB7C9\uC744 \uC2E0\uACE0\uD558\uACE0 2027-09-30\uAE4C\uC9C0 CBAM \uC778\uC99D\uC11C\uB97C \uC81C\uCD9C\uD574\uC57C \uD569\uB2C8\uB2E4 (\uC778\uC99D\uC11C \uD310\uB9E4\uB294 2027-02-01\uBD80\uD130). \uC5F0 50\uD1A4 \uC774\uD558 \uC218\uC785\uC790\uB294 \uBA74\uC81C"
  ),
  source: { title: "Regulation (EU) 2023/956 (CBAM), consolidated 2025-10-20, Annex I", url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02023R0956-20251020" }
}];
var igv = (rate) => [{
  id: "tr-igv",
  name: n(`Additional duty (\u0130GV), 0% with Korean origin proof, ${rate}% without`, `\uCD94\uAC00 \uAD00\uC138(\u0130GV): \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59 \uC2DC 0%, \uC5C6\uC73C\uBA74 ${rate}%`),
  text: n(
    `Korean-origin goods pay no \u0130GV. Without Korean preferential origin proof (e.g. shipped via the EU on an A.TR) the non-preferential \u0130GV of ${rate}% applies.`,
    `\uD55C\uAD6D\uC0B0\uC740 \u0130GV\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59 \uC5C6\uC774 \uB4E4\uC5B4\uAC00\uBA74(EU\uB97C \uAC70\uCCD0 A.TR\uB85C \uB4E4\uC5B4\uAC00\uB294 \uACBD\uC6B0 \uB4F1) \uC77C\uBC18\uAD6D \u0130GV ${rate}%\uAC00 \uBD99\uC2B5\uB2C8\uB2E4.`
  )
}];
var TARIFF_V2 = {
  "8480.79": {
    DE: { mfn: 1.7, pref: 0, prefName: EU, source: taric("8480790000") },
    GB: { mfn: 0, pref: 0, prefName: UKF, source: uk("8480790000") },
    TR: { mfn: 1.7, pref: 0, prefName: TRF, source: TR_IRK }
  },
  "8480.41": {
    DE: { mfn: 1.7, pref: 0, prefName: EU, source: taric("8480410000") },
    GB: { mfn: 0, pref: 0, prefName: UKF, source: uk("8480410000") },
    TR: { mfn: 1.7, pref: 0, prefName: TRF, source: TR_IRK }
  },
  "8207.30": {
    DE: { mfn: 2.7, pref: 0, prefName: EU, source: taric("8207301090") },
    GB: { mfn: 0, pref: 0, prefName: UKF, source: uk("8207301090") },
    TR: { mfn: 2.7, pref: 0, prefName: TRF, source: TR_IRK, alerts: igv(25) }
  },
  "8466.93": {
    DE: { mfn: 1.2, pref: 0, prefName: EU, source: taric("8466936000") },
    GB: { mfn: 0, pref: 0, prefName: UKF, source: uk("8466936000") },
    TR: { mfn: 1.2, pref: 0, prefName: TRF, source: TR_IRK }
  },
  "7326.90": {
    DE: { mfn: 2.7, pref: 0, prefName: EU, source: taric("7326909890"), alerts: CBAM_STEEL },
    GB: {
      mfn: 2,
      pref: 0,
      prefName: UKF,
      source: uk("7326909890"),
      note: n("UK CBAM starts 2027-01-01 and is expected to cover heading 7326.", "\uC601\uAD6D CBAM\uC774 2027-01-01\uBD80\uD130 \uC2DC\uD589\uB418\uBA70 7326 \uC804\uCCB4\uAC00 \uB300\uC0C1\uC73C\uB85C \uC608\uC815")
    },
    TR: { mfn: 2.7, pref: 0, prefName: TRF, source: TR_IRK, alerts: igv(15) }
  },
  "8487.90": {
    DE: { mfn: 1.7, pref: 0, prefName: EU, source: taric("8487909090") },
    GB: { mfn: 0, pref: 0, prefName: UKF, source: uk("8487909090") },
    TR: { mfn: 1.7, pref: 0, prefName: TRF, source: TR_IRK, alerts: igv(10) }
  }
};
var TR_CONFIRMED = {
  "8507.90": { mfn: 2.7, pref: 0, prefName: TRF, source: TR_IRK, alerts: igv(7) },
  "7616.99": { mfn: 6, pref: 0, prefName: TRF, source: TR_IRK, alerts: igv(5) },
  "8480.71": { mfn: 1.7, pref: 0, prefName: TRF, source: TR_IRK }
};
var hts = (code) => ({ title: `USITC HTS ${code} (Rev.23, 2026-11-10)`, url: `https://hts.usitc.gov/search?query=${code}` });
var HTS99 = { title: "HTSUS Chapter 99, U.S. notes 16(c) (Section 232) \xB7 52 (Section 301)", url: "https://hts.usitc.gov/reststop/file?release=currentRelease&filename=Chapter%2099" };
var FR_301 = { title: "FR 2026-15181: Section 301 actions (forced labor), Korea all-in 12.5% from 2026-07-24", url: "https://www.federalregister.gov/documents/2026/07/28/2026-15181/notice-of-actions-in-section-301-investigations-of-acts-policies-and-practices-of-various-economies" };
var PROC_11032 = { title: "Proclamation 11032 (FR 2026-11314)", url: "https://www.govinfo.gov/content/pkg/FR-2026-06-04/pdf/2026-11314.pdf" };
var MX_LIGIE = { title: "DOF 2022-06-07: LIGIE (Tarifa) + amendments to 2026-10-13 checked", url: "https://dof.gob.mx/2022/SEECO/SEECO_070622.pdf" };
var MX_7326 = { title: "DOF 2025-12-29: Decreto LIGIE (7326.90.99 35%, in force 2026-01-01)", url: "https://dof.gob.mx/nota_detalle.php?codigo=5777376&fecha=29/12/2025" };
var ca = (ch) => ({ title: `CBSA Customs Tariff T2026-3 (2026-12-01), Ch.${ch}`, url: `https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/2026/html/03/ch${ch}-eng.html` });
var CA_SURTAX = { title: "SOR/2025-267: Steel Derivative Goods Surtax Order (in force 2025-12-26)", url: "https://laws-lois.justice.gc.ca/eng/regulations/SOR-2025-267/FullText.html" };
var KORUS = "KORUS";
var CKF = "Canada\u2013Korea FTA";
var S301 = [{
  id: "s301fl",
  allIn: 12.5,
  status: "in force",
  needsCheck: false,
  source: FR_301,
  name: n("Section 301 forced labor (Korea, all-in 12.5%)", "Section 301 \uAC15\uC81C\uB178\uB3D9 \uAD00\uC138 (\uD55C\uAD6D\uC0B0 \uD569\uACC4 12.5%)")
}];
var S232_III = [{
  id: "s232steel",
  allIn: 15,
  status: "in force",
  needsCheck: false,
  source: PROC_11032,
  name: n("Section 232 steel derivative, Annex III (all-in 15%)", "Section 232 \uCCA0\uAC15 \uD30C\uC0DD\uD488 Annex III (\uD569\uACC4 15%)")
}];
var S232_IA = [{
  id: "s232steel50",
  rate: 50,
  status: "in force",
  needsCheck: false,
  source: HTS99,
  name: n("Section 232 steel derivative, Annex I-A (50% of full value)", "Section 232 \uCCA0\uAC15 \uD30C\uC0DD\uD488 Annex I-A (\uBB3C\uD488 \uC804\uCCB4 \uAC00\uACA9\uC758 50%)")
}];
var US_PENDING = n(
  "Pending: USTR proposed a Section 301 excess-capacity duty on Korea on 2026-12-03 (comments to 2027-01-05). Not in force; 232 goods would be exempt.",
  "\uB300\uAE30 \uC911: 2026-12-03 \uBBF8\uAD6D\uC774 \uD55C\uAD6D\uC0B0\uC5D0 \uACFC\uC789\uC0DD\uC0B0 301\uC870 \uAD00\uC138\uB97C \uC81C\uC548\uD588\uC2B5\uB2C8\uB2E4(\uC758\uACAC 2027-01-05\uAE4C\uC9C0). \uC544\uC9C1 \uC2DC\uD589 \uC804\uC774\uBA70 232 \uB300\uC0C1\uC740 \uC81C\uC678\uC548\uC785\uB2C8\uB2E4."
);
var usNote = (en, ko) => n(`${en} ${US_PENDING.en}`, `${ko} ${US_PENDING.ko}`);
var NA = {
  "8480.79": {
    US: {
      mfn: 3.1,
      pref: 0,
      prefName: KORUS,
      source: hts("8480.79.90"),
      extra: S232_III,
      note: usNote(
        "Blow moulds (8480.79.90.10) are on Annex III: all-in 15% if steel is \u226515% by weight, KORUS included (until 2027-12-31). Other moulds in 8480.79.90 are not 232 goods and pay the 12.5% all-in forced-labor 301 duty instead.",
        "\uBE14\uB85C \uAE08\uD615(8480.79.90.10)\uC740 Annex III \uB300\uC0C1: \uCCA0\uAC15 \uBB34\uAC8C \uBE44\uC911 15% \uC774\uC0C1\uC774\uBA74 KORUS\uB97C \uBC1B\uC544\uB3C4 \uD569\uACC4 15% (2027-12-31\uAE4C\uC9C0). \uAC19\uC740 \uD638\uC758 \uB2E4\uB978 \uAE08\uD615\uC740 232 \uB300\uC0C1\uC774 \uC544\uB2C8\uACE0 \uB300\uC2E0 \uAC15\uC81C\uB178\uB3D9 301\uC870\uB85C \uD569\uACC4 12.5%"
      )
    },
    MX: { mfn: 0, source: MX_LIGIE, note: n("8480.79.99: exempt (LIGIE 2022, no later decree changes it, DOF checked 2026-12-04).", "8480.79.99 \uBA74\uC138 (LIGIE 2022 \uC6D0\uBB38, \uC774\uD6C4 \uAC1C\uC815 \uACE0\uC2DC \uC5C6\uC74C, \uAD00\uBCF4 2026-12-04 \uD655\uC778)") },
    CA: { mfn: 0, pref: 0, prefName: CKF, source: ca(84) }
  },
  "8480.41": {
    US: {
      mfn: 3.1,
      pref: 0,
      prefName: KORUS,
      source: hts("8480.41.00"),
      extra: S301,
      note: usNote(
        "Not a Section 232 good. The forced-labor Section 301 duty brings Korean goods to 12.5% all-in, KORUS included.",
        "232\uC870 \uB300\uC0C1 \uC544\uB2D8. \uAC15\uC81C\uB178\uB3D9 301\uC870\uB85C KORUS\uB97C \uBC1B\uC544\uB3C4 \uD55C\uAD6D\uC0B0 \uD569\uACC4 12.5%"
      )
    },
    MX: { mfn: 0, source: MX_LIGIE, note: n("8480.41.02: exempt (LIGIE 2022).", "8480.41.02 \uBA74\uC138 (LIGIE 2022 \uC6D0\uBB38)") },
    CA: { mfn: 0, pref: 0, prefName: CKF, source: ca(84) }
  },
  "8207.30": {
    US: {
      mfn: 2.9,
      pref: 0,
      prefName: KORUS,
      source: hts("8207.30.60"),
      extra: S232_III,
      note: usNote(
        "Metal-forming dies (8207.30.60.62/.95) are on Annex III: all-in 15%. Stamping dies not for cutting metal (.60.32) and blanking/piercing dies (8207.30.30, MFN 5.7%) are not 232 goods: 12.5% all-in via Section 301. The statistical suffix decides, get a CBP ruling for progressive dies.",
        "\uAE08\uC18D \uC131\uD615 \uAE08\uD615(8207.30.60.62/.95)\uC740 Annex III\uB85C \uD569\uACC4 15%. \uAE08\uC18D\uC744 \uC790\uB974\uC9C0 \uC54A\uB294 \uC2A4\uD0EC\uD551 \uAE08\uD615(.60.32)\uACFC \uBE14\uB7AD\uD0B9\xB7\uD53C\uC5B4\uC2F1 \uAE08\uD615(8207.30.30, \uC77C\uBC18 5.7%)\uC740 232 \uB300\uC0C1\uC774 \uC544\uB2C8\uB77C 301\uC870\uB85C \uD569\uACC4 12.5%. \uC138\uBD80 \uBC88\uD638\uC5D0 \uB530\uB77C \uB2EC\uB77C\uC9C0\uB2C8 \uD504\uB85C\uADF8\uB808\uC2DC\uBE0C \uAE08\uD615\uC740 CBP \uC0AC\uC804\uC2EC\uC0AC \uAD8C\uC7A5"
      )
    },
    MX: { mfn: 0, source: MX_LIGIE, note: n("8207.30.03: exempt (LIGIE 2022).", "8207.30.03 \uBA74\uC138 (LIGIE 2022 \uC6D0\uBB38)") },
    CA: { mfn: 0, pref: 0, prefName: CKF, source: ca(82) }
  },
  "8466.93": {
    US: {
      mfn: 4.7,
      pref: 0,
      prefName: KORUS,
      source: hts("8466.93.53"),
      extra: S301,
      note: usNote("Not a Section 232 good. Forced-labor 301 brings it to 12.5% all-in.", "232\uC870 \uB300\uC0C1 \uC544\uB2D8. \uAC15\uC81C\uB178\uB3D9 301\uC870\uB85C \uD569\uACC4 12.5%")
    },
    MX: {
      mfn: 0,
      source: MX_LIGIE,
      note: n("8466.93.99 (or .04 for bed/base castings): exempt. Drill-press parts (8466.93.03) are 15%.", "8466.93.99(\uBCA0\uB4DC\xB7\uBCA0\uC774\uC2A4 \uC8FC\uBB3C\uC740 .04) \uBA74\uC138. \uB4DC\uB9B4 \uD504\uB808\uC2A4 \uBD80\uBD84\uD488(8466.93.03)\uC740 15%")
    },
    CA: { mfn: 0, pref: 0, prefName: CKF, source: ca(84) }
  },
  "7326.90": {
    US: {
      mfn: 2.9,
      pref: 0,
      prefName: KORUS,
      source: hts("7326.90.86"),
      extra: S232_IA,
      note: usNote(
        "Annex I-A (chapter 73, no weight test): 50% on the full value on top of the KORUS rate. Forced-labor 301 is waived.",
        "Annex I-A \uB300\uC0C1(73\uB958\uB77C \uBB34\uAC8C \uAE30\uC900 \uC5C6\uC74C): KORUS \uC138\uC728\uACFC \uBCC4\uB3C4\uB85C \uBB3C\uD488 \uC804\uCCB4 \uAC00\uACA9\uC758 50%. \uAC15\uC81C\uB178\uB3D9 301\uC870\uB294 \uBA74\uC81C"
      )
    },
    MX: {
      mfn: 35,
      source: MX_7326,
      note: n("Mexico has no FTA with Korea: 7326.90.99 rose from exempt to 35% on 2026-01-01.", "\uBA55\uC2DC\uCF54\uB294 \uD55C\uAD6D\uACFC FTA\uAC00 \uC5C6\uC5B4 7326.90.99\uAC00 2026-01-01\uBD80\uD130 \uBA74\uC138 \u2192 35%\uB85C \uC62C\uB790\uC2B5\uB2C8\uB2E4")
    },
    CA: {
      mfn: 6.5,
      pref: 0,
      prefName: CKF,
      source: ca(73),
      extra: [{
        id: "ca-steel",
        rate: 25,
        status: "in force",
        needsCheck: false,
        source: CA_SURTAX,
        name: n("Steel derivative surtax (25%, all origins)", "\uCCA0\uAC15 \uD30C\uC0DD\uD488 \uCD94\uAC00\uC138 (25%, \uBAA8\uB4E0 \uC6D0\uC0B0\uC9C0)")
      }],
      note: n(
        "CKFTA removes the 6.5% duty, but the 25% steel-derivative surtax (SOR/2025-267) has no FTA exemption. Exceptions: goods for vehicle or aircraft production imported before 2027-07-01.",
        "\uD55C-\uCE90\uB098\uB2E4 FTA\uB85C \uAD00\uC138 6.5%\uB294 \uC5C6\uC5B4\uC9C0\uC9C0\uB9CC \uCCA0\uAC15 \uD30C\uC0DD\uD488 \uCD94\uAC00\uC138 25%(SOR/2025-267)\uB294 FTA \uBA74\uC81C\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. 2027-07-01 \uC804 \uC790\uB3D9\uCC28\xB7\uD56D\uACF5\uAE30 \uC0DD\uC0B0\uC6A9 \uC218\uC785\uC740 \uC608\uC678"
      )
    }
  },
  "8487.90": {
    US: {
      mfn: 3.9,
      pref: 0,
      prefName: KORUS,
      source: hts("8487.90.00"),
      extra: S301,
      note: usNote(
        "Steel parts: 8487.90 is listed only as a derivative-aluminum item, so steel parts (<15% aluminum) are not 232 goods and pay 12.5% all-in via Section 301. Aluminum parts (\u226515% Al) pay 25% (Annex I-B).",
        "\uCCA0\uAC15 \uBD80\uD488: 8487.90\uC740 \uC54C\uB8E8\uBBF8\uB284 \uD30C\uC0DD\uD488\uC73C\uB85C\uB9CC \uC62C\uB77C \uC788\uC5B4 \uC54C\uB8E8\uBBF8\uB284 15% \uBBF8\uB9CC \uCCA0\uAC15 \uBD80\uD488\uC740 232 \uB300\uC0C1\uC774 \uC544\uB2C8\uACE0 301\uC870\uB85C \uD569\uACC4 12.5%. \uC54C\uB8E8\uBBF8\uB284 \uBD80\uD488(15% \uC774\uC0C1)\uC740 Annex I-B\uB85C 25%"
      )
    },
    MX: { mfn: 5, source: MX_LIGIE, note: n("8487.90.99: 5% (no FTA; LIGIE 2022). Brake linings 8487.90.03 rose to 25% on 2026-01-01 (DOF 2025-12-29). Mould holders 8487.90.07 are exempt.", "8487.90.99 5% (FTA \uC5C6\uC74C, LIGIE 2022 \uC6D0\uBB38). \uBE0C\uB808\uC774\uD06C \uB77C\uC774\uB2DD 8487.90.03\uC740 2026-01-01\uBD80\uD130 25% (\uAD00\uBCF4 2025-12-29). \uAE08\uD615 \uD640\uB354 8487.90.07\uC740 \uBA74\uC138") },
    CA: { mfn: 0, pref: 0, prefName: CKF, source: ca(84) }
  }
};
Object.entries(NA).forEach(([hs, v]) => Object.assign(TARIFF_V2[hs], v));
var jpT = (ch) => ({ title: `Japan Customs: Tariff Schedule as of 2026-12-03, Ch.${ch}`, url: `https://www.customs.go.jp/english/tariff/2026_12_03/data/e_${ch}.htm` });
var CN26 = { title: "\u4E2D\u56FD \u8D22\u653F\u90E8 \u8FDB\u51FA\u53E3\u7A0E\u5219(2026) \xB7 2026\u5E74\u5173\u7A0E\u8C03\u6574\u65B9\u6848 \u9644\u4EF66 (\u534F\u5B9A\u7A0E\u7387)", url: "https://gss.mof.gov.cn/gzdt/zhengcefabu/202512/t20251231_3981044.htm" };
var TWT = { title: "\u8CA1\u653F\u90E8 \u6D77\u95DC\u9032\u53E3\u7A05\u5247 (2014 consolidated + amendments to 2026-01-28)", url: "https://law-out.mof.gov.tw/LawContent.aspx?id=FL006328" };
var TW_113 = { title: "\u8CA1\u653F\u90E8 \u6D77\u95DC\u9032\u53E3\u7A05\u5247 113.08.14 amendment (73269090 column 1 6.2%, from 2026-01-01)", url: "https://law-out.mof.gov.tw/LawContent.aspx?id=FL006328" };
var clip2 = (hs10) => ({ title: `Korea Customs Service CLIP tariff lookup ${hs10} (2026)`, url: "https://unipass.customs.go.kr/clip/hsinfosrch/openULS0201002Q.do" });
var KCF = "China\u2013Korea FTA";
var cnN = (line, rcep) => n(`China line ${line}. Korea\u2013China FTA rate from the MOF 2026 annex (RCEP Korea ${rcep}%). Import VAT 13%.`, `\uC911\uAD6D \uC138\uBC88 ${line}. \uD55C-\uC911 FTA \uC138\uC728\uC740 \uC7AC\uC815\uBD80 2026 \uBD80\uC18D 6 \uAE30\uC900 (RCEP \uD55C\uAD6D ${rcep}%). \uC218\uC785 \uBD80\uAC00\uC138 13%`);
var twR = (rate, ccc) => ({
  mfn: rate,
  pref: null,
  prefName: null,
  source: TWT,
  note: n(`CCC ${ccc}, Column 1 ${rate}% (Korea has no FTA with Taiwan). Trade promotion fee 0.04%, business tax 5%.`, `CCC ${ccc}, \uC81C1\uB780 ${rate}% (\uD55C\uAD6D-\uB300\uB9CC FTA \uC5C6\uC74C). \uCD94\uC9C4\uBB34\uC5ED\uC11C\uBE44\uC2A4\uBE44 0.04%, \uC601\uC5C5\uC138 5%`)
});
var krNote = (jp2) => n(
  `Korea basic duty 8%; 0% under KORUS, Korea\u2013EU and Korea\u2013China FTAs (origin proof needed). Japanese goods pay ${jp2} under RCEP.`,
  `\uD55C\uAD6D \uAE30\uBCF8\uC138\uC728 8%, \uD55C-\uBBF8\xB7\uD55C-EU\xB7\uD55C-\uC911 FTA\uB294 0% (\uC6D0\uC0B0\uC9C0 \uC99D\uBE59 \uD544\uC694). \uC77C\uBCF8\uC0B0\uC740 RCEP\uB85C ${jp2}`
);
var KRF = "\uD55C-\uBBF8\xB7\uD55C-EU\xB7\uD55C-\uC911 FTA";
var ASIA = {
  "8480.79": {
    JP: { mfn: 0, pref: 0, prefName: null, source: jpT(84) },
    CN: { mfn: 5, pref: 0, prefName: KCF, source: CN26, note: cnN("8480.7900", 2.5) },
    TW: twR(2.5, "8480.79.00.00"),
    KR: { mfn: 8, pref: 0, prefName: KRF, source: clip2("8480790000"), note: krNote("4%") }
  },
  "8480.41": {
    JP: { mfn: 0, pref: 0, prefName: null, source: jpT(84) },
    CN: { mfn: 8, pref: 1.6, prefName: KCF, source: CN26, note: cnN("8480.4110 (die-casting moulds)", 5.3) },
    TW: twR(4, "8480.41.00.00"),
    KR: { mfn: 8, pref: 0, prefName: KRF, source: clip2("8480410000"), note: krNote("4%") }
  },
  "8207.30": {
    JP: { mfn: 0, pref: 0, prefName: null, source: jpT(82) },
    CN: {
      mfn: 8,
      pref: 1.6,
      prefName: KCF,
      source: CN26,
      note: n(
        "China line 8207.3000: MFN 8% (6% provisional only for car-body panel dies), Korea\u2013China FTA 1.6% (RCEP 4%) per the MOF 2026 annexes. Import VAT 13%.",
        "\uC911\uAD6D \uC138\uBC88 8207.3000: \uC77C\uBC18 8% (\uCC28\uCCB4 \uD328\uB110 \uAE08\uD615\uB9CC \uC7A0\uC815 6%), \uD55C-\uC911 FTA 1.6% (RCEP 4%). \uC7AC\uC815\uBD80 2026 \uBD80\uC18D\uC11C \uAE30\uC900. \uC218\uC785 \uBD80\uAC00\uC138 13%"
      )
    },
    TW: twR(10, "8207.30.10.00 (sheet-metal stamping dies; other tools 5%)"),
    KR: { mfn: 8, pref: 0, prefName: KRF, source: clip2("8207300000"), note: krNote("4%") }
  },
  "8466.93": {
    JP: { mfn: 0, pref: 0, prefName: null, source: jpT(84) },
    CN: { mfn: 0, pref: 0, prefName: null, source: CN26, note: cnN("8466.9390", 0) },
    TW: twR(2.5, "8466.93.90.10"),
    KR: {
      mfn: 8,
      pref: 0,
      prefName: KRF,
      source: clip2("8466939000"),
      note: n("Korea basic duty 8%; 0% under KORUS, Korea\u2013EU and Korea\u2013China FTAs. Japanese goods pay 8% (no RCEP rate).", "\uD55C\uAD6D \uAE30\uBCF8\uC138\uC728 8%, \uD55C-\uBBF8\xB7\uD55C-EU\xB7\uD55C-\uC911 FTA\uB294 0% (\uC6D0\uC0B0\uC9C0 \uC99D\uBE59 \uD544\uC694). \uC77C\uBCF8\uC0B0\uC740 RCEP \uC591\uD5C8\uAC00 \uC5C6\uC5B4 8%")
    }
  },
  "7326.90": {
    JP: { mfn: 0, pref: 0, prefName: null, source: jpT(73) },
    CN: { mfn: 8, pref: 0, prefName: KCF, source: CN26, note: cnN("7326.9090", 0) },
    TW: { ...twR(6.2, "7326.90.90.90"), source: TW_113 },
    KR: { mfn: 8, pref: 0, prefName: KRF, source: clip2("7326909000"), note: n("Korea basic duty 8%; 0% under KORUS, Korea\u2013EU and Korea\u2013China FTAs. No RCEP concession for Japan (8%). A 2026 quota duty of 0% applies only to goods named in the quota regulation.", "\uD55C\uAD6D \uAE30\uBCF8\uC138\uC728 8%, \uD55C-\uBBF8\xB7\uD55C-EU\xB7\uD55C-\uC911 FTA\uB294 0%. \uC77C\uBCF8\uC0B0\uC740 RCEP \uC591\uD5C8\uAC00 \uC5C6\uC5B4 8%. 2026 \uD560\uB2F9\uAD00\uC138 0%\uB294 \uD560\uB2F9\uAD00\uC138 \uADDC\uC815\uC5D0 \uC801\uD78C \uC6A9\uB3C4\xB7\uD488\uBAA9\uC5D0\uB9CC") }
  },
  "8487.90": {
    JP: { mfn: 0, pref: 0, prefName: null, source: jpT(84) },
    CN: { mfn: 8, pref: 0, prefName: KCF, source: CN26, note: cnN("8487.9000", 4) },
    TW: twR(2.5, "8487.90.90.00"),
    KR: { mfn: 8, pref: 0, prefName: KRF, source: clip2("8487909090"), note: n("Korea basic duty 8%; 0% under KORUS, Korea\u2013EU and Korea\u2013China FTAs (origin proof needed). No RCEP concession for Japan on this line, so Japanese goods pay 8%.", "\uD55C\uAD6D \uAE30\uBCF8\uC138\uC728 8%, \uD55C-\uBBF8\xB7\uD55C-EU\xB7\uD55C-\uC911 FTA\uB294 0% (\uC6D0\uC0B0\uC9C0 \uC99D\uBE59 \uD544\uC694). \uC774 \uC138\uBC88\uC740 RCEP \uC77C\uBCF8 \uC591\uD5C8\uAC00 \uC5C6\uC5B4 \uC77C\uBCF8\uC0B0\uC740 8%") }
  }
};
Object.entries(ASIA).forEach(([hs, v]) => Object.assign(TARIFF_V2[hs], v));
var IN2 = (code) => ({ title: `CBIC Customs Tariff ${code} \xB7 Finance Bill 2025/2026 \xB7 CEPA Notfn 151/152-2009 (2026-12-04)`, url: "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy" });
var VN2 = (code) => ({ title: `Ngh\u1ECB \u0111\u1ECBnh 26/2023/N\u0110-CP Ph\u1EE5 l\u1EE5c II ${code} \xB7 RCEP Annex E (Korea) \xB7 VKFTA 125/2022 (2026-12-04)`, url: "https://vanban.chinhphu.vn/?pageid=27160&docid=208020" });
var ZATCA = (code) => ({ title: `ZATCA Integrated Customs Tariff ${code} (2026-12-04)`, url: "https://eservices.zatca.gov.sa/sites/sc/en/tariff/Pages/TariffPages/TariffSearch.aspx" });
var INSW = (code) => ({ title: `INSW: Indonesia tariff ${code} (PMK 50/2026, IK-CEPA PMK 227/2022)`, url: "https://www.insw.go.id/intr" });
var TH_ITD = (code) => ({ title: `Thai Customs Integrated Tariff Database ${code} (2026-12-04)`, url: "http://itd.customs.go.th/igtf/viewerImportTariff.do" });
var SWS = [{ id: "sws", ofDuty: 10, status: "in force", needsCheck: false, name: n("Social Welfare Surcharge (10% of the duty paid)", "\uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138 (\uB0B8 \uAE30\uBCF8\uAD00\uC138\uC758 10%)"), source: IN2("848079") }];
var inNote = n(
  "IGST 18% on value + duties (input credit for registered buyers). CEPA rate needs an institution-issued certificate of origin; the Social Welfare Surcharge is 10% of the duty actually paid.",
  "IGST 18%(\uACFC\uC138\uAC00\uACA9+\uAD00\uC138, \uB4F1\uB85D \uC0AC\uC5C5\uC790\uB294 \uACF5\uC81C). CEPA \uC138\uC728\uC740 \uAE30\uAD00 \uBC1C\uAE09 \uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C \uD544\uC694. \uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138\uB294 \uC2E4\uC81C \uB0B8 \uAD00\uC138\uC758 10%"
);
var vnNote = n("VAT 8% until 2026-12-31 (Decree 174/2025), 10% from 2027. Use an RCEP certificate (Korea schedule 0%).", "\uBD80\uAC00\uC138 2026-12-31\uAE4C\uC9C0 8% (\uC2DC\uD589\uB839 174/2025), 2027\uB144\uBD80\uD130 10%. RCEP \uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C \uC0AC\uC6A9 (\uD55C\uAD6D \uC591\uD5C8 0%)");
var saNote = n(
  "No FTA in force with Korea (Korea\u2013GCC FTA signed, not in force per fta.go.kr 2026-12-04). VAT 15%, SABER certificate needed.",
  "\uD55C\uAD6D\uACFC \uBC1C\uD6A8\uB41C FTA \uC5C6\uC74C (\uD55C-GCC FTA \uC11C\uBA85\uB9CC, fta.go.kr 2026-12-04 \uAE30\uC900 \uBBF8\uBC1C\uD6A8). \uBD80\uAC00\uC138 15%, SABER \uC778\uC99D \uD544\uC694"
);
var IN_C = "India\u2013Korea CEPA";
var VKF = "Korea\u2013Vietnam FTA";
var IKC = "IK-CEPA";
var AK = "ASEAN\u2013Korea FTA";
var inE = (mfn, code, extra = {}) => ({ mfn, pref: 0, prefName: IN_C, source: IN2(code), extra: SWS, note: inNote, ...extra });
var vnE = (mfn, pref, prefName, code, extra = {}) => ({ mfn, pref, prefName, source: VN2(code), note: vnNote, ...extra });
var saE = (mfn, code) => ({ mfn, pref: null, prefName: null, source: ZATCA(code), note: saNote });
var idE = (mfn, code) => ({ mfn, pref: 0, prefName: IKC, source: INSW(code) });
var thE = (mfn, pref, prefName, code, extra = {}) => ({ mfn, pref, prefName, source: TH_ITD(code), ...extra });
var SOUTH = {
  "8480.79": { IN: inE(7.5, "8480 79 00"), VN: vnE(0, 0, "RCEP", "8480.79.90"), SA: saE(5, "848079000000"), ID: idE(5, "8480.79.90"), TH: thE(5, 0, AK, "8480.79.90") },
  "8480.41": { IN: inE(7.5, "8480 41 00", { pref: 5, note: n("India\u2013Korea CEPA 5% for 8480.41 (Notfn 152/2009), so the Social Welfare Surcharge is 0.5%. IGST 18%.", "8480.41\uC740 \uD55C-\uC778\uB3C4 CEPA 5% (\uACE0\uC2DC 152/2009)\uB77C \uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138 0.5%. IGST 18%") }), VN: vnE(0, 0, "RCEP", "8480.41.00"), SA: saE(5, "848041000000"), ID: idE(5, "8480.41.00"), TH: thE(5, 0, AK, "8480.41.00") },
  "8207.30": { IN: inE(10, "8207 30 00"), VN: vnE(0, 0, VKF, "8207.30.00"), SA: saE(15, "820730000001"), ID: idE(0, "8207.30.00"), TH: thE(10, 0, AK, "8207.30.00") },
  "8466.93": { IN: inE(7.5, "8466 93 10/90"), VN: vnE(0, 0, VKF, "8466.93.90"), SA: saE(0, "846693000001"), ID: idE(5, "8466.93.90"), TH: thE(0, 0, AK, "8466.93.90") },
  "7326.90": {
    IN: inE(15, "7326 90 99", { note: n("Basic duty 15% (cut from 25% by Finance Act 2025, from 2025-05-01). India\u2013Korea CEPA 0%. IGST 18%.", "\uAE30\uBCF8\uAD00\uC138 15% (2025 \uC7AC\uC815\uBC95\uC73C\uB85C 25%\uC5D0\uC11C \uC778\uD558, 2025-05-01\uBD80\uD130). \uD55C-\uC778\uB3C4 CEPA 0%. IGST 18%") }),
    VN: vnE(10, 0, "RCEP", "7326.90.99", { note: n("MFN 10%. RCEP (Korea schedule) 0% beats VKFTA 5%, use an RCEP certificate. VAT 8% until 2026-12-31, then 10%.", "\uCD5C\uD61C\uAD6D 10%. RCEP \uD55C\uAD6D \uC591\uD5C8 0%\uAC00 \uD55C-\uBCA0\uD2B8\uB0A8 FTA 5%\uBCF4\uB2E4 \uC720\uB9AC\uD558\uB2C8 RCEP \uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C \uC0AC\uC6A9. \uBD80\uAC00\uC138 2026-12-31\uAE4C\uC9C0 8%, \uC774\uD6C4 10%") }),
    SA: saE(15, "732690999999"),
    ID: idE(7.5, "7326.90.99"),
    TH: thE(10, 5, "ASEAN\u2013Korea FTA / RCEP", "7326.90.99")
  },
  "8487.90": { IN: inE(7.5, "8487 90 00"), VN: vnE(0, 0, VKF, "8487.90.00"), SA: saE(5, "848790000000"), ID: idE(5, "8487.90.00"), TH: thE(0, 0, AK, "8487.90.00") }
};
var SOUTH_OLD = {
  "8507.90": { IN: inE(10, "8507 90 90"), VN: vnE(5, 0, VKF, "8507.90.99"), SA: saE(5, "850790009999") },
  "7616.99": { IN: inE(10, "7616 99 90"), VN: vnE(15, 0, VKF, "7616.99.90"), SA: saE(12, "761699990000") }
};
Object.entries(SOUTH).forEach(([hs, v]) => Object.assign(TARIFF_V2[hs], v));
var TH_OLD = {
  "8507.90": thE(10, 5, AK, "8507.90.19", { note: n("Applied rate 10%. ASEAN\u2013Korea FTA 5% (RCEP 6.7\u201310%): use the AK certificate. VAT 7%.", "\uC2E4\uD589\uC138\uC728 10%. \uD55C-\uC544\uC138\uC548 FTA 5% (RCEP\uB294 6.7~10%): AK \uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C \uAD8C\uC7A5. \uBD80\uAC00\uC138 7%") }),
  "7616.99": thE(10, 0, AK, "7616.99.90"),
  "8480.71": thE(5, 0, AK, "8480.71.90")
};
var SA_8480_71 = {
  mfn: 0,
  pref: null,
  prefName: null,
  source: ZATCA("848071000000"),
  note: n("Saudi 12-digit line 848071000000: 0%. VAT 15%.", "\uC0AC\uC6B0\uB514 12\uC790\uB9AC 848071000000: 0%. \uBD80\uAC00\uC138 15%")
};

// frontend_react/src/workspace/data/tariff3.js
var n2 = (en, ko) => ({ en, ko });
var D = "2026-12-05";
var taric2 = (code) => ({ title: `EU TARIC ${code} / KR (${D})`, url: `https://ec.europa.eu/taxation_customs/dds2/taric/measures.jsp?Lang=en&SimDate=20261205&Area=KR&Taric=${code}&LangDescr=en` });
var uk2 = (code) => ({ title: `UK Trade Tariff ${code} (${D})`, url: `https://www.trade-tariff.service.gov.uk/commodities/${code}` });
var ca2 = (ch) => ({ title: `CBSA Customs Tariff T2026-3 (2026-12-01), Ch.${ch}`, url: `https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/2026/html/03/ch${ch}-eng.html` });
var jpT2 = (ch) => ({ title: `Japan Customs: Tariff Schedule as of 2026-12-03, Ch.${ch}`, url: `https://www.customs.go.jp/english/tariff/2026_12_03/data/e_${ch}.htm` });
var th = (code) => ({ title: `Thai Customs Integrated Tariff Database ${code} (${D})`, url: "http://itd.customs.go.th/igtf/viewerImportTariff.do" });
var MX_LIGIE2 = { title: "DOF 2022-06-07: LIGIE (Tarifa), all 16 later LIGIE amendments to 2026-12-04 checked", url: "https://dof.gob.mx/2022/SEECO/SEECO_070622.pdf" };
var MX_35 = { title: "DOF 2025-12-29: Decreto LIGIE (non-FTA countries, in force 2026-01-01)", url: "https://dof.gob.mx/nota_detalle.php?codigo=5777376&fecha=29/12/2025" };
var EU2 = "EU\u2013Korea FTA";
var UKF2 = "UK\u2013Korea FTA";
var CKF2 = "Canada\u2013Korea FTA";
var AK2 = "ASEAN\u2013Korea FTA";
var CBAM_7307 = [{
  id: "cbam",
  name: n2("CBAM applies (iron & steel, heading 7307)", "CBAM \uB300\uC0C1 (\uCCA0\uAC15, 7307 \uC804\uCCB4)"),
  text: n2(
    "EU importers report embedded emissions for 2026 imports and must surrender CBAM certificates for them by 2027-09-30 (certificate sales start 2027-02-01). Importers under 50 t/year are exempt.",
    "EU \uC218\uC785\uC790\uAC00 2026\uB144 \uC218\uC785\uBD84\uC758 \uB0B4\uC7AC \uBC30\uCD9C\uB7C9\uC744 \uC2E0\uACE0\uD558\uACE0 2027-09-30\uAE4C\uC9C0 CBAM \uC778\uC99D\uC11C\uB97C \uC81C\uCD9C\uD574\uC57C \uD569\uB2C8\uB2E4 (\uC778\uC99D\uC11C \uD310\uB9E4\uB294 2027-02-01\uBD80\uD130). \uC5F0 50\uD1A4 \uC774\uD558 \uC218\uC785\uC790\uB294 \uBA74\uC81C"
  ),
  source: { title: "Regulation (EU) 2023/956 (CBAM), consolidated 2025-10-20, Annex I", url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02023R0956-20251020" }
}];
var MX_NOFTA = n2("Mexico has no FTA with Korea, so the general LIGIE rate applies.", "\uBA55\uC2DC\uCF54\uB294 \uD55C\uAD6D\uACFC FTA\uAC00 \uC5C6\uC5B4 \uC77C\uBC18 \uC138\uC728\uC774 \uBD99\uC2B5\uB2C8\uB2E4");
var TARIFF_V3 = {
  "8207.70": {
    DE: { mfn: 2.7, pref: 0, prefName: EU2, source: taric2("8207701000") },
    GB: { mfn: 0, pref: 0, prefName: UKF2, source: uk2("8207701000") },
    CA: { mfn: 0, pref: 0, prefName: CKF2, source: ca2(82) },
    JP: { mfn: 0, pref: 0, prefName: null, source: jpT2(82), note: n2("Line 8207.70.090 (not high-speed steel): free.", "\uC138\uBC88 8207.70.090 (\uACE0\uC18D\uB3C4\uAC15 \uC544\uB2CC \uAC83): \uBB34\uC138") },
    TH: { mfn: 10, pref: 0, prefName: AK2, source: th("8207.70.00") },
    MX: { mfn: 0, source: MX_LIGIE2, note: n2("8207.70.03: exempt (LIGIE 2022, no later decree changes it).", "8207.70.03 \uBA74\uC138 (LIGIE 2022 \uC6D0\uBB38, \uC774\uD6C4 \uAC1C\uC815 \uACE0\uC2DC \uC5C6\uC74C)") }
  },
  "7307.93": {
    DE: { mfn: 3.7, pref: 0, prefName: EU2, source: taric2("7307931199"), alerts: CBAM_7307 },
    GB: { mfn: 0, pref: 0, prefName: UKF2, source: uk2("7307931199") },
    CA: { mfn: 0, pref: 0, prefName: CKF2, source: ca2(73) },
    JP: { mfn: 0, pref: 0, prefName: null, source: jpT2(73), note: n2("Line 7307.93.010 (carbon steel): free.", "\uC138\uBC88 7307.93.010 (\uD0C4\uC18C\uAC15): \uBB34\uC138") },
    TH: { mfn: 10, pref: 0, prefName: AK2, source: th("7307.93.10"), note: n2("7307.93.10: inside diameter under 15 cm.", "7307.93.10: \uC548\uC9C0\uB984 15cm \uBBF8\uB9CC") },
    MX: { mfn: 35, source: MX_35, note: n2(`7307.93.01: 35% from 2026-01-01 (exempt until 2024, then 25%). ${MX_NOFTA.en}`, `7307.93.01\uC740 2026-01-01\uBD80\uD130 35% (2024\uB144\uAE4C\uC9C0 \uBA74\uC138 \u2192 25% \u2192 35%). ${MX_NOFTA.ko}`) }
  },
  "7307.91": {
    DE: { mfn: 3.7, pref: 0, prefName: EU2, source: taric2("7307910090"), alerts: CBAM_7307 },
    GB: { mfn: 0, pref: 0, prefName: UKF2, source: uk2("7307910090") },
    CA: { mfn: 0, pref: 0, prefName: CKF2, source: ca2(73) },
    JP: { mfn: 0, pref: 0, prefName: null, source: jpT2(73) },
    TH: { mfn: 10, pref: 0, prefName: AK2, source: th("7307.91.10"), note: n2("7307.91.10: inside diameter under 15 cm.", "7307.91.10: \uC548\uC9C0\uB984 15cm \uBBF8\uB9CC") },
    MX: { mfn: 0, source: MX_LIGIE2, note: n2("7307.91.01: exempt (LIGIE 2022, no later decree changes it).", "7307.91.01 \uBA74\uC138 (LIGIE 2022 \uC6D0\uBB38, \uC774\uD6C4 \uAC1C\uC815 \uACE0\uC2DC \uC5C6\uC74C)") }
  },
  "6804.21": {
    DE: { mfn: 1.7, pref: 0, prefName: EU2, source: taric2("6804210090") },
    GB: { mfn: 0, pref: 0, prefName: UKF2, source: uk2("6804210090") },
    CA: { mfn: 0, pref: 0, prefName: CKF2, source: ca2(68) },
    JP: { mfn: 2.3, pref: 1, prefName: "RCEP", source: jpT2(68), note: n2("WTO rate 2.3%, RCEP (Korea) 1% in FY2026. Japan has no bilateral FTA with Korea.", "WTO \uC138\uC728 2.3%, RCEP \uD55C\uAD6D 1% (2026 \uD68C\uACC4\uC5F0\uB3C4). \uD55C-\uC77C \uC591\uC790 FTA \uC5C6\uC74C") },
    TH: { mfn: 3, pref: 0, prefName: AK2, source: th("6804.21.00") },
    MX: { mfn: 0, source: MX_LIGIE2, note: n2("6804.21.02: exempt (LIGIE 2022, no later decree changes it).", "6804.21.02 \uBA74\uC138 (LIGIE 2022 \uC6D0\uBB38, \uC774\uD6C4 \uAC1C\uC815 \uACE0\uC2DC \uC5C6\uC74C)") }
  },
  "7312.10": {
    DE: { mfn: 0, pref: 0, prefName: EU2, source: taric2("7312108313") },
    GB: { mfn: 0, pref: 0, prefName: UKF2, source: uk2("7312108313") },
    CA: { mfn: 0, pref: 0, prefName: CKF2, source: ca2(73) },
    JP: { mfn: 0, pref: 0, prefName: null, source: jpT2(73), note: n2("Line 7312.10.091 (ropes over 3 mm): free.", "\uC138\uBC88 7312.10.091 (\uB2E8\uBA74 3mm \uCD08\uACFC \uB85C\uD504): \uBB34\uC138") },
    TH: { mfn: 5, pref: 0, prefName: AK2, source: th("7312.10.99") },
    MX: { mfn: 35, source: MX_35, note: n2(`7312.10.05: 35% from 2026-01-01 (5% \u2192 25% in 2023 \u2192 35%). ${MX_NOFTA.en}`, `7312.10.05\uB294 2026-01-01\uBD80\uD130 35% (5% \u2192 2023\uB144 25% \u2192 35%). ${MX_NOFTA.ko}`) }
  }
};
var TRS = { title: "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)", url: "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir" };
var TRF2 = "Korea\u2013T\xFCrkiye FTA";
var igvTR = (rate) => [{
  id: "tr-igv",
  name: n2(`Additional duty (\u0130GV), 0% with Korean origin proof, ${rate}% without`, `\uCD94\uAC00 \uAD00\uC138(\u0130GV): \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59 \uC2DC 0%, \uC5C6\uC73C\uBA74 ${rate}%`),
  text: n2(
    `Korean-origin goods pay no \u0130GV. Without Korean preferential origin proof (e.g. shipped via the EU on an A.TR) the non-preferential \u0130GV of ${rate}% applies.`,
    `\uD55C\uAD6D\uC0B0\uC740 \u0130GV\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59 \uC5C6\uC774 \uB4E4\uC5B4\uAC00\uBA74(EU\uB97C \uAC70\uCCD0 A.TR\uB85C \uB4E4\uC5B4\uAC00\uB294 \uACBD\uC6B0 \uB4F1) \uC77C\uBC18\uAD6D \u0130GV ${rate}%\uAC00 \uBD99\uC2B5\uB2C8\uB2E4.`
  )
}];
var trE = (mfn, gtip, igv2, en, ko) => ({
  mfn,
  pref: 0,
  prefName: TRF2,
  source: TRS,
  ...igv2 ? { alerts: igvTR(igv2) } : {},
  note: n2(`GT\u0130P ${gtip}. ${en}`.trim(), `GT\u0130P ${gtip}. ${ko}`.trim())
});
Object.assign(TARIFF_V3["8207.70"], { TR: trE(2.7, "8207.70.10.00.00", 25, "Customs may also class carbide end mills as 8207.70.31.00.19, same rates.", "\uC138\uAD00\uC774 \uCD08\uACBD \uC5D4\uB4DC\uBC00\uC744 8207.70.31.00.19\uB85C \uBCFC \uC218\uB3C4 \uC788\uC73C\uB098 \uC138\uC728\uC740 \uAC19\uC74C") });
Object.assign(TARIFF_V3["7307.93"], { TR: trE(3.7, "7307.93.11.00.00 (elbows), .19 (tees, reducers, caps)", 10, "Anti-dumping (500 USD/t) applies to Chinese goods only.", "\uBC18\uB364\uD551(\uD1A4\uB2F9 500\uB2EC\uB7EC)\uC740 \uC911\uAD6D\uC0B0\uC5D0\uB9CC \uC801\uC6A9") });
Object.assign(TARIFF_V3["7307.91"], { TR: trE(3.7, "7307.91.00.00.00", 10, "Anti-dumping (500 USD/t) applies to Chinese goods only.", "\uBC18\uB364\uD551(\uD1A4\uB2F9 500\uB2EC\uB7EC)\uC740 \uC911\uAD6D\uC0B0\uC5D0\uB9CC \uC801\uC6A9") });
Object.assign(TARIFF_V3["6804.21"], { TR: trE(1.7, "6804.21.00.00.18", 0, "Grinding wheels carry no \u0130GV. Cutting discs (.13) and segments (.14) carry 25% \u0130GV without Korean origin proof.", "\uC5F0\uC0AD \uC22B\uB3CC\uC740 \u0130GV \uC5C6\uC74C. \uC808\uB2E8 \uB514\uC2A4\uD06C(.13)\xB7\uC138\uADF8\uBA3C\uD2B8(.14)\uB294 \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59\uC774 \uC5C6\uC73C\uBA74 \u0130GV 25%") });
Object.assign(TARIFF_V3["7312.10"], { TR: trE(0, "7312.10.83.00.00", 10, "Anti-dumping (500 USD/t) applies to Chinese and Russian goods only.", "\uBC18\uB364\uD551(\uD1A4\uB2F9 500\uB2EC\uB7EC)\uC740 \uC911\uAD6D\xB7\uB7EC\uC2DC\uC544\uC0B0\uC5D0\uB9CC \uC801\uC6A9") });
var hts2 = (code) => ({ title: `USITC HTS ${code} (Rev.23, 2026-11-10)`, url: `https://hts.usitc.gov/search?query=${code}` });
var HTS992 = { title: "HTSUS Chapter 99, U.S. notes 16(c)(iv) (Section 232, 9903.82.02) \xB7 52 (Section 301, 9903.05.71)", url: "https://hts.usitc.gov/reststop/file?release=currentRelease&filename=Chapter%2099" };
var FR_3012 = { title: "FR 2026-15181: Section 301 actions (forced labor), Korea all-in 12.5% from 2026-07-24", url: "https://www.federalregister.gov/documents/2026/07/28/2026-15181/notice-of-actions-in-section-301-investigations-of-acts-policies-and-practices-of-various-economies" };
var S3012 = [{
  id: "s301fl",
  allIn: 12.5,
  status: "in force",
  needsCheck: false,
  source: FR_3012,
  name: n2("Section 301 forced labor (Korea, all-in 12.5%)", "Section 301 \uAC15\uC81C\uB178\uB3D9 \uAD00\uC138 (\uD55C\uAD6D\uC0B0 \uD569\uACC4 12.5%)")
}];
var S232_IA2 = [{
  id: "s232steel50",
  rate: 50,
  status: "in force",
  needsCheck: false,
  source: HTS992,
  name: n2("Section 232 steel derivative, Annex I-A (50% of full value)", "Section 232 \uCCA0\uAC15 \uD30C\uC0DD\uD488 Annex I-A (\uBB3C\uD488 \uC804\uCCB4 \uAC00\uACA9\uC758 50%)")
}];
var PEND = n2(
  "Pending: USTR proposed a Section 301 excess-capacity duty on Korea on 2026-12-03 (comments to 2027-01-05). Not in force; 232 goods would be exempt.",
  "\uB300\uAE30 \uC911: 2026-12-03 \uBBF8\uAD6D\uC774 \uD55C\uAD6D\uC0B0\uC5D0 \uACFC\uC789\uC0DD\uC0B0 301\uC870 \uAD00\uC138\uB97C \uC81C\uC548\uD588\uC2B5\uB2C8\uB2E4(\uC758\uACAC 2027-01-05\uAE4C\uC9C0). \uC544\uC9C1 \uC2DC\uD589 \uC804\uC774\uBA70 232 \uB300\uC0C1\uC740 \uC81C\uC678\uC548\uC785\uB2C8\uB2E4."
);
var usN = (en, ko) => n2(`${en} ${PEND.en}`, `${ko} ${PEND.ko}`);
var NO_AD = n2("No US anti-dumping order on this product from Korea (ITA notices to 2026-11 checked).", "\uD55C\uAD6D\uC0B0 \uC774 \uD488\uBAA9\uC5D0 \uB300\uD55C \uBBF8\uAD6D \uBC18\uB364\uD551 \uBA85\uB839 \uC5C6\uC74C (ITA \uACF5\uACE0 2026-11\uAE4C\uC9C0 \uB300\uC870)");
var USA = {
  "8207.70": {
    mfn: 5,
    pref: 0,
    prefName: "KORUS",
    source: hts2("8207.70.30"),
    extra: S3012,
    note: usN(
      `8207.70.30 (working part over 0.2% tungsten). Not a Section 232 good (in heading 8207 only 8207.20.0070 and 8207.30.6062/6095 are). The forced-labor 301 duty brings Korean goods to 12.5% all-in, KORUS included. ${NO_AD.en}`,
      `8207.70.30 (\uC808\uC0AD\uBD80 \uD145\uC2A4\uD150 0.2% \uCD08\uACFC). 232\uC870 \uB300\uC0C1 \uC544\uB2D8 (8207\uC5D0\uC11C\uB294 8207.20.0070\xB78207.30.6062/6095\uB9CC \uB300\uC0C1). \uAC15\uC81C\uB178\uB3D9 301\uC870\uB85C KORUS\uB97C \uBC1B\uC544\uB3C4 \uD55C\uAD6D\uC0B0 \uD569\uACC4 12.5%. ${NO_AD.ko}`
    )
  },
  "6804.21": {
    mfn: 0,
    pref: null,
    prefName: null,
    source: hts2("6804.21.00"),
    extra: S3012,
    note: usN(
      `MFN free. Not a Section 232 good; the forced-labor 301 duty makes Korean goods 12.5% all-in. ${NO_AD.en}`,
      `\uC77C\uBC18 \uC138\uC728 \uBB34\uC138. 232\uC870 \uB300\uC0C1 \uC544\uB2D8. \uAC15\uC81C\uB178\uB3D9 301\uC870\uB85C \uD55C\uAD6D\uC0B0 \uD569\uACC4 12.5%. ${NO_AD.ko}`
    )
  },
  "7307.91": {
    mfn: 5.5,
    pref: 0,
    prefName: "KORUS",
    source: hts2("7307.91.50"),
    extra: S232_IA2,
    note: usN(
      `Annex I-A (whole 8-digit line): 50% of the full value on top of the KORUS rate. Forced-labor 301 is waived. ${NO_AD.en}`,
      `Annex I-A \uB300\uC0C1(8\uB2E8\uC704 \uC804\uCCB4): KORUS \uC138\uC728\uACFC \uBCC4\uB3C4\uB85C \uBB3C\uD488 \uC804\uCCB4 \uAC00\uACA9\uC758 50%. \uAC15\uC81C\uB178\uB3D9 301\uC870\uB294 \uBA74\uC81C. ${NO_AD.ko}`
    )
  },
  "7307.93": {
    mfn: 6.2,
    pref: 0,
    prefName: "KORUS",
    source: hts2("7307.93.30"),
    extra: S232_IA2,
    note: usN(
      "Annex I-A (whole 8-digit line): 50% of the full value on top of the KORUS rate. Forced-labor 301 is waived. No US anti-dumping order on Korean butt-weld fittings.",
      "Annex I-A \uB300\uC0C1(8\uB2E8\uC704 \uC804\uCCB4): KORUS \uC138\uC728\uACFC \uBCC4\uB3C4\uB85C \uBB3C\uD488 \uC804\uCCB4 \uAC00\uACA9\uC758 50%. \uAC15\uC81C\uB178\uB3D9 301\uC870\uB294 \uBA74\uC81C. \uD55C\uAD6D\uC0B0 \uB9DE\uB300\uAE30\uC6A9\uC811 \uC774\uC74C\uC1E0 \uBC18\uB364\uD551 \uBA85\uB839\uC740 \uC5C6\uC74C"
    ),
    alerts: [{
      id: "us-ad-fsf",
      name: n2("Forged fittings: US anti-dumping A-580-904", "\uB2E8\uC870 \uD53C\uD305\uC774\uBA74 \uBBF8\uAD6D \uBC18\uB364\uD551 A-580-904"),
      text: n2(
        "Forged steel fittings from Korea (ASME B16.11 socket-weld/threaded) are under AD order A-580-904: 17.08% all others, Samyoung Fitting 5.68%. The order says such goods may also enter under 7307.93.3010/3040. Plain B16.9 butt-weld fittings are outside its scope.",
        "\uD55C\uAD6D\uC0B0 \uB2E8\uC870 \uD53C\uD305(ASME B16.11 \uC18C\uCF13 \uC6A9\uC811\xB7\uB098\uC0AC\uC2DD)\uC740 \uBC18\uB364\uD551 \uBA85\uB839 A-580-904 \uB300\uC0C1: \uADF8 \uBC16\uC758 \uC5C5\uCCB4 17.08%, Samyoung Fitting 5.68%. \uBA85\uB839 \uC6D0\uBB38\uC5D0 7307.93.3010/3040\uC73C\uB85C\uB3C4 \uB4E4\uC5B4\uC62C \uC218 \uC788\uB2E4\uACE0 \uC801\uD600 \uC788\uC2B5\uB2C8\uB2E4. \uC77C\uBC18 B16.9 \uB9DE\uB300\uAE30\uC6A9\uC811 \uC774\uC74C\uC1E0\uB294 \uB300\uC0C1 \uC544\uB2D8"
      ),
      source: { title: "ITA A-580-904 Forged Steel Fittings from Korea (order FR 2021, sunset 2026)", url: "https://www.federalregister.gov/documents/search?conditions%5Bterm%5D=A-580-904" }
    }]
  },
  "7312.10": {
    mfn: 0,
    pref: null,
    prefName: null,
    source: hts2("7312.10.90"),
    extra: S232_IA2,
    note: usN(
      "MFN free. Annex I-A (all 7312.10.90 suffixes): 50% of the full value. Forced-labor 301 is waived. The old AD order on Korean steel wire rope was revoked in 2000; the remaining Korean order A-580-852 covers PC strand (7312.10.30), not wire rope.",
      "\uC77C\uBC18 \uC138\uC728 \uBB34\uC138. Annex I-A \uB300\uC0C1(7312.10.90 \uC804\uCCB4): \uBB3C\uD488 \uC804\uCCB4 \uAC00\uACA9\uC758 50%. \uAC15\uC81C\uB178\uB3D9 301\uC870\uB294 \uBA74\uC81C. \uD55C\uAD6D\uC0B0 \uC640\uC774\uC5B4\uB85C\uD504 \uBC18\uB364\uD551\uC740 2000\uB144 \uCCA0\uD68C. \uB0A8\uC740 A-580-852\uB294 PC \uAC15\uC5F0\uC120(7312.10.30)\uC774\uB77C \uB85C\uD504\uC640 \uB2E4\uB984"
    )
  }
};
Object.entries(USA).forEach(([hs, v]) => {
  TARIFF_V3[hs].US = v;
});
var EU_AD_FIT = { title: "Commission Implementing Regulation (EU) 2025/1309 (anti-dumping, tube or pipe fittings from Korea, Malaysia, Russia)", url: "https://eur-lex.europa.eu/eli/reg_impl/2025/1309/oj" };
var EU_AD_ROPE = { title: "Commission Implementing Regulation (EU) 2024/1666 (anti-dumping, steel ropes from China, extended to Korea)", url: "https://eur-lex.europa.eu/eli/reg_impl/2024/1666/oj" };
TARIFF_V3["7307.93"].DE.extra = [{
  id: "eu-552",
  rate: 44,
  status: "in force",
  needsCheck: false,
  source: EU_AD_FIT,
  name: n2("EU anti-dumping duty on Korean fittings (44%, TK Corporation 32.4%)", "EU \uBC18\uB364\uD551 \uAD00\uC138 (\uD55C\uAD6D\uC0B0 44%, TK Corporation 32.4%)")
}];
TARIFF_V3["7307.93"].DE.note = n2(
  "Anti-dumping (Reg. 2025/1309, 2025-07-04 to 2030-07-04) targets Korea directly: TK Corporation 32.4% (TARIC additional code C066), all other Korean makers 44%. The individual rate needs the invoice declaration set out in the regulation. Flanges, cast and threaded fittings are outside its scope.",
  "\uBC18\uB364\uD551(\uADDC\uC815 2025/1309, 2025-07-04 ~ 2030-07-04)\uC740 \uD55C\uAD6D\uC744 \uC9C1\uC811 \uACA8\uB0E5: TK Corporation 32.4% (TARIC \uCD94\uAC00 \uCF54\uB4DC C066), \uADF8 \uBC16\uC758 \uD55C\uAD6D \uC5C5\uCCB4 44%. \uAC1C\uBCC4 \uC138\uC728\uC740 \uADDC\uC815\uC5D0 \uC815\uD55C \uC1A1\uC7A5 \uC2E0\uACE0\uBB38\uC774 \uC788\uC5B4\uC57C \uD568. \uD50C\uB79C\uC9C0\xB7\uC8FC\uC870\xB7\uB098\uC0AC\uC2DD \uC774\uC74C\uC1E0\uB294 \uB300\uC0C1 \uC544\uB2D8"
);
TARIFF_V3["7312.10"].DE.extra = [{
  id: "eu-552",
  rate: 60.4,
  status: "in force",
  needsCheck: false,
  source: EU_AD_ROPE,
  name: n2("EU anti-dumping (China duty extended to Korea, 60.4%; 15 Korean makers exempt)", "EU \uBC18\uB364\uD551 (\uC911\uAD6D\uC0B0 \uAD00\uC138\uC758 \uD55C\uAD6D \uD655\uB300, 60.4%, \uD55C\uAD6D 15\uAC1C \uC5C5\uCCB4 \uBA74\uC81C)")
}];
TARIFF_V3["7312.10"].DE.note = n2(
  "Anti-circumvention: the 60.4% duty on Chinese steel ropes is extended to ropes consigned from Korea (Reg. 2024/1666, to 2029-06-08). Exempt Korean producers: Bosung, Chung Woo, CS, Cosmo Wire, Dae Heung, DSR, Kiswire, Shin Han, Ssang Yong Cable, YOUNGWIRE (A969), Daechang Steel (C057), Goodwire (B955), Manho (A926), Line Metal (B926), Seil Wire (A994). Goods from these makers with the right TARIC additional code pay 0%.",
  "\uC6B0\uD68C \uBC29\uC9C0: \uC911\uAD6D\uC0B0 \uAC15\uCCA0 \uB85C\uD504 \uBC18\uB364\uD551 60.4%\uB97C \uD55C\uAD6D\uC5D0\uC11C \uC120\uC801\uD55C \uB85C\uD504\uC5D0\uB3C4 \uB113\uD78C \uC870\uCE58 (\uADDC\uC815 2024/1666, 2029-06-08\uAE4C\uC9C0). \uBA74\uC81C \uD55C\uAD6D \uC0DD\uC0B0\uC790(\uADDC\uC815 \uC6D0\uBB38 \uD45C\uAE30): Bosung, Chung Woo, CS, Cosmo Wire, Dae Heung, DSR, Kiswire, Shin Han, Ssang Yong Cable, YOUNGWIRE (A969), Daechang Steel (C057), Goodwire (B955), Manho (A926), Line Metal (B926), Seil Wire (A994). \uC774 \uC5C5\uCCB4 \uC81C\uD488\uC744 \uD574\uB2F9 TARIC \uCD94\uAC00 \uCF54\uB4DC\uB85C \uC2E0\uACE0\uD558\uBA74 0%"
);
TARIFF_V3["7312.10"].GB.extra = [{
  id: "uk-552",
  rate: 60.4,
  status: "in force",
  needsCheck: false,
  source: { title: "UK Trade Tariff 7312108313: definitive anti-dumping duty, Korea (S.I. 2019/450, checked 2026-12-05)", url: "https://www.trade-tariff.service.gov.uk/commodities/7312108313" },
  name: n2("UK anti-dumping (China duty extended to Korea, 60.4%; named Korean makers exempt)", "\uC601\uAD6D \uBC18\uB364\uD551 (\uC911\uAD6D\uC0B0 \uAD00\uC138\uC758 \uD55C\uAD6D \uD655\uB300, 60.4%, \uC9C0\uC815 \uD55C\uAD6D \uC5C5\uCCB4 \uBA74\uC81C)")
}];
TARIFF_V3["7312.10"].GB.note = n2(
  "UK kept the EU anti-circumvention duty: 60.4% on ropes consigned from Korea unless made by an exempt producer: Bosung, Chung Woo, CS, Cosmo Wire, Dae Heung, DSR, Kiswire, Shin Han, Ssang Yong Cable, YOUNGWIRE (A969), Seil Wire (A994), Line Metal (B926), Goodwire (B955), Daechang Steel (C057). Manho (A926) is not on the UK list.",
  "\uC601\uAD6D\uB3C4 EU \uC6B0\uD68C \uBC29\uC9C0 \uAD00\uC138\uB97C \uC774\uC5B4\uBC1B\uC558\uC2B5\uB2C8\uB2E4: \uD55C\uAD6D\uC5D0\uC11C \uC120\uC801\uD55C \uB85C\uD504 60.4%, \uBA74\uC81C \uC0DD\uC0B0\uC790(\uC6D0\uBB38 \uD45C\uAE30) Bosung, Chung Woo, CS, Cosmo Wire, Dae Heung, DSR, Kiswire, Shin Han, Ssang Yong Cable, YOUNGWIRE (A969), Seil Wire (A994), Line Metal (B926), Goodwire (B955), Daechang Steel (C057)\uB294 \uC81C\uC678. Manho(A926)\uB294 \uC601\uAD6D \uD45C\uC5D0 \uC5C6\uC74C"
);
var CN262 = { title: "\u4E2D\u56FD \u8D22\u653F\u90E8 \u8FDB\u51FA\u53E3\u7A0E\u5219(2026) \xB7 2026\u5E74\u5173\u7A0E\u8C03\u6574\u65B9\u6848 \u9644\u4EF61\xB76 (\u7A0E\u59D4\u4F1A\u516C\u544A2025\u5E74\u7B2C11\u53F7)", url: "https://gss.mof.gov.cn/gzdt/zhengcefabu/202512/t20251231_3981044.htm" };
var TWT2 = { title: "\u8CA1\u653F\u90E8\u95DC\u52D9\u7F72 \u6D77\u95DC\u9032\u53E3\u7A05\u5247 (2023-10 consolidated + amendments to 2026-01-28)", url: "https://law-out.mof.gov.tw/LawContent.aspx?id=FL006328" };
var KCF2 = "China\u2013Korea FTA";
var cnN2 = (line, en, ko) => n2(`China line ${line}. ${en} Import VAT 13%.`, `\uC911\uAD6D \uC138\uBC88 ${line}. ${ko} \uC218\uC785 \uBD80\uAC00\uC138 13%`);
var twR2 = (rate, ccc) => ({
  mfn: rate,
  pref: null,
  prefName: null,
  source: TWT2,
  note: n2(
    `CCC ${ccc}, Column 1 ${rate}% (Korea has no FTA with Taiwan). No Taiwan anti-dumping duty on this Korean product. Trade promotion fee 0.04%, business tax 5%.`,
    `CCC ${ccc}, \uC81C1\uB780 ${rate}% (\uD55C\uAD6D-\uB300\uB9CC FTA \uC5C6\uC74C). \uB300\uB9CC\uC758 \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uCD94\uC9C4\uBB34\uC5ED\uC11C\uBE44\uC2A4\uBE44 0.04%, \uC601\uC5C5\uC138 5%`
  )
});
Object.assign(TARIFF_V3["8207.70"], {
  CN: { mfn: 8, pref: null, prefName: null, source: CN262, note: cnN2("8207.7090", "MFN 8%. Neither the Korea\u2013China FTA nor RCEP gives Korea a cut on 8207.70 (the diamond-tipped line 8207.7010 is also 8%).", "\uC77C\uBC18 8%. \uD55C-\uC911 FTA\xB7RCEP \uBAA8\uB450 8207.70\uC740 \uD55C\uAD6D \uC591\uD5C8 \uC5C6\uC74C (\uB2E4\uC774\uC544\uBAAC\uB4DC \uB0A0 8207.7010\uB3C4 8%)") },
  TW: twR2(5, "8207.70.00.00-0")
});
Object.assign(TARIFF_V3["7307.93"], {
  CN: { mfn: 7, pref: 0, prefName: KCF2, source: CN262, note: cnN2("7307.9300", "MFN 7%, Korea\u2013China FTA 0% (RCEP Korea 0%).", "\uC77C\uBC18 7%, \uD55C-\uC911 FTA 0% (RCEP \uD55C\uAD6D 0%)") },
  TW: twR2(10, "7307.93.00.00-4")
});
Object.assign(TARIFF_V3["7307.91"], {
  CN: { mfn: 7, pref: 1.4, prefName: KCF2, source: CN262, note: cnN2("7307.9100", "MFN 7%, Korea\u2013China FTA 1.4% in 2026 (RCEP Korea 3.5%).", "\uC77C\uBC18 7%, \uD55C-\uC911 FTA 2026\uB144 1.4% (RCEP \uD55C\uAD6D 3.5%)") },
  TW: twR2(10, "7307.91.00.00-6")
});
Object.assign(TARIFF_V3["6804.21"], {
  CN: { mfn: 8, pref: 0, prefName: KCF2, source: CN262, note: cnN2("6804.2110 (grinding wheels)", "MFN 8%, Korea\u2013China FTA 0% (RCEP Korea 4%).", "\uC77C\uBC18 8%, \uD55C-\uC911 FTA 0% (RCEP \uD55C\uAD6D 4%)") },
  TW: twR2(2, "6804.21.00.00-1")
});
Object.assign(TARIFF_V3["7312.10"], {
  CN: { mfn: 4, pref: 0, prefName: KCF2, source: CN262, note: cnN2("7312.1000", "MFN 4%, Korea\u2013China FTA 0% (RCEP Korea 0%).", "\uC77C\uBC18 4%, \uD55C-\uC911 FTA 0% (RCEP \uD55C\uAD6D 0%)") },
  TW: twR2(0, "7312.10.90.20-4 (ropes and cables)")
});
var IN3 = (code) => ({ title: `CBIC Customs Tariff ${code} \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (${D})`, url: "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy" });
var ZATCA2 = (code) => ({ title: `ZATCA Integrated Customs Tariff ${code} (updated 2026-11-30, checked ${D})`, url: "https://eservices.zatca.gov.sa/sites/sc/en/tariff/Pages/TariffPages/TariffSearch.aspx" });
var inE2 = (code, tariff, en, ko) => ({
  mfn: 10,
  pref: 0,
  prefName: "India\u2013Korea CEPA",
  source: IN3(code),
  extra: [{ id: "sws", ofDuty: 10, status: "in force", needsCheck: false, name: n2("Social Welfare Surcharge (10% of the duty paid)", "\uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138 (\uB0B8 \uAE30\uBCF8\uAD00\uC138\uC758 10%)"), source: IN3(code) }],
  note: n2(
    `${code}: ${tariff === 10 ? "basic duty 10%" : `tariff ${tariff}%, applied 10% under Notfn 45/2025-Customs`}. India\u2013Korea CEPA 0% with an institution-issued certificate of origin, so the Social Welfare Surcharge is also 0. IGST 18% on value + duties (input credit for registered buyers). ${en}`.trim(),
    `${code}: ${tariff === 10 ? "\uAE30\uBCF8\uAD00\uC138 10%" : `\uAD00\uC138\uD45C ${tariff}%, \uC2E4\uD6A8\uC138\uC728 \uACE0\uC2DC 45/2025\uB85C 10%`}. \uD55C-\uC778\uB3C4 CEPA 0% (\uAE30\uAD00 \uBC1C\uAE09 \uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C \uD544\uC694)\uB77C \uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138\uB3C4 0. IGST 18%(\uACFC\uC138\uAC00\uACA9+\uAD00\uC138, \uB4F1\uB85D \uC0AC\uC5C5\uC790\uB294 \uACF5\uC81C). ${ko}`.trim()
  )
});
var SAN = n2("No FTA in force with Korea (Korea\u2013GCC FTA signed, not in force). VAT 15% on value + duty. Every shipment needs a SABER certificate.", "\uD55C\uAD6D\uACFC \uBC1C\uD6A8\uB41C FTA \uC5C6\uC74C (\uD55C-GCC FTA\uB294 \uC11C\uBA85\uB9CC). \uBD80\uAC00\uC138 15% (\uACFC\uC138\uAC00\uACA9+\uAD00\uC138). \uBAA8\uB4E0 \uC120\uC801\uC5D0 SABER \uC778\uC99D \uD544\uC694");
var saE2 = (mfn, code) => ({ mfn, pref: null, prefName: null, source: ZATCA2(code), note: SAN });
Object.assign(TARIFF_V3["8207.70"], { IN: inE2("8207 70 10", 10, "", ""), SA: saE2(5, "820770000000") });
Object.assign(TARIFF_V3["7307.93"], { IN: inE2("7307 93 90", 15, "Galvanised fittings: 7307 93 10, same rates.", "\uC544\uC5F0 \uB3C4\uAE08 \uC774\uC74C\uC1E0\uB294 7307 93 10, \uC138\uC728 \uAC19\uC74C"), SA: saE2(15, "730793000000") });
Object.assign(TARIFF_V3["7307.91"], { IN: inE2("7307 91 90", 15, "Galvanised flanges: 7307 91 10, same rates.", "\uC544\uC5F0 \uB3C4\uAE08 \uD50C\uB79C\uC9C0\uB294 7307 91 10, \uC138\uC728 \uAC19\uC74C"), SA: saE2(15, "730791000000") });
Object.assign(TARIFF_V3["6804.21"], { IN: inE2("6804 21 10", 10, "", ""), SA: saE2(5, "680421000000") });
Object.assign(TARIFF_V3["7312.10"], { IN: inE2("7312 10 10 (black), 7312 10 20 (galvanised)", 15, "", ""), SA: saE2(5, "731210900000") });
var VN3 = (code) => ({ title: `Ngh\u1ECB \u0111\u1ECBnh 26/2023/N\u0110-CP Ph\u1EE5 l\u1EE5c II ${code} \xB7 VKFTA 125/2022 \xB7 AKFTA 119/2022 \xB7 VAT 174/2025 Ph\u1EE5 l\u1EE5c I (${D})`, url: "https://vanban.chinhphu.vn/?pageid=27160&docid=208020" });
var VN_VAT10 = { title: "Ngh\u1ECB \u0111\u1ECBnh 174/2025/N\u0110-CP Ph\u1EE5 l\u1EE5c I: 7307.91/7307.93 excluded from the 8% VAT cut", url: "https://vanban.chinhphu.vn/?pageid=27160&docid=214310" };
var VKF2 = "Korea\u2013Vietnam FTA";
var vnE2 = (mfn, code, vat10, en = "", ko = "") => ({
  mfn,
  pref: 0,
  prefName: VKF2,
  source: VN3(code),
  ...vat10 ? { vat: 10, vatSource: VN_VAT10 } : {},
  note: vat10 ? n2(`${code}. VAT 10%: Decree 174/2025 Appendix I names 7307.91/7307.93 among goods excluded from the 8% cut. No Vietnamese trade remedy on this Korean product. ${en}`.trim(), `${code}. \uBD80\uAC00\uC138 10%: \uC2DC\uD589\uB839 174/2025 \uBD80\uC18D\uC11C I\uC774 7307.91\xB77307.93\uC744 8% \uAC10\uBA74 \uC81C\uC678 \uD488\uBAA9\uC73C\uB85C \uC801\uC74C. \uD55C\uAD6D\uC0B0 \uBB34\uC5ED\uAD6C\uC81C \uC870\uCE58 \uC5C6\uC74C. ${ko}`.trim()) : n2(`${code}. VAT 8% until 2026-12-31 (Decree 174/2025), 10% from 2027. No Vietnamese trade remedy on this Korean product. ${en}`.trim(), `${code}. \uBD80\uAC00\uC138 2026-12-31\uAE4C\uC9C0 8% (\uC2DC\uD589\uB839 174/2025), 2027\uB144\uBD80\uD130 10%. \uD55C\uAD6D\uC0B0 \uBB34\uC5ED\uAD6C\uC81C \uC870\uCE58 \uC5C6\uC74C. ${ko}`.trim())
});
var INSW3 = (code) => ({ title: `INSW: Indonesia tariff ${code} (PMK 50/2026, IK-CEPA PMK 227/2022, ${D})`, url: "https://www.insw.go.id/intr" });
var IKC2 = "IK-CEPA";
var idE2 = (mfn, code, en = "", ko = "") => ({ mfn, pref: 0, prefName: IKC2, source: INSW3(code), ...en ? { note: n2(en, ko) } : {} });
var ID_STEEL = n2(
  "Import approval (PI) and surveyor report (LS) are required under the steel import rules (Permendag 16/2025). IK-CEPA 0% (AKFTA 0%, RCEP 2%).",
  "\uCCA0\uAC15 \uC218\uC785 \uADDC\uC815(Permendag 16/2025)\uC5D0 \uB530\uB77C \uC218\uC785 \uC2B9\uC778(PI)\uACFC \uAC80\uC0AC \uBCF4\uACE0\uC11C(LS)\uAC00 \uD544\uC694\uD569\uB2C8\uB2E4. IK-CEPA 0% (\uD55C-\uC544\uC138\uC548 0%, RCEP 2%)"
);
Object.assign(TARIFF_V3["8207.70"], { VN: vnE2(0, "8207.70.00", false), ID: idE2(0, "8207.70.00") });
Object.assign(TARIFF_V3["7307.93"], { VN: vnE2(5, "7307.93.10 (inside diameter under 15 cm) / .90", true), ID: idE2(5, "7307.93.10 / .90", ID_STEEL.en, ID_STEEL.ko) });
Object.assign(TARIFF_V3["7307.91"], { VN: vnE2(5, "7307.91.10 / .90", true), ID: idE2(5, "7307.91.10 / .90", ID_STEEL.en, ID_STEEL.ko) });
Object.assign(TARIFF_V3["6804.21"], { VN: vnE2(0, "6804.21.00", false), ID: idE2(10, "6804.21.00", "IK-CEPA 0% (AKFTA 0%, RCEP 3%).", "IK-CEPA 0% (\uD55C-\uC544\uC138\uC548 0%, RCEP 3%)") });
Object.assign(TARIFF_V3["7312.10"], {
  VN: vnE2(5, "7312.10.99", false, "Non-rotating rope: 7312.10.10.", "\uBE44\uC790\uC804 \uB85C\uD504\uB294 7312.10.10"),
  ID: idE2(12.5, "7312.10.99", "Use the IK-CEPA certificate: 0% only under IK-CEPA (AKFTA 9.6%, RCEP 12.5%). Non-rotating rope 7312.10.10 has MFN 15%.", "IK-CEPA \uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C\uB97C \uC4F0\uC138\uC694: IK-CEPA\uB9CC 0% (\uD55C-\uC544\uC138\uC548 9.6%, RCEP 12.5%). \uBE44\uC790\uC804 \uB85C\uD504 7312.10.10\uC740 \uC77C\uBC18 15%")
});

// frontend_react/src/workspace/data/tariff4.js
var TARIFF_V4 = {
  "8504.21": {
    "US": {
      "mfn": 0,
      "extra": [
        {
          "id": "s232ib",
          "rate": 25,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Section 232 Annex I-B (9903.82.09): +25% of full value, only if steel is \u226515% of weight",
            "ko": "232\uC870 Annex I-B (9903.82.09): \uBB3C\uD488 \uC804\uCCB4 \uAC00\uACA9\uC758 25% \uCD94\uAC00, \uCCA0\uAC15 \uBB34\uAC8C\uAC00 15% \uC774\uC0C1\uC77C \uB54C\uB9CC"
          },
          "source": {
            "title": "Proclamation 11021 (FR 2026-06960), Annex I-A/I-B/III",
            "url": "https://www.govinfo.gov/content/pkg/FR-2026-04-09/pdf/2026-06960.pdf"
          }
        }
      ],
      "note": {
        "en": "8504.21.00 is on Annex I-B, so a steel-tank oil-immersed transformer pays 25% of full value (no 301 on top); the Korean large power transformer AD order A-580-867 covers only \u226560 MVA, so these units are outside it. Pending: USTR proposed a Section 301 excess-capacity duty on Korea on 2026-12-03 (comments to 2027-01-05). Not in force; 232 goods would be exempt.",
        "ko": "8504.21.00(650kVA \uC774\uD558 \uC720\uC785\uC2DD \uBCC0\uC555\uAE30)\uC740 Annex I-B \uB300\uC0C1\uC774\uB77C \uCCA0 \uD0F1\uD06C\xB7\uCCA0\uC2EC \uBCC0\uC555\uAE30\uB294 \uBB3C\uD488 \uAC00\uACA9\uC758 25%\uB97C \uB0C5\uB2C8\uB2E4(301\uC870\uB294 \uC548 \uBD99\uC74C). \uD55C\uAD6D\uC0B0 \uB300\uD615 \uBCC0\uC555\uAE30 \uBC18\uB364\uD551(A-580-867)\uC740 60MVA \uC774\uC0C1\uB9CC \uB300\uC0C1\uC774\uB77C \uD574\uB2F9 \uC5C6\uC74C. \uB300\uAE30 \uC911: 2026-12-03 \uBBF8\uAD6D\uC774 \uD55C\uAD6D\uC0B0\uC5D0 \uACFC\uC789\uC0DD\uC0B0 301\uC870 \uAD00\uC138\uB97C \uC81C\uC548\uD588\uC2B5\uB2C8\uB2E4(\uC758\uACAC 2027-01-05\uAE4C\uC9C0). \uC544\uC9C1 \uC2DC\uD589 \uC804\uC774\uBA70 232 \uB300\uC0C1\uC740 \uC81C\uC678\uC548\uC785\uB2C8\uB2E4."
      },
      "source": {
        "title": "USITC HTS 8504.21.00 (HTSUS 2026 Rev.23)",
        "url": "https://hts.usitc.gov/search?query=8504.21.00"
      },
      "pref": null,
      "prefName": null
    },
    "DE": {
      "mfn": 3.7,
      "pref": 0,
      "prefName": "EU\u2013Korea FTA",
      "note": {
        "en": "Line 8504210000. Korea pays 0% duty under the FTA, but the provisional GOES safeguard adds EUR 1,140 per tonne of core.",
        "ko": "\uC138\uBC88 8504210000. FTA\uB85C \uAD00\uC138 0%\uC9C0\uB9CC, \uC7A0\uC815 \uAE34\uAE09\uC218\uC785\uC81C\uD55C\uC73C\uB85C \uCCA0\uC2EC 1\uD1A4\uB2F9 1,140\uC720\uB85C\uAC00 \uBD99\uC2B5\uB2C8\uB2E4"
      },
      "source": {
        "title": "EU TARIC / Access2Markets 8504210000 origin KR (2026-12-06)",
        "url": "https://ec.europa.eu/taxation_customs/dds2/taric/measures.jsp?Lang=en&SimDate=20261206&Area=KR&Taric=8504210000&LangDescr=en"
      },
      "alerts": [
        {
          "id": "eu-sg-goes",
          "name": {
            "en": "EU provisional safeguard on grain-oriented electrical steel laminations and cores (applies to Korea; only Brazil excluded)",
            "ko": "EU \uBC29\uD5A5\uC131 \uC804\uAE30\uAC15\uD310 \uCCA0\uC2EC \uAE34\uAE09\uC218\uC785\uC81C\uD55C(\uC7A0\uC815) \u2014 \uD55C\uAD6D\uC0B0 \uC801\uC6A9, \uBE0C\uB77C\uC9C8\uB9CC \uC81C\uC678"
          },
          "text": {
            "en": "Transformers of 8504.21/22/23/31-34 pay EUR 1,140 per tonne of the steel core inside, declared in tonnes (TNEO); no quota. Zero only with certificate Y501 (no steel laminations/cores).",
            "ko": "\uBCC0\uC555\uAE30 \uC548 \uCCA0\uC2EC \uBB34\uAC8C 1\uD1A4\uB2F9 1,140\uC720\uB85C\uB97C \uB0C5\uB2C8\uB2E4(\uC2E0\uACE0 \uB2E8\uC704 TNEO, \uCFFC\uD130 \uC5C6\uC74C). \uCCA0\uC2EC\uC774 \uC5C6\uB2E4\uB294 \uC99D\uBA85(Y501)\uC774 \uC788\uC744 \uB54C\uB9CC 0\uC6D0."
          },
          "source": {
            "title": "Commission Implementing Regulation (EU) 2026/2133 of 18 Sept 2026 (TARIC R2621330)",
            "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32026R2133"
          }
        }
      ]
    },
    "GB": {
      "mfn": 0,
      "pref": 0,
      "prefName": "UK\u2013Korea FTA",
      "note": {
        "en": "Line 8504210000. UK duty 0%; the EU GOES safeguard does not apply in the UK.",
        "ko": "\uC138\uBC88 8504210000. \uC601\uAD6D \uAD00\uC138 0%. EU \uCCA0\uC2EC \uAE34\uAE09\uC218\uC785\uC81C\uD55C\uC740 \uC601\uAD6D\uC5D0\uB294 \uC5C6\uC74C"
      },
      "source": {
        "title": "UK Trade Tariff 8504210000 (2026-12-06)",
        "url": "https://www.trade-tariff.service.gov.uk/commodities/8504210000"
      }
    },
    "TR": {
      "mfn": 3.7,
      "pref": 0,
      "prefName": "Korea\u2013T\xFCrkiye FTA",
      "alerts": [
        {
          "id": "tr-igv",
          "name": {
            "en": "No additional duty (\u0130GV) on this line",
            "ko": "\uC774 \uC138\uBC88\uC740 \uCD94\uAC00 \uAD00\uC138(\u0130GV) \uC5C6\uC74C"
          },
          "text": {
            "en": "This GT\u0130P is not listed in \u0130GV Decree Annex 1, so no \u0130GV applies even without Korean origin proof.",
            "ko": "\uC774 GT\u0130P\uC740 \u0130GV \uACB0\uC815 \uBD80\uC18D\uC11C 1\uC5D0 \uC5C6\uC5B4 \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59\uC774 \uC5C6\uC5B4\uB3C4 \u0130GV\uAC00 \uBD99\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4."
          },
          "source": {
            "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
            "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
          }
        }
      ],
      "note": {
        "en": "GT\u0130P 8504.21.00.00.00. One national line; no Turkish trade-remedy measure on Korean transformers.",
        "ko": "GT\u0130P 8504.21.00.00.00. \uC138\uBC88 \uD558\uB098\uBFD0\uC774\uACE0, \uD55C\uAD6D\uC0B0 \uBCC0\uC555\uAE30\uC5D0 \uB300\uD55C \uD280\uB974\uD0A4\uC608 \uBB34\uC5ED\uAD6C\uC81C \uC870\uCE58 \uC5C6\uC74C"
      },
      "source": {
        "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
        "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
      }
    },
    "CA": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Canada\u2013Korea FTA",
      "note": {
        "en": "8504.21.00: MFN free, CKFTA free. Not listed in the steel-derivative surtax order SOR/2025-267.",
        "ko": "8504.21.00: MFN \uBB34\uC138, \uD55C-\uCE90\uB098\uB2E4 FTA \uBB34\uC138. \uCCA0\uAC15 \uD30C\uC0DD\uD488 \uCD94\uAC00\uC138(SOR/2025-267) \uB300\uC0C1 \uC138\uBC88 \uC544\uB2D8."
      },
      "source": {
        "title": "CBSA Customs Tariff T2026-3 (read 2026-12-06), Ch.85",
        "url": "https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/2026/html/03/ch85-eng.html"
      }
    },
    "JP": {
      "mfn": 0,
      "pref": 0,
      "prefName": "RCEP",
      "note": {
        "en": "8504.21.090 (over 200 kVA); the 010/020 lines (\u2264100 kVA, 100-200 kVA) are also free.",
        "ko": "8504.21.090 (200kVA \uC774\uC0C1). 010\xB7020\uB3C4 \uBB34\uC138"
      },
      "source": {
        "title": "Japan Customs: Tariff Schedule as of 2026-12-03, Ch.85",
        "url": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_85.htm"
      }
    },
    "TH": {
      "mfn": 10,
      "pref": 5,
      "prefName": "ASEAN\u2013Korea FTA",
      "note": {
        "en": "8504.21.99 (not step-voltage regulator/instrument transformer; high-side voltage under 66 kV, typical 22-33 kV distribution unit): 10%. Only units of 66 kV and over are free (stat. 8504.219901).",
        "ko": "8504.21.99 (\uACE0\uC555\uCE21 66kV \uBBF8\uB9CC \uC77C\uBC18 \uBC30\uC804\uC6A9): 10%. 66kV \uC774\uC0C1\uB9CC \uBB34\uC138"
      },
      "source": {
        "title": "Thai Customs Integrated Tariff Database 8504.21.99 (2026-12-06; block 000 = MoF notice s.12, AK1 = ASEAN\u2013Korea)",
        "url": "http://itd.customs.go.th/igtf/viewerImportTariff.do"
      }
    },
    "MX": {
      "mfn": 5,
      "note": {
        "en": "8504.21.99 (other than induction coils / \u22645 kg electronics): 5%. Mexico has no FTA with Korea, so the general LIGIE rate applies.",
        "ko": "8504.21.99 (\uC720\uB3C4\uCF54\uC77C\xB75kg \uC774\uD558 \uC804\uC790\uC6A9 \uC544\uB2D8): 5%. \uBA55\uC2DC\uCF54\uB294 \uD55C\uAD6D\uACFC FTA\uAC00 \uC5C6\uC5B4 \uC77C\uBC18 \uC138\uC728\uC774 \uBD99\uC2B5\uB2C8\uB2E4."
      },
      "source": {
        "title": "DOF 2022-06-07: LIGIE (Tarifa); all 17 later LIGIE decrees to DOF 2026-12-04 checked (none changes this fraction)",
        "url": "https://dof.gob.mx/2022/SEECO/SEECO_070622.pdf"
      },
      "pref": null,
      "prefName": null
    },
    "CN": {
      "mfn": 10,
      "pref": 0,
      "prefName": "China\u2013Korea FTA",
      "note": {
        "en": "China line 8504.2100. MFN 10%, China\u2013Korea FTA 0% (RCEP Korea 5.3%). Import VAT 13%.",
        "ko": "\uC911\uAD6D \uC138\uBC88 8504.2100. \uC77C\uBC18 10%, \uD55C-\uC911 FTA 0% (RCEP \uD55C\uAD6D 5.3%). \uC218\uC785 \uBD80\uAC00\uC138 13%"
      },
      "source": {
        "title": "\u4E2D\u56FD \u8D22\u653F\u90E8 \u8FDB\u51FA\u53E3\u7A0E\u5219(2026) \xB7 2026\u5E74\u5173\u7A0E\u8C03\u6574\u65B9\u6848 \u9644\u4EF61\xB76 (\u7A0E\u59D4\u4F1A\u516C\u544A2025\u5E74\u7B2C11\u53F7)",
        "url": "https://gss.mof.gov.cn/gzdt/zhengcefabu/202512/t20251231_3981044.htm"
      }
    },
    "TW": {
      "mfn": 8,
      "note": {
        "en": "CCC 8504.21.20.00-6, Column 1 8% (Korea has no FTA with Taiwan). Typical 22.9 kV class (3\u201333 kV). Under 3 kV 8%; 33\u201369 kV 10%. No Taiwan anti-dumping duty on this Korean product. Trade promotion fee 0.04%, business tax 5%.",
        "ko": "CCC 8504.21.20.00-6, \uC81C1\uB780 8% (\uD55C\uAD6D-\uB300\uB9CC FTA \uC5C6\uC74C). \uBCF4\uD1B5 22.9kV\uAE09(3~33kV). 3kV \uBBF8\uB9CC 8%, 33~69kV 10%. \uB300\uB9CC\uC758 \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uCD94\uC9C4\uBB34\uC5ED\uC11C\uBE44\uC2A4\uBE44 0.04%, \uC601\uC5C5\uC138 5%"
      },
      "source": {
        "title": "\u8CA1\u653F\u90E8\u95DC\u52D9\u7F72 \u6D77\u95DC\u9032\u53E3\u7A05\u5247 112\u5E74\u7248\u5408\u8A02\u672C + \u4FEE\u6B63 112.11.29\xB7113.8.14\xB7114.6.4\xB7115.1.28 (checked 2026-12-06)",
        "url": "https://law-out.mof.gov.tw/LawContent.aspx?id=FL006328"
      },
      "pref": null,
      "prefName": null
    },
    "IN": {
      "mfn": 10,
      "pref": 0,
      "prefName": "India\u2013Korea CEPA",
      "extra": [
        {
          "id": "sws",
          "ofDuty": 10,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Social Welfare Surcharge (10% of the duty paid)",
            "ko": "\uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138 (\uB0B8 \uAE30\uBCF8\uAD00\uC138\uC758 10%)"
          },
          "source": {
            "title": "CBIC Customs Tariff 8504 21 00 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
            "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
          }
        }
      ],
      "note": {
        "en": "8504 21 00: basic duty 10%. India\u2013Korea CEPA 0% with an institution-issued certificate of origin, so the Social Welfare Surcharge is also 0. IGST 18% on value + duties (input credit for registered buyers).",
        "ko": "8504 21 00: \uAE30\uBCF8\uAD00\uC138 10%. \uD55C-\uC778\uB3C4 CEPA 0% (\uAE30\uAD00 \uBC1C\uAE09 \uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C \uD544\uC694)\uB77C \uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138\uB3C4 0. IGST 18%(\uACFC\uC138\uAC00\uACA9+\uAD00\uC138, \uB4F1\uB85D \uC0AC\uC5C5\uC790\uB294 \uACF5\uC81C)."
      },
      "source": {
        "title": "CBIC Customs Tariff 8504 21 00 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
        "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
      },
      "alerts": [
        {
          "id": "in-bis",
          "name": {
            "en": "BIS certification required (Quality Control Order)",
            "ko": "BIS \uC778\uC99D \uC758\uBB34 (\uD488\uC9C8\uAD00\uB9AC\uB839)"
          },
          "text": {
            "en": "BIS mandatory certification (ISI mark) under the Electrical Transformers (Quality Control) Order, 2015 for outdoor oil-immersed distribution transformers up to and including 2500 kVA, 33 kV (IS 1180 Part 1, mineral oil). Still on BIS's compulsory list as of 4 Dec 2026; imports need a BIS licence held by the foreign maker. Covers the typical 50\u2013650 kVA pole/pad unit.",
            "ko": "'\uBCC0\uC555\uAE30 \uD488\uC9C8\uAD00\uB9AC\uB839 2015'\uC5D0 \uB530\uB77C 33kV\xB72500kVA \uC774\uD558 \uC625\uC678 \uC720\uC785\uC2DD \uBC30\uC804 \uBCC0\uC555\uAE30(IS 1180 Part 1)\uB294 BIS \uC778\uC99D(ISI \uB9C8\uD06C) \uC758\uBB34. 2026\uB144 12\uC6D4 4\uC77C \uAE30\uC900 BIS \uC758\uBB34\uC778\uC99D \uBAA9\uB85D\uC5D0 \uADF8\uB300\uB85C \uC788\uC74C. \uC218\uC785\uD558\uB824\uBA74 \uD574\uC678 \uC81C\uC870\uC0AC\uAC00 BIS \uC778\uC99D\uC744 \uBC1B\uC544\uC57C \uD568. \uC77C\uBC18\uC801\uC778 50~650kVA \uC8FC\uC0C1\xB7\uD328\uB4DC\uD615 \uC81C\uD488\uC774 \uD574\uB2F9"
          },
          "source": {
            "title": "BIS \u2013 Products under compulsory certification, Scheme-I list (last updated 4 Dec 2026)",
            "url": "https://www.bis.gov.in/product-certification/products-under-compulsory-certification/scheme-1/?lang=en"
          }
        }
      ]
    },
    "VN": {
      "mfn": 5,
      "pref": 0,
      "prefName": "Korea\u2013Vietnam FTA",
      "note": {
        "en": "Line 8504.21.99 = oil-immersed transformer up to 650 kVA with HV side under 66 kV (typical 22 kV distribution unit). Spec decides the line: HV 66 kV or more and over 10 kVA \u2192 8504.21.93 (MFN 5%, Korea\u2013Vietnam FTA 5%); step-voltage regulators/instrument transformers \u2192 8504.21.11/.19 (5%, FTA 5%). 2026 rates for Korean origin: Korea\u2013Vietnam FTA 0% (ASEAN\u2013Korea FTA 5%, RCEP 10%). VAT 8% until 2026-12-31 (Decree 174/2025), 10% from 2027. No Vietnamese anti-dumping or safeguard measure on this product from Korea (trav.gov.vn case list, 2026-12-06).",
        "ko": "22kV\uAE09 \uBC30\uC804\uC6A9(1\uCC28 66kV \uBBF8\uB9CC)\uC740 8504.21.99. 1\uCC28 66kV \uC774\uC0C1\uC774\uBA74 8504.21.93(\uC77C\uBC18 5%, \uD55C-\uBCA0\uD2B8\uB0A8 FTA\uB3C4 5%). \uC2B9\uC555\xB7\uACC4\uAE30\uC6A9 \uBCC0\uC555\uAE30\uB294 8504.21.11/.19. 2026\uB144 \uD55C\uAD6D\uC0B0: \uD55C-\uBCA0\uD2B8\uB0A8 FTA 0% (\uD55C-\uC544\uC138\uC548 5%, RCEP 10%). \uBD80\uAC00\uC138\uB294 2026-12-31\uAE4C\uC9C0 8%(\uC2DC\uD589\uB839 174/2025), 2027\uB144\uBD80\uD130 10%. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C"
      },
      "source": {
        "title": "Ngh\u1ECB \u0111\u1ECBnh 26/2023/N\u0110-CP Ph\u1EE5 l\u1EE5c II 8504.21.99 (amendments 144/2024, 73/2025, 108/2025, 199/2025 checked: line not amended) \xB7 VKFTA Ngh\u1ECB \u0111\u1ECBnh 125/2022/N\u0110-CP \xB7 AKFTA/RCEP-Korea 2026 via MOIT VNTR (2026-12-06)",
        "url": "https://vntr.moit.gov.vn/search?t=good&id=85042199&v=85042199&country%5B%5D=66"
      }
    },
    "ID": {
      "mfn": 5,
      "pref": 0,
      "prefName": "IK-CEPA",
      "note": {
        "en": "8504.21.99: MFN 5%. IK-CEPA 0%, AKFTA 0%, RCEP 2% (2026). VAT 12% on 11/12 of value = 11% effective. No anti-dumping or safeguard duty. Other liquid-dielectric transformers \u2264650 kVA. The only PI/LS listed is for used electronics into Batam FTZ.",
        "ko": "8504.21.99: \uC77C\uBC18 5%. IK-CEPA 0%, \uD55C-\uC544\uC138\uC548 0%, RCEP 2% (2026\uB144). \uBD80\uAC00\uC138 12% \xD7 11/12 = \uC2E4\uD6A8 11%. \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C. 650kVA \uC774\uD558 \uAE30\uD0C0 \uC720\uC785\uC2DD \uBCC0\uC555\uAE30. \uAC78\uB9B0 \uADDC\uC81C\uB294 \uBC14\uD0D0 \uC790\uC720\uBB34\uC5ED\uC9C0\uB300\uB85C \uB4E4\uC5B4\uAC00\uB294 \uC911\uACE0 \uC804\uC790\uC81C\uD488 PI\xB7LS\uBFD0\uC785\uB2C8\uB2E4."
      },
      "source": {
        "title": "INSW detail-komoditas 8504.21.99 (MFN PMK 50/2026; IK-CEPA PMK 227/2022; AKFTA PMK 45/2022 jo. 152/2023; RCEP-Korea PMK 223/2022 jo. 37/2023; checked 2026-12-06)",
        "url": "https://www.insw.go.id/intr"
      }
    },
    "SA": {
      "mfn": 15,
      "note": {
        "en": "850421000000: duty 15%. No FTA in force with Korea. VAT 15% on value + duty. ZATCA lists a SABER certificate of conformity for this line. No GCC or Saudi anti-dumping measure on this Korean product.",
        "ko": "850421000000: \uAD00\uC138 15%. \uD55C\uAD6D\uACFC \uBC1C\uD6A8\uB41C FTA \uC5C6\uC74C. \uBD80\uAC00\uC138 15% (\uACFC\uC138\uAC00\uACA9+\uAD00\uC138). SABER \uC801\uD569\uC131 \uC778\uC99D\uC11C \uD544\uC694. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC870\uCE58 \uC5C6\uC74C."
      },
      "source": {
        "title": "ZATCA Integrated Customs Tariff 850421000000 (checked 2026-12-06)",
        "url": "https://eservices.zatca.gov.sa/sites/sc/en/tariff/Pages/TariffPages/TariffSearch.aspx"
      },
      "pref": null,
      "prefName": null
    }
  },
  "8504.22": {
    "US": {
      "mfn": 0,
      "extra": [
        {
          "id": "s232ib",
          "rate": 25,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Section 232 Annex I-B (9903.82.09): +25% of full value, only if steel is \u226515% of weight",
            "ko": "232\uC870 Annex I-B (9903.82.09): \uBB3C\uD488 \uC804\uCCB4 \uAC00\uACA9\uC758 25% \uCD94\uAC00, \uCCA0\uAC15 \uBB34\uAC8C\uAC00 15% \uC774\uC0C1\uC77C \uB54C\uB9CC"
          },
          "source": {
            "title": "Proclamation 11021 (FR 2026-06960), Annex I-A/I-B/III",
            "url": "https://www.govinfo.gov/content/pkg/FR-2026-04-09/pdf/2026-06960.pdf"
          }
        }
      ],
      "note": {
        "en": "8504.22.00 (650 kVA\u201310 MVA) is on Annex I-B: 25% of full value, no 301 on top; the Korean large power transformer AD order A-580-867 covers only \u226560 MVA, so a 2.5 MVA unit is outside it. Pending: USTR proposed a Section 301 excess-capacity duty on Korea on 2026-12-03 (comments to 2027-01-05). Not in force; 232 goods would be exempt.",
        "ko": "8504.22.00(650kVA~10MVA)\uC740 Annex I-B \uB300\uC0C1\uC774\uB77C \uBB3C\uD488 \uAC00\uACA9\uC758 25%(301\uC870\uB294 \uC548 \uBD99\uC74C). \uD55C\uAD6D\uC0B0 \uB300\uD615 \uBCC0\uC555\uAE30 \uBC18\uB364\uD551(A-580-867)\uC740 60MVA \uC774\uC0C1\uB9CC\uC774\uB77C 2.5MVA\uAE09\uC740 \uD574\uB2F9 \uC5C6\uC74C. \uB300\uAE30 \uC911: 2026-12-03 \uBBF8\uAD6D\uC774 \uD55C\uAD6D\uC0B0\uC5D0 \uACFC\uC789\uC0DD\uC0B0 301\uC870 \uAD00\uC138\uB97C \uC81C\uC548\uD588\uC2B5\uB2C8\uB2E4(\uC758\uACAC 2027-01-05\uAE4C\uC9C0). \uC544\uC9C1 \uC2DC\uD589 \uC804\uC774\uBA70 232 \uB300\uC0C1\uC740 \uC81C\uC678\uC548\uC785\uB2C8\uB2E4."
      },
      "source": {
        "title": "USITC HTS 8504.22.00 (HTSUS 2026 Rev.23)",
        "url": "https://hts.usitc.gov/search?query=8504.22.00"
      },
      "pref": null,
      "prefName": null
    },
    "DE": {
      "mfn": 3.7,
      "pref": 0,
      "prefName": "EU\u2013Korea FTA",
      "note": {
        "en": "Line 8504 22 90 (1,600-10,000 kVA). FTA 0%, but the GOES safeguard adds EUR 1,140 per tonne of core.",
        "ko": "\uC138\uBC88 8504 22 90(1,600~10,000kVA). FTA 0%\uC9C0\uB9CC \uCCA0\uC2EC 1\uD1A4\uB2F9 1,140\uC720\uB85C \uCD94\uAC00"
      },
      "source": {
        "title": "EU TARIC / Access2Markets 8504229000 origin KR (2026-12-06)",
        "url": "https://ec.europa.eu/taxation_customs/dds2/taric/measures.jsp?Lang=en&SimDate=20261206&Area=KR&Taric=8504229000&LangDescr=en"
      },
      "alerts": [
        {
          "id": "eu-sg-goes",
          "name": {
            "en": "EU provisional safeguard on grain-oriented electrical steel laminations and cores (applies to Korea; only Brazil excluded)",
            "ko": "EU \uBC29\uD5A5\uC131 \uC804\uAE30\uAC15\uD310 \uCCA0\uC2EC \uAE34\uAE09\uC218\uC785\uC81C\uD55C(\uC7A0\uC815) \u2014 \uD55C\uAD6D\uC0B0 \uC801\uC6A9, \uBE0C\uB77C\uC9C8\uB9CC \uC81C\uC678"
          },
          "text": {
            "en": "Transformers of 8504.21/22/23/31-34 pay EUR 1,140 per tonne of the steel core inside, declared in tonnes (TNEO); no quota. Zero only with certificate Y501 (no steel laminations/cores).",
            "ko": "\uBCC0\uC555\uAE30 \uC548 \uCCA0\uC2EC \uBB34\uAC8C 1\uD1A4\uB2F9 1,140\uC720\uB85C\uB97C \uB0C5\uB2C8\uB2E4(\uC2E0\uACE0 \uB2E8\uC704 TNEO, \uCFFC\uD130 \uC5C6\uC74C). \uCCA0\uC2EC\uC774 \uC5C6\uB2E4\uB294 \uC99D\uBA85(Y501)\uC774 \uC788\uC744 \uB54C\uB9CC 0\uC6D0."
          },
          "source": {
            "title": "Commission Implementing Regulation (EU) 2026/2133 of 18 Sept 2026 (TARIC R2621330)",
            "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32026R2133"
          }
        }
      ]
    },
    "GB": {
      "mfn": 0,
      "pref": 0,
      "prefName": "UK\u2013Korea FTA",
      "note": {
        "en": "Line 8504229000. UK duty 0%; the EU GOES safeguard does not apply in the UK.",
        "ko": "\uC138\uBC88 8504229000. \uC601\uAD6D \uAD00\uC138 0%. EU \uCCA0\uC2EC \uAE34\uAE09\uC218\uC785\uC81C\uD55C\uC740 \uC601\uAD6D\uC5D0\uB294 \uC5C6\uC74C"
      },
      "source": {
        "title": "UK Trade Tariff 8504229000 (2026-12-06)",
        "url": "https://www.trade-tariff.service.gov.uk/commodities/8504229000"
      }
    },
    "TR": {
      "mfn": 3.7,
      "pref": 0,
      "prefName": "Korea\u2013T\xFCrkiye FTA",
      "alerts": [
        {
          "id": "tr-igv",
          "name": {
            "en": "No additional duty (\u0130GV) on this line",
            "ko": "\uC774 \uC138\uBC88\uC740 \uCD94\uAC00 \uAD00\uC138(\u0130GV) \uC5C6\uC74C"
          },
          "text": {
            "en": "This GT\u0130P is not listed in \u0130GV Decree Annex 1, so no \u0130GV applies even without Korean origin proof.",
            "ko": "\uC774 GT\u0130P\uC740 \u0130GV \uACB0\uC815 \uBD80\uC18D\uC11C 1\uC5D0 \uC5C6\uC5B4 \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59\uC774 \uC5C6\uC5B4\uB3C4 \u0130GV\uAC00 \uBD99\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4."
          },
          "source": {
            "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
            "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
          }
        }
      ],
      "note": {
        "en": "GT\u0130P 8504.22.90.20.00. 2.5 MVA units up to 35 kV: .90.20.00 (over 2,000 kVA); 650-1,600 kVA is .10.00, same rates.",
        "ko": "GT\u0130P 8504.22.90.20.00. 2.5MVA(35kV \uC774\uD558)\uB294 .90.20.00. 650~1,600kVA\uB294 .10.00\uC774\uBA70 \uC138\uC728 \uAC19\uC74C"
      },
      "source": {
        "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
        "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
      }
    },
    "CA": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Canada\u2013Korea FTA",
      "note": {
        "en": "8504.22.00: MFN free, CKFTA free. Not listed in the steel-derivative surtax order SOR/2025-267.",
        "ko": "8504.22.00: MFN \uBB34\uC138, \uD55C-\uCE90\uB098\uB2E4 FTA \uBB34\uC138. \uCCA0\uAC15 \uD30C\uC0DD\uD488 \uCD94\uAC00\uC138(SOR/2025-267) \uB300\uC0C1 \uC138\uBC88 \uC544\uB2D8."
      },
      "source": {
        "title": "CBSA Customs Tariff T2026-3 (read 2026-12-06), Ch.85",
        "url": "https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/2026/html/03/ch85-eng.html"
      }
    },
    "JP": {
      "mfn": 0,
      "pref": 0,
      "prefName": "RCEP",
      "note": {
        "en": "8504.22.000: free (Korea RCEP column also free).",
        "ko": "8504.22.000: \uBB34\uC138 (RCEP \uD55C\uAD6D\uB3C4 \uBB34\uC138)"
      },
      "source": {
        "title": "Japan Customs: Tariff Schedule as of 2026-12-03, Ch.85",
        "url": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_85.htm"
      }
    },
    "TH": {
      "mfn": 10,
      "pref": 5,
      "prefName": "ASEAN\u2013Korea FTA",
      "note": {
        "en": "8504.22.99 (not autotransformer-regulator, high side under 66 kV): 10%.",
        "ko": "8504.22.99 (\uACE0\uC555\uCE21 66kV \uBBF8\uB9CC): 10%"
      },
      "source": {
        "title": "Thai Customs Integrated Tariff Database 8504.22.99 (2026-12-06; block 000 = MoF notice s.12, AK1 = ASEAN\u2013Korea)",
        "url": "http://itd.customs.go.th/igtf/viewerImportTariff.do"
      }
    },
    "MX": {
      "mfn": 5,
      "note": {
        "en": "8504.22.01: 5%. Mexico has no FTA with Korea, so the general LIGIE rate applies.",
        "ko": "8504.22.01: 5%. \uBA55\uC2DC\uCF54\uB294 \uD55C\uAD6D\uACFC FTA\uAC00 \uC5C6\uC5B4 \uC77C\uBC18 \uC138\uC728\uC774 \uBD99\uC2B5\uB2C8\uB2E4."
      },
      "source": {
        "title": "DOF 2022-06-07: LIGIE (Tarifa); all 17 later LIGIE decrees to DOF 2026-12-04 checked (none changes this fraction)",
        "url": "https://dof.gob.mx/2022/SEECO/SEECO_070622.pdf"
      },
      "pref": null,
      "prefName": null
    },
    "CN": {
      "mfn": 10,
      "pref": 0,
      "prefName": "China\u2013Korea FTA",
      "note": {
        "en": "China line 8504.2200. MFN 10%, China\u2013Korea FTA 0% (RCEP Korea 6.3%). Import VAT 13%.",
        "ko": "\uC911\uAD6D \uC138\uBC88 8504.2200. \uC77C\uBC18 10%, \uD55C-\uC911 FTA 0% (RCEP \uD55C\uAD6D 6.3%). \uC218\uC785 \uBD80\uAC00\uC138 13%"
      },
      "source": {
        "title": "\u4E2D\u56FD \u8D22\u653F\u90E8 \u8FDB\u51FA\u53E3\u7A0E\u5219(2026) \xB7 2026\u5E74\u5173\u7A0E\u8C03\u6574\u65B9\u6848 \u9644\u4EF61\xB76 (\u7A0E\u59D4\u4F1A\u516C\u544A2025\u5E74\u7B2C11\u53F7)",
        "url": "https://gss.mof.gov.cn/gzdt/zhengcefabu/202512/t20251231_3981044.htm"
      }
    },
    "TW": {
      "mfn": 8,
      "note": {
        "en": "CCC 8504.22.20.00-5, Column 1 8% (Korea has no FTA with Taiwan). 3\u201333 kV. Under 3 kV 8%; 33\u201369 kV 10%. No Taiwan anti-dumping duty on this Korean product. Trade promotion fee 0.04%, business tax 5%.",
        "ko": "CCC 8504.22.20.00-5, \uC81C1\uB780 8% (\uD55C\uAD6D-\uB300\uB9CC FTA \uC5C6\uC74C). 3~33kV. 3kV \uBBF8\uB9CC 8%, 33~69kV 10%. \uB300\uB9CC\uC758 \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uCD94\uC9C4\uBB34\uC5ED\uC11C\uBE44\uC2A4\uBE44 0.04%, \uC601\uC5C5\uC138 5%"
      },
      "source": {
        "title": "\u8CA1\u653F\u90E8\u95DC\u52D9\u7F72 \u6D77\u95DC\u9032\u53E3\u7A05\u5247 112\u5E74\u7248\u5408\u8A02\u672C + \u4FEE\u6B63 112.11.29\xB7113.8.14\xB7114.6.4\xB7115.1.28 (checked 2026-12-06)",
        "url": "https://law-out.mof.gov.tw/LawContent.aspx?id=FL006328"
      },
      "pref": null,
      "prefName": null
    },
    "IN": {
      "mfn": 10,
      "pref": 0,
      "prefName": "India\u2013Korea CEPA",
      "extra": [
        {
          "id": "sws",
          "ofDuty": 10,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Social Welfare Surcharge (10% of the duty paid)",
            "ko": "\uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138 (\uB0B8 \uAE30\uBCF8\uAD00\uC138\uC758 10%)"
          },
          "source": {
            "title": "CBIC Customs Tariff 8504 22 00 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
            "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
          }
        }
      ],
      "note": {
        "en": "8504 22 00: basic duty 10%. India\u2013Korea CEPA 0% with an institution-issued certificate of origin, so the Social Welfare Surcharge is also 0. IGST 18% on value + duties (input credit for registered buyers).",
        "ko": "8504 22 00: \uAE30\uBCF8\uAD00\uC138 10%. \uD55C-\uC778\uB3C4 CEPA 0% (\uAE30\uAD00 \uBC1C\uAE09 \uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C \uD544\uC694)\uB77C \uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138\uB3C4 0. IGST 18%(\uACFC\uC138\uAC00\uACA9+\uAD00\uC138, \uB4F1\uB85D \uC0AC\uC5C5\uC790\uB294 \uACF5\uC81C)."
      },
      "source": {
        "title": "CBIC Customs Tariff 8504 22 00 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
        "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
      },
      "alerts": [
        {
          "id": "in-bis",
          "name": {
            "en": "BIS certification required (Quality Control Order)",
            "ko": "BIS \uC778\uC99D \uC758\uBB34 (\uD488\uC9C8\uAD00\uB9AC\uB839)"
          },
          "text": {
            "en": "BIS mandatory certification (ISI mark) under the Electrical Transformers (Quality Control) Order, 2015 for outdoor oil-immersed distribution transformers up to and including 2500 kVA, 33 kV (IS 1180 Part 1, mineral oil). Still on BIS's compulsory list as of 4 Dec 2026; imports need a BIS licence held by the foreign maker. Only units up to 2500 kVA and 33 kV are covered; bigger units (above 2500 kVA, up to 10 MVA) are outside this order.",
            "ko": "'\uBCC0\uC555\uAE30 \uD488\uC9C8\uAD00\uB9AC\uB839 2015'\uC5D0 \uB530\uB77C 33kV\xB72500kVA \uC774\uD558 \uC625\uC678 \uC720\uC785\uC2DD \uBC30\uC804 \uBCC0\uC555\uAE30(IS 1180 Part 1)\uB294 BIS \uC778\uC99D(ISI \uB9C8\uD06C) \uC758\uBB34. 2026\uB144 12\uC6D4 4\uC77C \uAE30\uC900 BIS \uC758\uBB34\uC778\uC99D \uBAA9\uB85D\uC5D0 \uADF8\uB300\uB85C \uC788\uC74C. \uC218\uC785\uD558\uB824\uBA74 \uD574\uC678 \uC81C\uC870\uC0AC\uAC00 BIS \uC778\uC99D\uC744 \uBC1B\uC544\uC57C \uD568. 2500kVA\xB733kV \uC774\uD558\uB9CC \uD574\uB2F9. 2500kVA \uB118\uB294 \uC81C\uD488(10MVA\uAE4C\uC9C0)\uC740 \uB300\uC0C1 \uC544\uB2D8"
          },
          "source": {
            "title": "BIS \u2013 Products under compulsory certification, Scheme-I list (last updated 4 Dec 2026)",
            "url": "https://www.bis.gov.in/product-certification/products-under-compulsory-certification/scheme-1/?lang=en"
          }
        }
      ]
    },
    "VN": {
      "mfn": 15,
      "pref": 5,
      "prefName": "Korea\u2013Vietnam FTA",
      "note": {
        "en": "Line 8504.22.99 = 650 kVA\u201310 MVA oil transformer, HV under 66 kV. Spec decides the line: HV 66\u2013110 kV \u2192 8504.22.93 (MFN 25%, FTA 5%); HV 110 kV or more \u2192 8504.22.92 (MFN 5%, FTA 0%); step-voltage regulators \u2192 8504.22.11/.19 (MFN 25%, FTA 5%). 2026 rates for Korean origin: Korea\u2013Vietnam FTA 5% (ASEAN\u2013Korea FTA 5%, RCEP 7.5%). VAT 8% until 2026-12-31 (Decree 174/2025), 10% from 2027. No Vietnamese anti-dumping or safeguard measure on this product from Korea (trav.gov.vn case list, 2026-12-06).",
        "ko": "1\uCC28 66kV \uBBF8\uB9CC\uC740 8504.22.99. 66~110kV\uBA74 8504.22.93(\uC77C\uBC18 25%, FTA 5%), 110kV \uC774\uC0C1\uC774\uBA74 8504.22.92(\uC77C\uBC18 5%, FTA 0%). \uC804\uC555 \uC870\uC815\uC6A9\uC740 8504.22.11/.19(\uC77C\uBC18 25%). 2026\uB144 \uD55C\uAD6D\uC0B0: \uD55C-\uBCA0\uD2B8\uB0A8 FTA 5% (\uD55C-\uC544\uC138\uC548 5%, RCEP 7.5%). \uBD80\uAC00\uC138\uB294 2026-12-31\uAE4C\uC9C0 8%(\uC2DC\uD589\uB839 174/2025), 2027\uB144\uBD80\uD130 10%. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C"
      },
      "source": {
        "title": "Ngh\u1ECB \u0111\u1ECBnh 26/2023/N\u0110-CP Ph\u1EE5 l\u1EE5c II 8504.22.99 (amendments 144/2024, 73/2025, 108/2025, 199/2025 checked: line not amended) \xB7 VKFTA Ngh\u1ECB \u0111\u1ECBnh 125/2022/N\u0110-CP \xB7 AKFTA/RCEP-Korea 2026 via MOIT VNTR (2026-12-06)",
        "url": "https://vntr.moit.gov.vn/search?t=good&id=85042299&v=85042299&country%5B%5D=66"
      }
    },
    "ID": {
      "mfn": 5,
      "pref": 0,
      "prefName": "IK-CEPA",
      "note": {
        "en": "8504.22.99: MFN 5%. IK-CEPA 0%, AKFTA 0%, RCEP 2% (2026). VAT 12% on 11/12 of value = 11% effective. No anti-dumping or safeguard duty. High-side voltage under 66 kV (66 kV+ is 8504.22.93, 110 kV+ is .92). The only PI/LS listed is for used electronics into Batam FTZ.",
        "ko": "8504.22.99: \uC77C\uBC18 5%. IK-CEPA 0%, \uD55C-\uC544\uC138\uC548 0%, RCEP 2% (2026\uB144). \uBD80\uAC00\uC138 12% \xD7 11/12 = \uC2E4\uD6A8 11%. \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C. \uACE0\uC555\uCE21 66kV \uBBF8\uB9CC \uAE30\uC900 (66kV \uC774\uC0C1 8504.22.93, 110kV \uC774\uC0C1 .92). \uAC78\uB9B0 \uADDC\uC81C\uB294 \uBC14\uD0D0 \uC790\uC720\uBB34\uC5ED\uC9C0\uB300 \uC911\uACE0 \uC804\uC790\uC81C\uD488 PI\xB7LS\uBFD0"
      },
      "source": {
        "title": "INSW detail-komoditas 8504.22.99 (MFN PMK 50/2026; IK-CEPA PMK 227/2022; AKFTA PMK 45/2022 jo. 152/2023; RCEP-Korea PMK 223/2022 jo. 37/2023; checked 2026-12-06)",
        "url": "https://www.insw.go.id/intr"
      }
    },
    "SA": {
      "mfn": 15,
      "note": {
        "en": "850422000000: duty 15%. No FTA in force with Korea. VAT 15% on value + duty. ZATCA lists a SABER certificate of conformity for this line. No GCC or Saudi anti-dumping measure on this Korean product.",
        "ko": "850422000000: \uAD00\uC138 15%. \uD55C\uAD6D\uACFC \uBC1C\uD6A8\uB41C FTA \uC5C6\uC74C. \uBD80\uAC00\uC138 15% (\uACFC\uC138\uAC00\uACA9+\uAD00\uC138). SABER \uC801\uD569\uC131 \uC778\uC99D\uC11C \uD544\uC694. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC870\uCE58 \uC5C6\uC74C."
      },
      "source": {
        "title": "ZATCA Integrated Customs Tariff 850422000000 (checked 2026-12-06)",
        "url": "https://eservices.zatca.gov.sa/sites/sc/en/tariff/Pages/TariffPages/TariffSearch.aspx"
      },
      "pref": null,
      "prefName": null
    }
  },
  "8504.34": {
    "US": {
      "mfn": 1.6,
      "pref": 0,
      "prefName": "KORUS",
      "extra": [
        {
          "id": "s232iii",
          "allIn": 15,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Section 232 Annex III (9903.82.10): all-in 15% until 2027-12-31, only if aluminum is \u226515% of weight",
            "ko": "232\uC870 Annex III (9903.82.10): 2027-12-31\uAE4C\uC9C0 \uD569\uACC4 15%, \uC54C\uB8E8\uBBF8\uB284 \uBB34\uAC8C\uAC00 15% \uC774\uC0C1\uC77C \uB54C\uB9CC"
          },
          "source": {
            "title": "Proclamation 11021 (FR 2026-06960), Annex I-A/I-B/III",
            "url": "https://www.govinfo.gov/content/pkg/FR-2026-04-09/pdf/2026-06960.pdf"
          }
        },
        {
          "id": "s301fl",
          "allIn": 12.5,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Section 301 forced labor (Korea, all-in 12.5%) \u2013 if aluminum is under 15% of weight (e.g. copper windings)",
            "ko": "301\uC870 \uAC15\uC81C\uB178\uB3D9 \uAD00\uC138 (\uD55C\uAD6D\uC0B0 \uD569\uACC4 12.5%) \u2013 \uC54C\uB8E8\uBBF8\uB284\uC774 \uBB34\uAC8C 15% \uBBF8\uB9CC\uC774\uBA74(\uAD6C\uB9AC \uAD8C\uC120 \uB4F1)"
          },
          "source": {
            "title": "FR 2026-15181: Section 301 forced labor, Korea all-in 12.5% from 2026-07-24 (HTSUS 9903.05.71, note 52)",
            "url": "https://www.federalregister.gov/documents/2026/07/28/2026-15181/notice-of-actions-in-section-301-investigations-of-acts-policies-and-practices-of-various-economies"
          },
          "applies": false
        }
      ],
      "note": {
        "en": "8504.34.00 is listed on Annex III only as an aluminum derivative: an aluminum-wound unit (aluminum \u226515% of weight) pays 15% all-in, a copper-wound unit is not a 232 good and pays 12.5% all-in under the forced-labor 301 duty. No Korean AD/CVD order (the LPT order covers liquid-dielectric units only). Pending: USTR proposed a Section 301 excess-capacity duty on Korea on 2026-12-03 (comments to 2027-01-05). Not in force; 232 goods would be exempt.",
        "ko": "8504.34.00\uC740 \uC54C\uB8E8\uBBF8\uB284 \uD30C\uC0DD\uD488\uC73C\uB85C\uB9CC Annex III\uC5D0 \uC62C\uB77C \uC788\uC5B4, \uC54C\uB8E8\uBBF8\uB284 \uAD8C\uC120(\uBB34\uAC8C 15% \uC774\uC0C1)\uC774\uBA74 \uD569\uACC4 15%, \uAD6C\uB9AC \uAD8C\uC120\uC774\uBA74 232\uC870 \uB300\uC0C1\uC774 \uC544\uB2C8\uB77C 301\uC870\uB85C \uD569\uACC4 12.5%\uC785\uB2C8\uB2E4. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uB300\uAE30 \uC911: 2026-12-03 \uBBF8\uAD6D\uC774 \uD55C\uAD6D\uC0B0\uC5D0 \uACFC\uC789\uC0DD\uC0B0 301\uC870 \uAD00\uC138\uB97C \uC81C\uC548\uD588\uC2B5\uB2C8\uB2E4(\uC758\uACAC 2027-01-05\uAE4C\uC9C0). \uC544\uC9C1 \uC2DC\uD589 \uC804\uC774\uBA70 232 \uB300\uC0C1\uC740 \uC81C\uC678\uC548\uC785\uB2C8\uB2E4."
      },
      "source": {
        "title": "USITC HTS 8504.34.00 (HTSUS 2026 Rev.23)",
        "url": "https://hts.usitc.gov/search?query=8504.34.00"
      }
    },
    "DE": {
      "mfn": 3.7,
      "pref": 0,
      "prefName": "EU\u2013Korea FTA",
      "note": {
        "en": "Line 8504340000. Cast-resin transformers with GOES cores also pay EUR 1,140 per tonne of core under the safeguard.",
        "ko": "\uC138\uBC88 8504340000. \uBAB0\uB4DC \uBCC0\uC555\uAE30\uB3C4 \uBC29\uD5A5\uC131 \uC804\uAE30\uAC15\uD310 \uCCA0\uC2EC\uC774\uBA74 1\uD1A4\uB2F9 1,140\uC720\uB85C\uB97C \uB0C5\uB2C8\uB2E4"
      },
      "source": {
        "title": "EU TARIC / Access2Markets 8504340000 origin KR (2026-12-06)",
        "url": "https://ec.europa.eu/taxation_customs/dds2/taric/measures.jsp?Lang=en&SimDate=20261206&Area=KR&Taric=8504340000&LangDescr=en"
      },
      "alerts": [
        {
          "id": "eu-sg-goes",
          "name": {
            "en": "EU provisional safeguard on grain-oriented electrical steel laminations and cores (applies to Korea; only Brazil excluded)",
            "ko": "EU \uBC29\uD5A5\uC131 \uC804\uAE30\uAC15\uD310 \uCCA0\uC2EC \uAE34\uAE09\uC218\uC785\uC81C\uD55C(\uC7A0\uC815) \u2014 \uD55C\uAD6D\uC0B0 \uC801\uC6A9, \uBE0C\uB77C\uC9C8\uB9CC \uC81C\uC678"
          },
          "text": {
            "en": "Transformers of 8504.21/22/23/31-34 pay EUR 1,140 per tonne of the steel core inside, declared in tonnes (TNEO); no quota. Zero only with certificate Y501 (no steel laminations/cores).",
            "ko": "\uBCC0\uC555\uAE30 \uC548 \uCCA0\uC2EC \uBB34\uAC8C 1\uD1A4\uB2F9 1,140\uC720\uB85C\uB97C \uB0C5\uB2C8\uB2E4(\uC2E0\uACE0 \uB2E8\uC704 TNEO, \uCFFC\uD130 \uC5C6\uC74C). \uCCA0\uC2EC\uC774 \uC5C6\uB2E4\uB294 \uC99D\uBA85(Y501)\uC774 \uC788\uC744 \uB54C\uB9CC 0\uC6D0."
          },
          "source": {
            "title": "Commission Implementing Regulation (EU) 2026/2133 of 18 Sept 2026 (TARIC R2621330)",
            "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32026R2133"
          }
        }
      ]
    },
    "GB": {
      "mfn": 0,
      "pref": 0,
      "prefName": "UK\u2013Korea FTA",
      "note": {
        "en": "Line 8504340000. UK duty 0%; the EU GOES safeguard does not apply in the UK.",
        "ko": "\uC138\uBC88 8504340000. \uC601\uAD6D \uAD00\uC138 0%. EU \uCCA0\uC2EC \uAE34\uAE09\uC218\uC785\uC81C\uD55C\uC740 \uC601\uAD6D\uC5D0\uB294 \uC5C6\uC74C"
      },
      "source": {
        "title": "UK Trade Tariff 8504340000 (2026-12-06)",
        "url": "https://www.trade-tariff.service.gov.uk/commodities/8504340000"
      }
    },
    "TR": {
      "mfn": 3.7,
      "pref": 0,
      "prefName": "Korea\u2013T\xFCrkiye FTA",
      "alerts": [
        {
          "id": "tr-igv",
          "name": {
            "en": "No additional duty (\u0130GV) on this line",
            "ko": "\uC774 \uC138\uBC88\uC740 \uCD94\uAC00 \uAD00\uC138(\u0130GV) \uC5C6\uC74C"
          },
          "text": {
            "en": "This GT\u0130P is not listed in \u0130GV Decree Annex 1, so no \u0130GV applies even without Korean origin proof.",
            "ko": "\uC774 GT\u0130P\uC740 \u0130GV \uACB0\uC815 \uBD80\uC18D\uC11C 1\uC5D0 \uC5C6\uC5B4 \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59\uC774 \uC5C6\uC5B4\uB3C4 \u0130GV\uAC00 \uBD99\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4."
          },
          "source": {
            "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
            "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
          }
        }
      ],
      "note": {
        "en": "GT\u0130P 8504.34.00.00.00. One national line for transformers over 500 kVA.",
        "ko": "GT\u0130P 8504.34.00.00.00. 500kVA \uCD08\uACFC \uBCC0\uC555\uAE30\uB294 \uC138\uBC88 \uD558\uB098"
      },
      "source": {
        "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
        "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
      }
    },
    "CA": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Canada\u2013Korea FTA",
      "note": {
        "en": "8504.34.00: MFN free, CKFTA free. Not listed in the steel-derivative surtax order SOR/2025-267.",
        "ko": "8504.34.00: MFN \uBB34\uC138, \uD55C-\uCE90\uB098\uB2E4 FTA \uBB34\uC138. \uCCA0\uAC15 \uD30C\uC0DD\uD488 \uCD94\uAC00\uC138(SOR/2025-267) \uB300\uC0C1 \uC138\uBC88 \uC544\uB2D8."
      },
      "source": {
        "title": "CBSA Customs Tariff T2026-3 (read 2026-12-06), Ch.85",
        "url": "https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/2026/html/03/ch85-eng.html"
      }
    },
    "JP": {
      "mfn": 0,
      "pref": 0,
      "prefName": "RCEP",
      "note": {
        "en": "8504.34.000: free (Korea RCEP column also free).",
        "ko": "8504.34.000: \uBB34\uC138 (RCEP \uD55C\uAD6D\uB3C4 \uBB34\uC138)"
      },
      "source": {
        "title": "Japan Customs: Tariff Schedule as of 2026-12-03, Ch.85",
        "url": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_85.htm"
      }
    },
    "TH": {
      "mfn": 10,
      "pref": 5,
      "prefName": "ASEAN\u2013Korea FTA",
      "note": {
        "en": "8504.34.19: up to 15,000 kVA, not (over 10,000 kVA and 66 kV+), not matching/explosion-proof: 10%.",
        "ko": "8504.34.19 (15,000kVA \uC774\uD558\xB766kV \uBBF8\uB9CC\xB7\uC77C\uBC18\uD615): 10%"
      },
      "source": {
        "title": "Thai Customs Integrated Tariff Database 8504.34.19 (2026-12-06; block 000 = MoF notice s.12, AK1 = ASEAN\u2013Korea)",
        "url": "http://itd.customs.go.th/igtf/viewerImportTariff.do"
      }
    },
    "MX": {
      "mfn": 5,
      "note": {
        "en": "8504.34.01: 5%. Mexico has no FTA with Korea, so the general LIGIE rate applies.",
        "ko": "8504.34.01: 5%. \uBA55\uC2DC\uCF54\uB294 \uD55C\uAD6D\uACFC FTA\uAC00 \uC5C6\uC5B4 \uC77C\uBC18 \uC138\uC728\uC774 \uBD99\uC2B5\uB2C8\uB2E4."
      },
      "source": {
        "title": "DOF 2022-06-07: LIGIE (Tarifa); all 17 later LIGIE decrees to DOF 2026-12-04 checked (none changes this fraction)",
        "url": "https://dof.gob.mx/2022/SEECO/SEECO_070622.pdf"
      },
      "pref": null,
      "prefName": null
    },
    "CN": {
      "mfn": 10,
      "pref": 2.8,
      "prefName": "China\u2013Korea FTA",
      "note": {
        "en": "China line 8504.3490. MFN 10%, China\u2013Korea FTA 2.8% (RCEP Korea 9.3%). Instrument transformers over 500 kVA are 8504.3410, same rates. Import VAT 13%.",
        "ko": "\uC911\uAD6D \uC138\uBC88 8504.3490. \uC77C\uBC18 10%, \uD55C-\uC911 FTA 2.8% (RCEP \uD55C\uAD6D 9.3%). 500kVA \uCD08\uACFC \uACC4\uAE30\uC6A9 \uBCC0\uC131\uAE30\uB294 8504.3410, \uC138\uC728 \uAC19\uC74C. \uC218\uC785 \uBD80\uAC00\uC138 13%"
      },
      "source": {
        "title": "\u4E2D\u56FD \u8D22\u653F\u90E8 \u8FDB\u51FA\u53E3\u7A0E\u5219(2026) \xB7 2026\u5E74\u5173\u7A0E\u8C03\u6574\u65B9\u6848 \u9644\u4EF61\xB76 (\u7A0E\u59D4\u4F1A\u516C\u544A2025\u5E74\u7B2C11\u53F7)",
        "url": "https://gss.mof.gov.cn/gzdt/zhengcefabu/202512/t20251231_3981044.htm"
      }
    },
    "TW": {
      "mfn": 9,
      "note": {
        "en": "CCC 8504.34.20.00-1, Column 1 9% (Korea has no FTA with Taiwan). 3\u201333 kV. Under 3 kV 9%; 33 kV and up 10%. No Taiwan anti-dumping duty on this Korean product. Trade promotion fee 0.04%, business tax 5%.",
        "ko": "CCC 8504.34.20.00-1, \uC81C1\uB780 9% (\uD55C\uAD6D-\uB300\uB9CC FTA \uC5C6\uC74C). 3~33kV. 3kV \uBBF8\uB9CC 9%, 33kV \uC774\uC0C1 10%. \uB300\uB9CC\uC758 \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uCD94\uC9C4\uBB34\uC5ED\uC11C\uBE44\uC2A4\uBE44 0.04%, \uC601\uC5C5\uC138 5%"
      },
      "source": {
        "title": "\u8CA1\u653F\u90E8\u95DC\u52D9\u7F72 \u6D77\u95DC\u9032\u53E3\u7A05\u5247 112\u5E74\u7248\u5408\u8A02\u672C + \u4FEE\u6B63 112.11.29\xB7113.8.14\xB7114.6.4\xB7115.1.28 (checked 2026-12-06)",
        "url": "https://law-out.mof.gov.tw/LawContent.aspx?id=FL006328"
      },
      "pref": null,
      "prefName": null
    },
    "IN": {
      "mfn": 10,
      "pref": 0,
      "prefName": "India\u2013Korea CEPA",
      "extra": [
        {
          "id": "sws",
          "ofDuty": 10,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Social Welfare Surcharge (10% of the duty paid)",
            "ko": "\uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138 (\uB0B8 \uAE30\uBCF8\uAD00\uC138\uC758 10%)"
          },
          "source": {
            "title": "CBIC Customs Tariff 8504 34 00 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
            "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
          }
        }
      ],
      "note": {
        "en": "8504 34 00: basic duty 10%. India\u2013Korea CEPA 0% with an institution-issued certificate of origin, so the Social Welfare Surcharge is also 0. IGST 18% on value + duties (input credit for registered buyers).",
        "ko": "8504 34 00: \uAE30\uBCF8\uAD00\uC138 10%. \uD55C-\uC778\uB3C4 CEPA 0% (\uAE30\uAD00 \uBC1C\uAE09 \uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C \uD544\uC694)\uB77C \uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138\uB3C4 0. IGST 18%(\uACFC\uC138\uAC00\uACA9+\uAD00\uC138, \uB4F1\uB85D \uC0AC\uC5C5\uC790\uB294 \uACF5\uC81C)."
      },
      "source": {
        "title": "CBIC Customs Tariff 8504 34 00 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
        "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
      }
    },
    "VN": {
      "mfn": 10,
      "pref": 5,
      "prefName": "Korea\u2013Vietnam FTA",
      "note": {
        "en": "Line 8504.34.19 = dry transformer over 500 kVA up to 15 MVA (not 10\u201315 MVA with HV 66 kV+). Explosion-proof dry type \u2192 8504.34.15 (MFN 3%); matching transformers \u2192 8504.34.14 (10%); over 15 MVA \u2192 8504.34.2x. 2026 rates for Korean origin: Korea\u2013Vietnam FTA 5% (ASEAN\u2013Korea FTA 5%, RCEP 5%). VAT 8% until 2026-12-31 (Decree 174/2025), 10% from 2027. No Vietnamese anti-dumping or safeguard measure on this product from Korea (trav.gov.vn case list, 2026-12-06).",
        "ko": "500kVA \uCD08\uACFC~15MVA \uBAB0\uB4DC \uBCC0\uC555\uAE30\uB294 8504.34.19. \uBC29\uD3ED\uD615\uC740 8504.34.15(\uC77C\uBC18 3%), 15MVA \uCD08\uACFC\uB294 8504.34.2x. 2026\uB144 \uD55C\uAD6D\uC0B0: \uD55C-\uBCA0\uD2B8\uB0A8 FTA 5% (\uD55C-\uC544\uC138\uC548 5%, RCEP 5%). \uBD80\uAC00\uC138\uB294 2026-12-31\uAE4C\uC9C0 8%(\uC2DC\uD589\uB839 174/2025), 2027\uB144\uBD80\uD130 10%. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C"
      },
      "source": {
        "title": "Ngh\u1ECB \u0111\u1ECBnh 26/2023/N\u0110-CP Ph\u1EE5 l\u1EE5c II 8504.34.19 (amendments 144/2024, 73/2025, 108/2025, 199/2025 checked: line not amended) \xB7 VKFTA Ngh\u1ECB \u0111\u1ECBnh 125/2022/N\u0110-CP \xB7 AKFTA/RCEP-Korea 2026 via MOIT VNTR (2026-12-06)",
        "url": "https://vntr.moit.gov.vn/search?t=good&id=85043419&v=85043419&country%5B%5D=66"
      }
    },
    "ID": {
      "mfn": 10,
      "pref": 0,
      "prefName": "IK-CEPA",
      "note": {
        "en": "8504.34.19: MFN 10%. IK-CEPA 0%, AKFTA 0%, RCEP 0% (2026). VAT 12% on 11/12 of value = 11% effective. No anti-dumping or safeguard duty. No border import restriction listed. Up to 15 MVA, not the \u226510 MVA/66 kV group; explosion-proof dry type is 8504.34.15.",
        "ko": "8504.34.19: \uC77C\uBC18 10%. IK-CEPA 0%, \uD55C-\uC544\uC138\uC548 0%, RCEP 0% (2026\uB144). \uBD80\uAC00\uC138 12% \xD7 11/12 = \uC2E4\uD6A8 11%. \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C. \uD1B5\uAD00 \uADDC\uC81C \uC5C6\uC74C. 15MVA \uC774\uD558 \uC77C\uBC18 \uAC74\uC2DD. \uBC29\uD3ED\uD615 \uAC74\uC2DD\uC740 8504.34.15"
      },
      "source": {
        "title": "INSW detail-komoditas 8504.34.19 (MFN PMK 50/2026; IK-CEPA PMK 227/2022; AKFTA PMK 45/2022 jo. 152/2023; RCEP-Korea PMK 223/2022 jo. 37/2023; checked 2026-12-06)",
        "url": "https://www.insw.go.id/intr"
      }
    },
    "SA": {
      "mfn": 15,
      "note": {
        "en": "850434000000: duty 15%. No FTA in force with Korea. VAT 15% on value + duty. ZATCA lists a SABER certificate of conformity for this line. No GCC or Saudi anti-dumping measure on this Korean product.",
        "ko": "850434000000: \uAD00\uC138 15%. \uD55C\uAD6D\uACFC \uBC1C\uD6A8\uB41C FTA \uC5C6\uC74C. \uBD80\uAC00\uC138 15% (\uACFC\uC138\uAC00\uACA9+\uAD00\uC138). SABER \uC801\uD569\uC131 \uC778\uC99D\uC11C \uD544\uC694. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC870\uCE58 \uC5C6\uC74C."
      },
      "source": {
        "title": "ZATCA Integrated Customs Tariff 850434000000 (checked 2026-12-06)",
        "url": "https://eservices.zatca.gov.sa/sites/sc/en/tariff/Pages/TariffPages/TariffSearch.aspx"
      },
      "pref": null,
      "prefName": null
    }
  },
  "8535.21": {
    "US": {
      "mfn": 2.7,
      "pref": 0,
      "prefName": "KORUS",
      "extra": [
        {
          "id": "s301fl",
          "allIn": 12.5,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Section 301 forced labor (Korea, all-in 12.5%)",
            "ko": "301\uC870 \uAC15\uC81C\uB178\uB3D9 \uAD00\uC138 (\uD55C\uAD6D\uC0B0 \uD569\uACC4 12.5%)"
          },
          "source": {
            "title": "FR 2026-15181: Section 301 forced labor, Korea all-in 12.5% from 2026-07-24 (HTSUS 9903.05.71, note 52)",
            "url": "https://www.federalregister.gov/documents/2026/07/28/2026-15181/notice-of-actions-in-section-301-investigations-of-acts-policies-and-practices-of-various-economies"
          }
        }
      ],
      "note": {
        "en": "8535.21.00 (<72.5 kV). Not on any Section 232 list, so the forced-labor 301 duty makes Korean goods 12.5% all-in even with KORUS. No US AD/CVD order on this product from Korea (ITA review-opportunity notices Dec 2025\u2013Nov 2026 checked). Pending: USTR proposed a Section 301 excess-capacity duty on Korea on 2026-12-03 (comments to 2027-01-05). Not in force; 232 goods would be exempt.",
        "ko": "8535.21.00(72.5kV \uBBF8\uB9CC). 232\uC870 \uBAA9\uB85D\uC5D0 \uC5C6\uC5B4 \uAC15\uC81C\uB178\uB3D9 301\uC870\uB85C KORUS\uB97C \uBC1B\uC544\uB3C4 \uD55C\uAD6D\uC0B0 \uD569\uACC4 12.5%\uC785\uB2C8\uB2E4. \uD55C\uAD6D\uC0B0 \uC774 \uD488\uBAA9\uC5D0 \uBBF8\uAD6D \uBC18\uB364\uD551\xB7\uC0C1\uACC4\uAD00\uC138 \uBA85\uB839 \uC5C6\uC74C (2025-12~2026-11 ITA \uACF5\uACE0 \uB300\uC870) \uB300\uAE30 \uC911: 2026-12-03 \uBBF8\uAD6D\uC774 \uD55C\uAD6D\uC0B0\uC5D0 \uACFC\uC789\uC0DD\uC0B0 301\uC870 \uAD00\uC138\uB97C \uC81C\uC548\uD588\uC2B5\uB2C8\uB2E4(\uC758\uACAC 2027-01-05\uAE4C\uC9C0). \uC544\uC9C1 \uC2DC\uD589 \uC804\uC774\uBA70 232 \uB300\uC0C1\uC740 \uC81C\uC678\uC548\uC785\uB2C8\uB2E4."
      },
      "source": {
        "title": "USITC HTS 8535.21.00 (HTSUS 2026 Rev.23)",
        "url": "https://hts.usitc.gov/search?query=8535.21.00"
      }
    },
    "DE": {
      "mfn": 2.7,
      "pref": 0,
      "prefName": "EU\u2013Korea FTA",
      "note": {
        "en": "Line 8535 21 00 90 (not for aircraft). FTA 0%.",
        "ko": "\uC138\uBC88 8535 21 00 90(\uD56D\uACF5\uAE30\uC6A9 \uC544\uB2D8). FTA 0%"
      },
      "source": {
        "title": "EU TARIC / Access2Markets 8535210090 origin KR (2026-12-06)",
        "url": "https://ec.europa.eu/taxation_customs/dds2/taric/measures.jsp?Lang=en&SimDate=20261206&Area=KR&Taric=8535210090&LangDescr=en"
      }
    },
    "GB": {
      "mfn": 2,
      "pref": 0,
      "prefName": "UK\u2013Korea FTA",
      "note": {
        "en": "Line 8535210090. UK\u2013Korea FTA 0% instead of 2%. No UK trade remedy on this line.",
        "ko": "\uC138\uBC88 8535210090. \uC601\uAD6D-\uD55C\uAD6D FTA\uB85C 2% \uB300\uC2E0 0%. \uC774 \uC138\uBC88\uC5D0 \uC601\uAD6D \uBB34\uC5ED\uAD6C\uC81C \uC870\uCE58 \uC5C6\uC74C"
      },
      "source": {
        "title": "UK Trade Tariff 8535210090 (2026-12-06)",
        "url": "https://www.trade-tariff.service.gov.uk/commodities/8535210090"
      }
    },
    "TR": {
      "mfn": 2.7,
      "pref": 0,
      "prefName": "Korea\u2013T\xFCrkiye FTA",
      "alerts": [
        {
          "id": "tr-igv",
          "name": {
            "en": "No additional duty (\u0130GV) on this line",
            "ko": "\uC774 \uC138\uBC88\uC740 \uCD94\uAC00 \uAD00\uC138(\u0130GV) \uC5C6\uC74C"
          },
          "text": {
            "en": "This GT\u0130P is not listed in \u0130GV Decree Annex 1, so no \u0130GV applies even without Korean origin proof.",
            "ko": "\uC774 GT\u0130P\uC740 \u0130GV \uACB0\uC815 \uBD80\uC18D\uC11C 1\uC5D0 \uC5C6\uC5B4 \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59\uC774 \uC5C6\uC5B4\uB3C4 \u0130GV\uAC00 \uBD99\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4."
          },
          "source": {
            "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
            "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
          }
        }
      ],
      "note": {
        "en": "GT\u0130P 8535.21.00.00.00. One national line for breakers under 72.5 kV.",
        "ko": "GT\u0130P 8535.21.00.00.00. 72.5kV \uBBF8\uB9CC \uCC28\uB2E8\uAE30\uB294 \uC138\uBC88 \uD558\uB098"
      },
      "source": {
        "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
        "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
      }
    },
    "CA": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Canada\u2013Korea FTA",
      "note": {
        "en": "8535.21.00: MFN free, CKFTA free. Not listed in the steel-derivative surtax order SOR/2025-267.",
        "ko": "8535.21.00: MFN \uBB34\uC138, \uD55C-\uCE90\uB098\uB2E4 FTA \uBB34\uC138. \uCCA0\uAC15 \uD30C\uC0DD\uD488 \uCD94\uAC00\uC138(SOR/2025-267) \uB300\uC0C1 \uC138\uBC88 \uC544\uB2D8."
      },
      "source": {
        "title": "CBSA Customs Tariff T2026-3 (read 2026-12-06), Ch.85",
        "url": "https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/2026/html/03/ch85-eng.html"
      }
    },
    "JP": {
      "mfn": 0,
      "pref": 0,
      "prefName": "RCEP",
      "note": {
        "en": "8535.21.000: free (Korea RCEP column also free).",
        "ko": "8535.21.000: \uBB34\uC138 (RCEP \uD55C\uAD6D\uB3C4 \uBB34\uC138)"
      },
      "source": {
        "title": "Japan Customs: Tariff Schedule as of 2026-12-03, Ch.85",
        "url": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_85.htm"
      }
    },
    "TH": {
      "mfn": 10,
      "pref": 0,
      "prefName": "ASEAN\u2013Korea FTA",
      "note": {
        "en": "8535.21.90 (not moulded-case, not earth-leakage): 10%; free only if for 66 kV and over (stat. 8535.219001).",
        "ko": "8535.21.90 (\uBAB0\uB4DC\uCF00\uC774\uC2A4\xB7\uB204\uC804\uCC28\uB2E8\uAE30 \uC544\uB2D8): 10%. 66kV \uC774\uC0C1\uC6A9\uB9CC \uBB34\uC138"
      },
      "source": {
        "title": "Thai Customs Integrated Tariff Database 8535.21.90 (2026-12-06; block 000 = MoF notice s.12, AK1 = ASEAN\u2013Korea)",
        "url": "http://itd.customs.go.th/igtf/viewerImportTariff.do"
      }
    },
    "MX": {
      "mfn": 0,
      "note": {
        "en": "8535.21.01 (circuit breakers under 72.5 kV): exempt. Mexico has no FTA with Korea, so the general LIGIE rate applies.",
        "ko": "8535.21.01 (72.5kV \uBBF8\uB9CC \uCC28\uB2E8\uAE30): \uBA74\uC138. \uBA55\uC2DC\uCF54\uB294 \uD55C\uAD6D\uACFC FTA\uAC00 \uC5C6\uC5B4 \uC77C\uBC18 \uC138\uC728\uC774 \uBD99\uC2B5\uB2C8\uB2E4."
      },
      "source": {
        "title": "DOF 2022-06-07: LIGIE (Tarifa); all 17 later LIGIE decrees to DOF 2026-12-04 checked (none changes this fraction)",
        "url": "https://dof.gob.mx/2022/SEECO/SEECO_070622.pdf"
      },
      "pref": null,
      "prefName": null
    },
    "CN": {
      "mfn": 10,
      "pref": 0,
      "prefName": "China\u2013Korea FTA",
      "note": {
        "en": "China line 8535.2100. MFN 10%, China\u2013Korea FTA 0% (RCEP Korea 7%). Import VAT 13%.",
        "ko": "\uC911\uAD6D \uC138\uBC88 8535.2100. \uC77C\uBC18 10%, \uD55C-\uC911 FTA 0% (RCEP \uD55C\uAD6D 7%). \uC218\uC785 \uBD80\uAC00\uC138 13%"
      },
      "source": {
        "title": "\u4E2D\u56FD \u8D22\u653F\u90E8 \u8FDB\u51FA\u53E3\u7A0E\u5219(2026) \xB7 2026\u5E74\u5173\u7A0E\u8C03\u6574\u65B9\u6848 \u9644\u4EF61\xB76 (\u7A0E\u59D4\u4F1A\u516C\u544A2025\u5E74\u7B2C11\u53F7)",
        "url": "https://gss.mof.gov.cn/gzdt/zhengcefabu/202512/t20251231_3981044.htm"
      }
    },
    "TW": {
      "mfn": 10,
      "note": {
        "en": "CCC 8535.21.30.00-7, Column 1 10% (Korea has no FTA with Taiwan). Vacuum circuit breakers, 1\u201372.5 kV. No Taiwan anti-dumping duty on this Korean product. Trade promotion fee 0.04%, business tax 5%.",
        "ko": "CCC 8535.21.30.00-7, \uC81C1\uB780 10% (\uD55C\uAD6D-\uB300\uB9CC FTA \uC5C6\uC74C). \uC9C4\uACF5 \uCC28\uB2E8\uAE30 1~72.5kV. \uB300\uB9CC\uC758 \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uCD94\uC9C4\uBB34\uC5ED\uC11C\uBE44\uC2A4\uBE44 0.04%, \uC601\uC5C5\uC138 5%"
      },
      "source": {
        "title": "\u8CA1\u653F\u90E8\u95DC\u52D9\u7F72 \u6D77\u95DC\u9032\u53E3\u7A05\u5247 112\u5E74\u7248\u5408\u8A02\u672C + \u4FEE\u6B63 112.11.29\xB7113.8.14\xB7114.6.4\xB7115.1.28 (checked 2026-12-06)",
        "url": "https://law-out.mof.gov.tw/LawContent.aspx?id=FL006328"
      },
      "pref": null,
      "prefName": null
    },
    "IN": {
      "mfn": 10,
      "pref": 0,
      "prefName": "India\u2013Korea CEPA",
      "extra": [
        {
          "id": "sws",
          "ofDuty": 10,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Social Welfare Surcharge (10% of the duty paid)",
            "ko": "\uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138 (\uB0B8 \uAE30\uBCF8\uAD00\uC138\uC758 10%)"
          },
          "source": {
            "title": "CBIC Customs Tariff 8535 21 29 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
            "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
          }
        }
      ],
      "note": {
        "en": "8535 21 29 (vacuum CB, other voltage, e.g. 24 kV): basic duty 10%. India\u2013Korea CEPA 0% with an institution-issued certificate of origin, so the Social Welfare Surcharge is also 0. IGST 18% on value + duties (input credit for registered buyers). 11/33/66 kV VCBs are 8535 21 21/22/23, same rates.",
        "ko": "8535 21 29 (vacuum CB, other voltage, e.g. 24 kV): \uAE30\uBCF8\uAD00\uC138 10%. \uD55C-\uC778\uB3C4 CEPA 0% (\uAE30\uAD00 \uBC1C\uAE09 \uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C \uD544\uC694)\uB77C \uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138\uB3C4 0. IGST 18%(\uACFC\uC138\uAC00\uACA9+\uAD00\uC138, \uB4F1\uB85D \uC0AC\uC5C5\uC790\uB294 \uACF5\uC81C). 11\xB733\xB766kV \uC9C4\uACF5 \uCC28\uB2E8\uAE30\uB294 8535 21 21/22/23, \uC138\uC728 \uAC19\uC74C"
      },
      "source": {
        "title": "CBIC Customs Tariff 8535 21 29 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
        "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
      }
    },
    "VN": {
      "mfn": 5,
      "pref": 0,
      "prefName": "Korea\u2013Vietnam FTA",
      "note": {
        "en": "Line 8535.21.90 (VCB, under 72.5 kV, not moulded-case or earth-leakage type). 8535.21.10/.20 have the same rates. 2026 rates for Korean origin: Korea\u2013Vietnam FTA 0% (ASEAN\u2013Korea FTA 0%, RCEP 0%). VAT 8% until 2026-12-31 (Decree 174/2025), 10% from 2027. No Vietnamese anti-dumping or safeguard measure on this product from Korea (trav.gov.vn case list, 2026-12-06).",
        "ko": "\uC9C4\uACF5 \uCC28\uB2E8\uAE30\uB294 8535.21.90(\uBC30\uC120\uC6A9\xB7\uB204\uC804 \uCC28\uB2E8\uAE30 8535.21.10/.20\uB3C4 \uC138\uC728 \uAC19\uC74C). 2026\uB144 \uD55C\uAD6D\uC0B0: \uD55C-\uBCA0\uD2B8\uB0A8 FTA 0% (\uD55C-\uC544\uC138\uC548 0%, RCEP 0%). \uBD80\uAC00\uC138\uB294 2026-12-31\uAE4C\uC9C0 8%(\uC2DC\uD589\uB839 174/2025), 2027\uB144\uBD80\uD130 10%. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C"
      },
      "source": {
        "title": "Ngh\u1ECB \u0111\u1ECBnh 26/2023/N\u0110-CP Ph\u1EE5 l\u1EE5c II 8535.21.90 (amendments 144/2024, 73/2025, 108/2025, 199/2025 checked: line not amended) \xB7 VKFTA Ngh\u1ECB \u0111\u1ECBnh 125/2022/N\u0110-CP \xB7 AKFTA/RCEP-Korea 2026 via MOIT VNTR (2026-12-06)",
        "url": "https://vntr.moit.gov.vn/search?t=good&id=85352190&v=85352190&country%5B%5D=66"
      }
    },
    "ID": {
      "mfn": 5,
      "pref": 0,
      "prefName": "IK-CEPA",
      "note": {
        "en": '8535.21.90: MFN 5%. IK-CEPA 0%, AKFTA 0%, RCEP 2% (2026). VAT 12% on 11/12 of value = 11% effective. No anti-dumping or safeguard duty. No border import restriction listed. VCB falls under "other" (moulded case 8535.21.10, ELCB .20).',
        "ko": '8535.21.90: \uC77C\uBC18 5%. IK-CEPA 0%, \uD55C-\uC544\uC138\uC548 0%, RCEP 2% (2026\uB144). \uBD80\uAC00\uC138 12% \xD7 11/12 = \uC2E4\uD6A8 11%. \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C. \uD1B5\uAD00 \uADDC\uC81C \uC5C6\uC74C. \uC9C4\uACF5 \uCC28\uB2E8\uAE30\uB294 "\uAE30\uD0C0" (\uBC30\uC120\uC6A9 \uCC28\uB2E8\uAE30 8535.21.10, \uB204\uC804 \uCC28\uB2E8\uAE30 .20)'
      },
      "source": {
        "title": "INSW detail-komoditas 8535.21.90 (MFN PMK 50/2026; IK-CEPA PMK 227/2022; AKFTA PMK 45/2022 jo. 152/2023; RCEP-Korea PMK 223/2022 jo. 37/2023; checked 2026-12-06)",
        "url": "https://www.insw.go.id/intr"
      }
    },
    "SA": {
      "mfn": 15,
      "note": {
        "en": "853521000000: duty 15%. No FTA in force with Korea. VAT 15% on value + duty. ZATCA lists a SABER certificate of conformity for this line. No GCC or Saudi anti-dumping measure on this Korean product.",
        "ko": "853521000000: \uAD00\uC138 15%. \uD55C\uAD6D\uACFC \uBC1C\uD6A8\uB41C FTA \uC5C6\uC74C. \uBD80\uAC00\uC138 15% (\uACFC\uC138\uAC00\uACA9+\uAD00\uC138). SABER \uC801\uD569\uC131 \uC778\uC99D\uC11C \uD544\uC694. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC870\uCE58 \uC5C6\uC74C."
      },
      "source": {
        "title": "ZATCA Integrated Customs Tariff 853521000000 (checked 2026-12-06)",
        "url": "https://eservices.zatca.gov.sa/sites/sc/en/tariff/Pages/TariffPages/TariffSearch.aspx"
      },
      "pref": null,
      "prefName": null
    }
  },
  "8504.50": {
    "US": {
      "mfn": 0,
      "extra": [
        {
          "id": "s301fl",
          "allIn": 12.5,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Section 301 forced labor (Korea, all-in 12.5%)",
            "ko": "301\uC870 \uAC15\uC81C\uB178\uB3D9 \uAD00\uC138 (\uD55C\uAD6D\uC0B0 \uD569\uACC4 12.5%)"
          },
          "source": {
            "title": "FR 2026-15181: Section 301 forced labor, Korea all-in 12.5% from 2026-07-24 (HTSUS 9903.05.71, note 52)",
            "url": "https://www.federalregister.gov/documents/2026/07/28/2026-15181/notice-of-actions-in-section-301-investigations-of-acts-policies-and-practices-of-various-economies"
          }
        }
      ],
      "note": {
        "en": "8504.50.80 (other inductors; .40 is only for ADP power supplies). Not on any Section 232 list, so the forced-labor 301 duty makes Korean goods 12.5% all-in even with KORUS. No US AD/CVD order on this product from Korea (ITA review-opportunity notices Dec 2025\u2013Nov 2026 checked). Pending: USTR proposed a Section 301 excess-capacity duty on Korea on 2026-12-03 (comments to 2027-01-05). Not in force; 232 goods would be exempt.",
        "ko": "8504.50.80(\uAE30\uD0C0 \uC778\uB355\uD130, .40\uC740 \uCEF4\uD4E8\uD130 \uC804\uC6D0\uC6A9\uB9CC). 232\uC870 \uBAA9\uB85D\uC5D0 \uC5C6\uC5B4 \uAC15\uC81C\uB178\uB3D9 301\uC870\uB85C KORUS\uB97C \uBC1B\uC544\uB3C4 \uD55C\uAD6D\uC0B0 \uD569\uACC4 12.5%\uC785\uB2C8\uB2E4. \uD55C\uAD6D\uC0B0 \uC774 \uD488\uBAA9\uC5D0 \uBBF8\uAD6D \uBC18\uB364\uD551\xB7\uC0C1\uACC4\uAD00\uC138 \uBA85\uB839 \uC5C6\uC74C (2025-12~2026-11 ITA \uACF5\uACE0 \uB300\uC870) \uB300\uAE30 \uC911: 2026-12-03 \uBBF8\uAD6D\uC774 \uD55C\uAD6D\uC0B0\uC5D0 \uACFC\uC789\uC0DD\uC0B0 301\uC870 \uAD00\uC138\uB97C \uC81C\uC548\uD588\uC2B5\uB2C8\uB2E4(\uC758\uACAC 2027-01-05\uAE4C\uC9C0). \uC544\uC9C1 \uC2DC\uD589 \uC804\uC774\uBA70 232 \uB300\uC0C1\uC740 \uC81C\uC678\uC548\uC785\uB2C8\uB2E4."
      },
      "source": {
        "title": "USITC HTS 8504.50.80 (HTSUS 2026 Rev.23)",
        "url": "https://hts.usitc.gov/search?query=8504.50.80"
      },
      "pref": null,
      "prefName": null
    },
    "DE": {
      "mfn": 0,
      "pref": 0,
      "prefName": "EU\u2013Korea FTA",
      "note": {
        "en": "Line 8504500000. EU duty is 0% for all origins.",
        "ko": "\uC138\uBC88 8504500000. EU \uAD00\uC138\uB294 \uBAA8\uB4E0 \uB098\uB77C 0%"
      },
      "source": {
        "title": "EU TARIC / Access2Markets 8504500000 origin KR (2026-12-06)",
        "url": "https://ec.europa.eu/taxation_customs/dds2/taric/measures.jsp?Lang=en&SimDate=20261206&Area=KR&Taric=8504500000&LangDescr=en"
      }
    },
    "GB": {
      "mfn": 0,
      "pref": 0,
      "prefName": "UK\u2013Korea FTA",
      "note": {
        "en": "Line 8504500000. UK duty is 0% for all origins. No UK trade remedy on this line.",
        "ko": "\uC138\uBC88 8504500000. \uC601\uAD6D \uAD00\uC138\uB294 \uBAA8\uB4E0 \uB098\uB77C 0%. \uC774 \uC138\uBC88\uC5D0 \uC601\uAD6D \uBB34\uC5ED\uAD6C\uC81C \uC870\uCE58 \uC5C6\uC74C"
      },
      "source": {
        "title": "UK Trade Tariff 8504500000 (2026-12-06)",
        "url": "https://www.trade-tariff.service.gov.uk/commodities/8504500000"
      }
    },
    "TR": {
      "mfn": 3.7,
      "pref": 0,
      "prefName": "Korea\u2013T\xFCrkiye FTA",
      "alerts": [
        {
          "id": "tr-igv",
          "name": {
            "en": "No additional duty (\u0130GV) on this line",
            "ko": "\uC774 \uC138\uBC88\uC740 \uCD94\uAC00 \uAD00\uC138(\u0130GV) \uC5C6\uC74C"
          },
          "text": {
            "en": "This GT\u0130P is not listed in \u0130GV Decree Annex 1, so no \u0130GV applies even without Korean origin proof.",
            "ko": "\uC774 GT\u0130P\uC740 \u0130GV \uACB0\uC815 \uBD80\uC18D\uC11C 1\uC5D0 \uC5C6\uC5B4 \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59\uC774 \uC5C6\uC5B4\uB3C4 \u0130GV\uAC00 \uBD99\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4."
          },
          "source": {
            "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
            "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
          }
        }
      ],
      "note": {
        "en": "GT\u0130P 8504.50.00.90.00. Industrial reactors: .90.00 'other'; .10.00 is for civil aircraft (end-use, 0%).",
        "ko": "GT\u0130P 8504.50.00.90.00. \uC0B0\uC5C5\uC6A9 \uB9AC\uC561\uD130\uB294 .90.00(\uAE30\uD0C0). .10.00\uC740 \uBBFC\uAC04 \uD56D\uACF5\uAE30\uC6A9(\uCD5C\uC885\uC6A9\uB3C4, 0%)"
      },
      "source": {
        "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
        "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
      }
    },
    "CA": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Canada\u2013Korea FTA",
      "note": {
        "en": "8504.50.00: MFN free, CKFTA free. Not listed in the steel-derivative surtax order SOR/2025-267.",
        "ko": "8504.50.00: MFN \uBB34\uC138, \uD55C-\uCE90\uB098\uB2E4 FTA \uBB34\uC138. \uCCA0\uAC15 \uD30C\uC0DD\uD488 \uCD94\uAC00\uC138(SOR/2025-267) \uB300\uC0C1 \uC138\uBC88 \uC544\uB2D8."
      },
      "source": {
        "title": "CBSA Customs Tariff T2026-3 (read 2026-12-06), Ch.85",
        "url": "https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/2026/html/03/ch85-eng.html"
      }
    },
    "JP": {
      "mfn": 0,
      "pref": 0,
      "prefName": "RCEP",
      "note": {
        "en": "8504.50.000: free (Korea RCEP column also free).",
        "ko": "8504.50.000: \uBB34\uC138 (RCEP \uD55C\uAD6D\uB3C4 \uBB34\uC138)"
      },
      "source": {
        "title": "Japan Customs: Tariff Schedule as of 2026-12-03, Ch.85",
        "url": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_85.htm"
      }
    },
    "TH": {
      "mfn": 10,
      "pref": 0,
      "prefName": "ASEAN\u2013Korea FTA",
      "note": {
        "en": "8504.50.93 (not for computers/telecom, not chip type, up to 2,500 kVA): 10% (exactly 2,500 kVA free).",
        "ko": "8504.50.93 (2,500kVA \uC774\uD558 \uC0B0\uC5C5\uC6A9): 10%"
      },
      "source": {
        "title": "Thai Customs Integrated Tariff Database 8504.50.93 (2026-12-06; block 000 = MoF notice s.12, AK1 = ASEAN\u2013Korea)",
        "url": "http://itd.customs.go.th/igtf/viewerImportTariff.do"
      }
    },
    "MX": {
      "mfn": 0,
      "note": {
        "en": "8504.50.91: exempt. Mexico has no FTA with Korea, so the general LIGIE rate applies.",
        "ko": "8504.50.91: \uBA74\uC138. \uBA55\uC2DC\uCF54\uB294 \uD55C\uAD6D\uACFC FTA\uAC00 \uC5C6\uC5B4 \uC77C\uBC18 \uC138\uC728\uC774 \uBD99\uC2B5\uB2C8\uB2E4."
      },
      "source": {
        "title": "DOF 2022-06-07: LIGIE (Tarifa); all 17 later LIGIE decrees to DOF 2026-12-04 checked (none changes this fraction)",
        "url": "https://dof.gob.mx/2022/SEECO/SEECO_070622.pdf"
      },
      "pref": null,
      "prefName": null
    },
    "CN": {
      "mfn": 0,
      "pref": 0,
      "prefName": "China\u2013Korea FTA",
      "note": {
        "en": "China line 8504.5000. MFN 0%. Import VAT 13%.",
        "ko": "\uC911\uAD6D \uC138\uBC88 8504.5000. \uC77C\uBC18 0%. \uC218\uC785 \uBD80\uAC00\uC138 13%"
      },
      "source": {
        "title": "\u4E2D\u56FD \u8D22\u653F\u90E8 \u8FDB\u51FA\u53E3\u7A0E\u5219(2026) \xB7 2026\u5E74\u5173\u7A0E\u8C03\u6574\u65B9\u6848 \u9644\u4EF61\xB76 (\u7A0E\u59D4\u4F1A\u516C\u544A2025\u5E74\u7B2C11\u53F7)",
        "url": "https://gss.mof.gov.cn/gzdt/zhengcefabu/202512/t20251231_3981044.htm"
      }
    },
    "TW": {
      "mfn": 0,
      "note": {
        "en": "CCC 8504.50.90.00-5, Column 1 free (0%) (Korea has no FTA with Taiwan). No Taiwan anti-dumping duty on this Korean product. Trade promotion fee 0.04%, business tax 5%.",
        "ko": "CCC 8504.50.90.00-5, \uC81C1\uB780 \uBA74\uC138(0%) (\uD55C\uAD6D-\uB300\uB9CC FTA \uC5C6\uC74C). \uB300\uB9CC\uC758 \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uCD94\uC9C4\uBB34\uC5ED\uC11C\uBE44\uC2A4\uBE44 0.04%, \uC601\uC5C5\uC138 5%"
      },
      "source": {
        "title": "\u8CA1\u653F\u90E8\u95DC\u52D9\u7F72 \u6D77\u95DC\u9032\u53E3\u7A05\u5247 112\u5E74\u7248\u5408\u8A02\u672C + \u4FEE\u6B63 112.11.29\xB7113.8.14\xB7114.6.4\xB7115.1.28 (checked 2026-12-06)",
        "url": "https://law-out.mof.gov.tw/LawContent.aspx?id=FL006328"
      },
      "pref": null,
      "prefName": null
    },
    "IN": {
      "mfn": 7.5,
      "extra": [
        {
          "id": "sws",
          "ofDuty": 10,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Social Welfare Surcharge (10% of the duty paid)",
            "ko": "\uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138 (\uB0B8 \uAE30\uBCF8\uAD00\uC138\uC758 10%)"
          },
          "source": {
            "title": "CBIC Customs Tariff 8504 50 90 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
            "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
          }
        }
      ],
      "note": {
        "en": "8504 50 90 (chokes: 8504 50 10): basic duty 7.5%. No India\u2013Korea CEPA concession for this line; Social Welfare Surcharge 10% of the duty applies. IGST 18% on value + duties (input credit for registered buyers). CEPA table (66/2016) has no entry for 8504.50, so no Korean preference.",
        "ko": "8504 50 90 (chokes: 8504 50 10): \uAE30\uBCF8\uAD00\uC138 7.5%. \uD55C-\uC778\uB3C4 CEPA \uC591\uD5C8 \uC5C6\uC74C. \uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138(\uAD00\uC138\uC758 10%) \uBD99\uC74C. IGST 18%(\uACFC\uC138\uAC00\uACA9+\uAD00\uC138, \uB4F1\uB85D \uC0AC\uC5C5\uC790\uB294 \uACF5\uC81C). CEPA \uC591\uD5C8\uD45C(66/2016)\uC5D0 8504.50\uC774 \uC5C6\uC5B4 \uD55C\uAD6D \uD2B9\uD61C \uC5C6\uC74C"
      },
      "source": {
        "title": "CBIC Customs Tariff 8504 50 90 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
        "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
      },
      "pref": null,
      "prefName": null
    },
    "VN": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Korea\u2013Vietnam FTA",
      "note": {
        "en": "Line 8504.50.93 (other inductors/reactors, up to 2,500 kVA). Larger units 8504.50.94/.95 are also 0%. 2026 rates for Korean origin: Korea\u2013Vietnam FTA 0% (ASEAN\u2013Korea FTA 0%, RCEP 0%). VAT 8% until 2026-12-31 (Decree 174/2025), 10% from 2027. No Vietnamese anti-dumping or safeguard measure on this product from Korea (trav.gov.vn case list, 2026-12-06).",
        "ko": "2,500kVA \uC774\uD558\uB294 8504.50.93, \uADF8\uBCF4\uB2E4 \uD070 \uB9AC\uC561\uD130(.94/.95)\uB3C4 0%. 2026\uB144 \uD55C\uAD6D\uC0B0: \uD55C-\uBCA0\uD2B8\uB0A8 FTA 0% (\uD55C-\uC544\uC138\uC548 0%, RCEP 0%). \uBD80\uAC00\uC138\uB294 2026-12-31\uAE4C\uC9C0 8%(\uC2DC\uD589\uB839 174/2025), 2027\uB144\uBD80\uD130 10%. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C"
      },
      "source": {
        "title": "Ngh\u1ECB \u0111\u1ECBnh 26/2023/N\u0110-CP Ph\u1EE5 l\u1EE5c II 8504.50.93 (amendments 144/2024, 73/2025, 108/2025, 199/2025 checked: line not amended) \xB7 VKFTA Ngh\u1ECB \u0111\u1ECBnh 125/2022/N\u0110-CP \xB7 AKFTA/RCEP-Korea 2026 via MOIT VNTR (2026-12-06)",
        "url": "https://vntr.moit.gov.vn/search?t=good&id=85045093&v=85045093&country%5B%5D=66"
      }
    },
    "ID": {
      "mfn": 5,
      "pref": 0,
      "prefName": "IK-CEPA",
      "note": {
        "en": "8504.50.93: MFN 5%. IK-CEPA 0%, AKFTA 0%, RCEP 2% (2026). VAT 12% on 11/12 of value = 11% effective. No anti-dumping or safeguard duty. No border import restriction listed. Power reactor \u22642,500 kVA (2.5\u201310 MVA is .94).",
        "ko": "8504.50.93: \uC77C\uBC18 5%. IK-CEPA 0%, \uD55C-\uC544\uC138\uC548 0%, RCEP 2% (2026\uB144). \uBD80\uAC00\uC138 12% \xD7 11/12 = \uC2E4\uD6A8 11%. \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C. \uD1B5\uAD00 \uADDC\uC81C \uC5C6\uC74C. 2,500kVA \uC774\uD558 \uB9AC\uC561\uD130 (2.5~10MVA\uB294 .94)"
      },
      "source": {
        "title": "INSW detail-komoditas 8504.50.93 (MFN PMK 50/2026; IK-CEPA PMK 227/2022; AKFTA PMK 45/2022 jo. 152/2023; RCEP-Korea PMK 223/2022 jo. 37/2023; checked 2026-12-06)",
        "url": "https://www.insw.go.id/intr"
      }
    },
    "SA": {
      "mfn": 0,
      "note": {
        "en": "850450900000: duty 0%. No FTA in force with Korea. VAT 15% on value + duty. ZATCA lists a SABER certificate of conformity for this line. No GCC or Saudi anti-dumping measure on this Korean product. Non-ADP/telecom inductors.",
        "ko": "850450900000: \uAD00\uC138 0%. \uD55C\uAD6D\uACFC \uBC1C\uD6A8\uB41C FTA \uC5C6\uC74C. \uBD80\uAC00\uC138 15% (\uACFC\uC138\uAC00\uACA9+\uAD00\uC138). SABER \uC801\uD569\uC131 \uC778\uC99D\uC11C \uD544\uC694. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC870\uCE58 \uC5C6\uC74C. \uCEF4\uD4E8\uD130\xB7\uD1B5\uC2E0\uC6A9 \uC544\uB2CC \uC778\uB355\uD130"
      },
      "source": {
        "title": "ZATCA Integrated Customs Tariff 850450900000 (checked 2026-12-06)",
        "url": "https://eservices.zatca.gov.sa/sites/sc/en/tariff/Pages/TariffPages/TariffSearch.aspx"
      },
      "pref": null,
      "prefName": null
    }
  },
  "8302.30": {
    "US": {
      "mfn": 2,
      "pref": 0,
      "prefName": "KORUS",
      "extra": [
        {
          "id": "s232auto",
          "allIn": 15,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Section 232 auto parts, Korea (9903.94.63): all-in 15% for parts of cars/light trucks",
            "ko": "232\uC870 \uC790\uB3D9\uCC28 \uBD80\uD488 \uD55C\uAD6D (9903.94.63): \uC2B9\uC6A9\uCC28\xB7\uACBD\uD2B8\uB7ED \uBD80\uD488\uC774\uBA74 \uD569\uACC4 15%"
          },
          "source": {
            "title": "HTSUS ch.99 U.S. note 33(g),(r),(t) + 9903.94.62-.65 (Section 232 auto parts, Korea)",
            "url": "https://hts.usitc.gov/reststop/file?release=currentRelease&filename=Chapter%2099"
          }
        },
        {
          "id": "s232mhdv",
          "rate": 25,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Section 232 medium/heavy-duty vehicle parts (9903.74.08): +25% if a part of a medium/heavy truck",
            "ko": "232\uC870 \uC911\xB7\uB300\uD615 \uD2B8\uB7ED \uBD80\uD488 (9903.74.08): \uC911\xB7\uB300\uD615 \uD2B8\uB7ED \uBD80\uD488\uC774\uBA74 25% \uCD94\uAC00"
          },
          "source": {
            "title": "HTSUS ch.99 U.S. note 38(i),(j) + 9903.74.08/.09 (Section 232 medium/heavy-duty vehicle parts)",
            "url": "https://hts.usitc.gov/reststop/file?release=currentRelease&filename=Chapter%2099"
          },
          "applies": false
        }
      ],
      "note": {
        "en": "8302.30.30 (of iron or steel) is on the auto-parts list (note 33(g)), so car hinges/brackets from Korea pay 15% all-in with no metal-232 or 301 duty; if sold as medium/heavy-truck parts the truck-parts 232 adds 25% instead. No Korean AD/CVD order. Pending: USTR proposed a Section 301 excess-capacity duty on Korea on 2026-12-03 (comments to 2027-01-05). Not in force; 232 goods would be exempt.",
        "ko": "8302.30.30(\uCCA0\uAC15\uC81C)\uC740 \uC790\uB3D9\uCC28 \uBD80\uD488 \uBAA9\uB85D\uC5D0 \uC788\uC5B4 \uD55C\uAD6D\uC0B0 \uC2B9\uC6A9\uCC28\uC6A9 \uD78C\uC9C0\xB7\uBE0C\uB798\uD0B7\uC740 \uD569\uACC4 15%(\uAE08\uC18D 232\uC870\xB7301\uC870\uB294 \uC548 \uBD99\uC74C). \uC911\xB7\uB300\uD615 \uD2B8\uB7ED\uC6A9\uC774\uBA74 \uB300\uC2E0 \uD2B8\uB7ED \uBD80\uD488 232\uC870\uB85C 25% \uCD94\uAC00. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uB300\uAE30 \uC911: 2026-12-03 \uBBF8\uAD6D\uC774 \uD55C\uAD6D\uC0B0\uC5D0 \uACFC\uC789\uC0DD\uC0B0 301\uC870 \uAD00\uC138\uB97C \uC81C\uC548\uD588\uC2B5\uB2C8\uB2E4(\uC758\uACAC 2027-01-05\uAE4C\uC9C0). \uC544\uC9C1 \uC2DC\uD589 \uC804\uC774\uBA70 232 \uB300\uC0C1\uC740 \uC81C\uC678\uC548\uC785\uB2C8\uB2E4."
      },
      "source": {
        "title": "USITC HTS 8302.30.30 (HTSUS 2026 Rev.23)",
        "url": "https://hts.usitc.gov/search?query=8302.30.30"
      }
    },
    "DE": {
      "mfn": 2.7,
      "pref": 0,
      "prefName": "EU\u2013Korea FTA",
      "note": {
        "en": "Line 8302300090. No EU anti-dumping on Korean hinges or brackets.",
        "ko": "\uC138\uBC88 8302300090. \uD55C\uAD6D\uC0B0 \uACBD\uCCA9\xB7\uBE0C\uB798\uD0B7\uC5D0 EU \uBC18\uB364\uD551 \uC5C6\uC74C"
      },
      "source": {
        "title": "EU TARIC / Access2Markets 8302300090 origin KR (2026-12-06)",
        "url": "https://ec.europa.eu/taxation_customs/dds2/taric/measures.jsp?Lang=en&SimDate=20261206&Area=KR&Taric=8302300090&LangDescr=en"
      }
    },
    "GB": {
      "mfn": 0,
      "pref": 0,
      "prefName": "UK\u2013Korea FTA",
      "note": {
        "en": "Line 8302300090. UK duty is 0% for all origins. No UK trade remedy on this line.",
        "ko": "\uC138\uBC88 8302300090. \uC601\uAD6D \uAD00\uC138\uB294 \uBAA8\uB4E0 \uB098\uB77C 0%. \uC774 \uC138\uBC88\uC5D0 \uC601\uAD6D \uBB34\uC5ED\uAD6C\uC81C \uC870\uCE58 \uC5C6\uC74C"
      },
      "source": {
        "title": "UK Trade Tariff 8302300090 (2026-12-06)",
        "url": "https://www.trade-tariff.service.gov.uk/commodities/8302300090"
      }
    },
    "TR": {
      "mfn": 2.7,
      "pref": 0,
      "prefName": "Korea\u2013T\xFCrkiye FTA",
      "alerts": [
        {
          "id": "tr-igv",
          "name": {
            "en": "No additional duty (\u0130GV) on this line",
            "ko": "\uC774 \uC138\uBC88\uC740 \uCD94\uAC00 \uAD00\uC138(\u0130GV) \uC5C6\uC74C"
          },
          "text": {
            "en": "This GT\u0130P is not listed in \u0130GV Decree Annex 1, so no \u0130GV applies even without Korean origin proof.",
            "ko": "\uC774 GT\u0130P\uC740 \u0130GV \uACB0\uC815 \uBD80\uC18D\uC11C 1\uC5D0 \uC5C6\uC5B4 \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59\uC774 \uC5C6\uC5B4\uB3C4 \u0130GV\uAC00 \uBD99\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4."
          },
          "source": {
            "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
            "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
          }
        }
      ],
      "note": {
        "en": "GT\u0130P 8302.30.00.00.00. Turkish anti-dumping on Korean hinges covers furniture fittings (8302.10, 8302.42, 8302.50), not 8302.30.",
        "ko": "GT\u0130P 8302.30.00.00.00. \uD55C\uAD6D\uC0B0 \uACBD\uCCA9 \uBC18\uB364\uD551\uC740 \uAC00\uAD6C\uC6A9(8302.10\xB78302.42\xB78302.50)\uB9CC \uD574\uB2F9\uD558\uACE0 8302.30\uC740 \uC544\uB2D8"
      },
      "source": {
        "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
        "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
      }
    },
    "CA": {
      "mfn": 6,
      "pref": 0,
      "prefName": "Canada\u2013Korea FTA",
      "note": {
        "en": "8302.30.90 (general line; .10 is only for specified manufacturing uses): MFN 6%, CKFTA free. Not listed in the steel-derivative surtax order SOR/2025-267.",
        "ko": "8302.30.90 (\uC77C\uBC18, .10\uC740 \uD2B9\uC815 \uC81C\uC870\uC6A9\uB9CC): MFN 6%, \uD55C-\uCE90\uB098\uB2E4 FTA \uBB34\uC138. \uCCA0\uAC15 \uD30C\uC0DD\uD488 \uCD94\uAC00\uC138(SOR/2025-267) \uB300\uC0C1 \uC138\uBC88 \uC544\uB2D8."
      },
      "source": {
        "title": "CBSA Customs Tariff T2026-3 (read 2026-12-06), Ch.83",
        "url": "https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/2026/html/03/ch83-eng.html"
      }
    },
    "JP": {
      "mfn": 0,
      "pref": 0,
      "prefName": "RCEP",
      "note": {
        "en": "8302.30.000: free (Korea RCEP column also free).",
        "ko": "8302.30.000: \uBB34\uC138 (RCEP \uD55C\uAD6D\uB3C4 \uBB34\uC138)"
      },
      "source": {
        "title": "Japan Customs: Tariff Schedule as of 2026-12-03, Ch.83",
        "url": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_83.htm"
      }
    },
    "TH": {
      "mfn": 10,
      "pref": 0,
      "prefName": "ASEAN\u2013Korea FTA",
      "note": {
        "en": "8302.30.90 (not hasps).",
        "ko": "8302.30.90 (\uAC78\uC1E0 \uC544\uB2CC \uAC83)"
      },
      "source": {
        "title": "Thai Customs Integrated Tariff Database 8302.30.90 (2026-12-06; block 000 = MoF notice s.12, AK1 = ASEAN\u2013Korea)",
        "url": "http://itd.customs.go.th/igtf/viewerImportTariff.do"
      }
    },
    "MX": {
      "mfn": 25,
      "note": {
        "en": "8302.30.91: 15% (LIGIE 2022) raised to 25% from 2026-01-01. Mexico has no FTA with Korea, so the general LIGIE rate applies.",
        "ko": "8302.30.91: 15% \u2192 2026-01-01\uBD80\uD130 25%. \uBA55\uC2DC\uCF54\uB294 \uD55C\uAD6D\uACFC FTA\uAC00 \uC5C6\uC5B4 \uC77C\uBC18 \uC138\uC728\uC774 \uBD99\uC2B5\uB2C8\uB2E4."
      },
      "source": {
        "title": "DOF 2025-12-29 decree (5777376) amending the LIGIE Tarifa",
        "url": "https://dof.gob.mx/nota_detalle.php?codigo=5777376&fecha=29/12/2025"
      },
      "pref": null,
      "prefName": null
    },
    "CN": {
      "mfn": 9,
      "pref": 2,
      "prefName": "China\u2013Korea FTA",
      "note": {
        "en": "China line 8302.3000. MFN 9%, China\u2013Korea FTA 2% (RCEP Korea 6.7%). Import VAT 13%.",
        "ko": "\uC911\uAD6D \uC138\uBC88 8302.3000. \uC77C\uBC18 9%, \uD55C-\uC911 FTA 2% (RCEP \uD55C\uAD6D 6.7%). \uC218\uC785 \uBD80\uAC00\uC138 13%"
      },
      "source": {
        "title": "\u4E2D\u56FD \u8D22\u653F\u90E8 \u8FDB\u51FA\u53E3\u7A0E\u5219(2026) \xB7 2026\u5E74\u5173\u7A0E\u8C03\u6574\u65B9\u6848 \u9644\u4EF61\xB76 (\u7A0E\u59D4\u4F1A\u516C\u544A2025\u5E74\u7B2C11\u53F7)",
        "url": "https://gss.mof.gov.cn/gzdt/zhengcefabu/202512/t20251231_3981044.htm"
      }
    },
    "TW": {
      "mfn": 0,
      "note": {
        "en": "CCC 8302.30.00.00-3, Column 1 free (0%) (Korea has no FTA with Taiwan). No Taiwan anti-dumping duty on this Korean product. Trade promotion fee 0.04%, business tax 5%.",
        "ko": "CCC 8302.30.00.00-3, \uC81C1\uB780 \uBA74\uC138(0%) (\uD55C\uAD6D-\uB300\uB9CC FTA \uC5C6\uC74C). \uB300\uB9CC\uC758 \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uCD94\uC9C4\uBB34\uC5ED\uC11C\uBE44\uC2A4\uBE44 0.04%, \uC601\uC5C5\uC138 5%"
      },
      "source": {
        "title": "\u8CA1\u653F\u90E8\u95DC\u52D9\u7F72 \u6D77\u95DC\u9032\u53E3\u7A05\u5247 112\u5E74\u7248\u5408\u8A02\u672C + \u4FEE\u6B63 112.11.29\xB7113.8.14\xB7114.6.4\xB7115.1.28 (checked 2026-12-06)",
        "url": "https://law-out.mof.gov.tw/LawContent.aspx?id=FL006328"
      },
      "pref": null,
      "prefName": null
    },
    "IN": {
      "mfn": 15,
      "extra": [
        {
          "id": "sws",
          "ofDuty": 10,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Social Welfare Surcharge (10% of the duty paid)",
            "ko": "\uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138 (\uB0B8 \uAE30\uBCF8\uAD00\uC138\uC758 10%)"
          },
          "source": {
            "title": "CBIC Customs Tariff 8302 30 90 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
            "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
          }
        }
      ],
      "note": {
        "en": "8302 30 90: basic duty 15%. No India\u2013Korea CEPA concession for this line; Social Welfare Surcharge 10% of the duty applies. IGST 18% on value + duties (input credit for registered buyers). CEPA covers Chapter 83 except 8302.30, so no Korean preference.",
        "ko": "8302 30 90: \uAE30\uBCF8\uAD00\uC138 15%. \uD55C-\uC778\uB3C4 CEPA \uC591\uD5C8 \uC5C6\uC74C. \uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138(\uAD00\uC138\uC758 10%) \uBD99\uC74C. IGST 18%(\uACFC\uC138\uAC00\uACA9+\uAD00\uC138, \uB4F1\uB85D \uC0AC\uC5C5\uC790\uB294 \uACF5\uC81C). CEPA\uB294 83\uB958 \uC911 8302.30\uC744 \uBE7C\uC11C \uD55C\uAD6D \uD2B9\uD61C \uC5C6\uC74C"
      },
      "source": {
        "title": "CBIC Customs Tariff 8302 30 90 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
        "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
      },
      "pref": null,
      "prefName": null
    },
    "VN": {
      "mfn": 20,
      "pref": 0,
      "prefName": "Korea\u2013Vietnam FTA",
      "note": {
        "en": "Line 8302.30.90 (hasps are 8302.30.10, same rates). 2026 rates for Korean origin: Korea\u2013Vietnam FTA 0% (ASEAN\u2013Korea FTA 0%, RCEP 10%). VAT 8% until 2026-12-31 (Decree 174/2025), 10% from 2027. No Vietnamese anti-dumping or safeguard measure on this product from Korea (trav.gov.vn case list, 2026-12-06).",
        "ko": "\uAC78\uC1E0(hasp)\uB294 8302.30.10, \uC138\uC728 \uAC19\uC74C. 2026\uB144 \uD55C\uAD6D\uC0B0: \uD55C-\uBCA0\uD2B8\uB0A8 FTA 0% (\uD55C-\uC544\uC138\uC548 0%, RCEP 10%). \uBD80\uAC00\uC138\uB294 2026-12-31\uAE4C\uC9C0 8%(\uC2DC\uD589\uB839 174/2025), 2027\uB144\uBD80\uD130 10%. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C"
      },
      "source": {
        "title": "Ngh\u1ECB \u0111\u1ECBnh 26/2023/N\u0110-CP Ph\u1EE5 l\u1EE5c II 8302.30.90 (amendments 144/2024, 73/2025, 108/2025, 199/2025 checked: line not amended) \xB7 VKFTA Ngh\u1ECB \u0111\u1ECBnh 125/2022/N\u0110-CP \xB7 AKFTA/RCEP-Korea 2026 via MOIT VNTR (2026-12-06)",
        "url": "https://vntr.moit.gov.vn/search?t=good&id=83023090&v=83023090&country%5B%5D=66"
      }
    },
    "ID": {
      "mfn": 12.5,
      "pref": 0,
      "prefName": "IK-CEPA",
      "note": {
        "en": "8302.30.90: MFN 12.5%. IK-CEPA 0%, AKFTA 0%, RCEP 5% (2026). VAT 12% on 11/12 of value = 11% effective. No anti-dumping or safeguard duty. No border import restriction listed. Use the IK-CEPA or AKFTA certificate: RCEP is still 5%.",
        "ko": "8302.30.90: \uC77C\uBC18 12.5%. IK-CEPA 0%, \uD55C-\uC544\uC138\uC548 0%, RCEP 5% (2026\uB144). \uBD80\uAC00\uC138 12% \xD7 11/12 = \uC2E4\uD6A8 11%. \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C. \uD1B5\uAD00 \uADDC\uC81C \uC5C6\uC74C. IK-CEPA\uB098 \uD55C-\uC544\uC138\uC548 \uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C\uB97C \uC4F0\uC138\uC694. RCEP\uC740 \uC544\uC9C1 5%"
      },
      "source": {
        "title": "INSW detail-komoditas 8302.30.90 (MFN PMK 50/2026; IK-CEPA PMK 227/2022; AKFTA PMK 45/2022 jo. 152/2023; RCEP-Korea PMK 223/2022 jo. 37/2023; checked 2026-12-06)",
        "url": "https://www.insw.go.id/intr"
      }
    },
    "SA": {
      "mfn": 5,
      "note": {
        "en": "830230000000: duty 5%. No FTA in force with Korea. VAT 15% on value + duty. ZATCA lists a SABER certificate of conformity for this line. No GCC or Saudi anti-dumping measure on this Korean product.",
        "ko": "830230000000: \uAD00\uC138 5%. \uD55C\uAD6D\uACFC \uBC1C\uD6A8\uB41C FTA \uC5C6\uC74C. \uBD80\uAC00\uC138 15% (\uACFC\uC138\uAC00\uACA9+\uAD00\uC138). SABER \uC801\uD569\uC131 \uC778\uC99D\uC11C \uD544\uC694. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC870\uCE58 \uC5C6\uC74C."
      },
      "source": {
        "title": "ZATCA Integrated Customs Tariff 830230000000 (checked 2026-12-06)",
        "url": "https://eservices.zatca.gov.sa/sites/sc/en/tariff/Pages/TariffPages/TariffSearch.aspx"
      },
      "pref": null,
      "prefName": null
    }
  },
  "8409.91": {
    "US": {
      "mfn": 2.5,
      "pref": 0,
      "prefName": "KORUS",
      "extra": [
        {
          "id": "s301fl",
          "allIn": 12.5,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Section 301 forced labor (Korea, all-in 12.5%) \u2013 default",
            "ko": "301\uC870 \uAC15\uC81C\uB178\uB3D9 \uAD00\uC138 (\uD55C\uAD6D\uC0B0 \uD569\uACC4 12.5%) \u2013 \uAE30\uBCF8"
          },
          "source": {
            "title": "FR 2026-15181: Section 301 forced labor, Korea all-in 12.5% from 2026-07-24 (HTSUS 9903.05.71, note 52)",
            "url": "https://www.federalregister.gov/documents/2026/07/28/2026-15181/notice-of-actions-in-section-301-investigations-of-acts-policies-and-practices-of-various-economies"
          },
          "applies": false
        },
        {
          "id": "s232auto",
          "allIn": 15,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Section 232 auto parts, Korea (9903.94.65): all-in 15% if the importer certifies use in US car/light-truck production or repair",
            "ko": "232\uC870 \uC790\uB3D9\uCC28 \uBD80\uD488 \uD55C\uAD6D (9903.94.65): \uC218\uC785\uC790\uAC00 \uBBF8\uAD6D \uB0B4 \uC2B9\uC6A9\uCC28\xB7\uACBD\uD2B8\uB7ED \uC0DD\uC0B0\xB7\uC218\uB9AC\uC6A9\uC774\uB77C\uACE0 \uC2E0\uACE0\uD558\uBA74 \uD569\uACC4 15%"
          },
          "source": {
            "title": "HTSUS ch.99 U.S. note 33(g),(r),(t) + 9903.94.62-.65 (Section 232 auto parts, Korea)",
            "url": "https://hts.usitc.gov/reststop/file?release=currentRelease&filename=Chapter%2099"
          }
        }
      ],
      "note": {
        "en": "8409.91.50 (pistons and other parts for petrol engines; aluminum cylinder heads are 8409.91.30, same 2.5%) is not on the auto-parts list or any metal list, so it pays 12.5% all-in via 301, or 15% all-in if the importer certifies it for US car production or repair (note 33(r)). No Korean AD/CVD order. Pending: USTR proposed a Section 301 excess-capacity duty on Korea on 2026-12-03 (comments to 2027-01-05). Not in force; 232 goods would be exempt.",
        "ko": "8409.91.50(\uAC00\uC194\uB9B0 \uC5D4\uC9C4 \uD53C\uC2A4\uD1A4 \uB4F1, \uC54C\uB8E8\uBBF8\uB284 \uC2E4\uB9B0\uB354 \uD5E4\uB4DC\uB294 8409.91.30 \uAC19\uC740 2.5%)\uC740 \uC790\uB3D9\uCC28 \uBD80\uD488 \uBAA9\uB85D\xB7\uAE08\uC18D \uBAA9\uB85D\uC5D0 \uC5C6\uC5B4 301\uC870\uB85C \uD569\uACC4 12.5%, \uC218\uC785\uC790\uAC00 \uBBF8\uAD6D \uB0B4 \uC790\uB3D9\uCC28 \uC0DD\uC0B0\xB7\uC218\uB9AC\uC6A9\uC73C\uB85C \uC2E0\uACE0\uD558\uBA74 \uD569\uACC4 15%. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uB300\uAE30 \uC911: 2026-12-03 \uBBF8\uAD6D\uC774 \uD55C\uAD6D\uC0B0\uC5D0 \uACFC\uC789\uC0DD\uC0B0 301\uC870 \uAD00\uC138\uB97C \uC81C\uC548\uD588\uC2B5\uB2C8\uB2E4(\uC758\uACAC 2027-01-05\uAE4C\uC9C0). \uC544\uC9C1 \uC2DC\uD589 \uC804\uC774\uBA70 232 \uB300\uC0C1\uC740 \uC81C\uC678\uC548\uC785\uB2C8\uB2E4."
      },
      "source": {
        "title": "USITC HTS 8409.91.50 (HTSUS 2026 Rev.23)",
        "url": "https://hts.usitc.gov/search?query=8409.91.50"
      }
    },
    "DE": {
      "mfn": 2.7,
      "pref": 0,
      "prefName": "EU\u2013Korea FTA",
      "note": {
        "en": "Pistons and cylinder heads share line 8409 91 00 90. FTA 0%.",
        "ko": "\uD53C\uC2A4\uD1A4\xB7\uC2E4\uB9B0\uB354 \uD5E4\uB4DC \uBAA8\uB450 8409 91 00 90. FTA 0%"
      },
      "source": {
        "title": "EU TARIC / Access2Markets 8409910090 origin KR (2026-12-06)",
        "url": "https://ec.europa.eu/taxation_customs/dds2/taric/measures.jsp?Lang=en&SimDate=20261206&Area=KR&Taric=8409910090&LangDescr=en"
      }
    },
    "GB": {
      "mfn": 2,
      "pref": 0,
      "prefName": "UK\u2013Korea FTA",
      "note": {
        "en": "Line 8409910090. UK\u2013Korea FTA 0% instead of 2%. No UK trade remedy on this line.",
        "ko": "\uC138\uBC88 8409910090. \uC601\uAD6D-\uD55C\uAD6D FTA\uB85C 2% \uB300\uC2E0 0%. \uC774 \uC138\uBC88\uC5D0 \uC601\uAD6D \uBB34\uC5ED\uAD6C\uC81C \uC870\uCE58 \uC5C6\uC74C"
      },
      "source": {
        "title": "UK Trade Tariff 8409910090 (2026-12-06)",
        "url": "https://www.trade-tariff.service.gov.uk/commodities/8409910090"
      }
    },
    "TR": {
      "mfn": 2.7,
      "pref": 0,
      "prefName": "Korea\u2013T\xFCrkiye FTA",
      "alerts": [
        {
          "id": "tr-igv",
          "name": {
            "en": "Additional duty (\u0130GV): 0% with Korean origin proof, 15% without",
            "ko": "\uCD94\uAC00 \uAD00\uC138(\u0130GV): \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59 \uC2DC 0%, \uC5C6\uC73C\uBA74 15%"
          },
          "text": {
            "en": "Korean-origin goods pay no \u0130GV. Without Korean preferential origin proof (e.g. shipped via the EU on an A.TR) the non-preferential \u0130GV of 15% applies. Aluminium cylinder heads are 8409.91.00.00.11 with 7% \u0130GV.",
            "ko": "\uD55C\uAD6D\uC0B0\uC740 \u0130GV\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59 \uC5C6\uC774 \uB4E4\uC5B4\uAC00\uBA74(EU\uB97C \uAC70\uCCD0 A.TR\uB85C \uB4E4\uC5B4\uAC00\uB294 \uACBD\uC6B0 \uB4F1) \uC77C\uBC18\uAD6D \u0130GV 15%\uAC00 \uBD99\uC2B5\uB2C8\uB2E4. \uC54C\uB8E8\uBBF8\uB284 \uC2E4\uB9B0\uB354 \uD5E4\uB4DC\uB294 8409.91.00.00.11, \u0130GV 7%."
          },
          "source": {
            "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
            "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
          }
        }
      ],
      "note": {
        "en": "GT\u0130P 8409.91.00.00.12. Pistons are .12; aluminium cylinder heads .11 (same 2.7% duty).",
        "ko": "GT\u0130P 8409.91.00.00.12. \uD53C\uC2A4\uD1A4\uC740 .12, \uC54C\uB8E8\uBBF8\uB284 \uC2E4\uB9B0\uB354 \uD5E4\uB4DC\uB294 .11 (\uAD00\uC138 2.7%\uB85C \uAC19\uC74C)"
      },
      "source": {
        "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
        "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
      }
    },
    "CA": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Canada\u2013Korea FTA",
      "note": {
        "en": "8409.91.00: MFN free, CKFTA free. Not listed in the steel-derivative surtax order SOR/2025-267.",
        "ko": "8409.91.00: MFN \uBB34\uC138, \uD55C-\uCE90\uB098\uB2E4 FTA \uBB34\uC138. \uCCA0\uAC15 \uD30C\uC0DD\uD488 \uCD94\uAC00\uC138(SOR/2025-267) \uB300\uC0C1 \uC138\uBC88 \uC544\uB2D8."
      },
      "source": {
        "title": "CBSA Customs Tariff T2026-3 (read 2026-12-06), Ch.84",
        "url": "https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/2026/html/03/ch84-eng.html"
      }
    },
    "JP": {
      "mfn": 0,
      "pref": 0,
      "prefName": "RCEP",
      "note": {
        "en": "8409.91.010 (for motor vehicles).",
        "ko": "8409.91.010 (\uC790\uB3D9\uCC28\uC6A9)"
      },
      "source": {
        "title": "Japan Customs: Tariff Schedule as of 2026-12-03, Ch.84",
        "url": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_84.htm"
      }
    },
    "TH": {
      "mfn": 10,
      "note": {
        "en": "8409.91.46: pistons OD 50-155 mm for Chapter 87 vehicles (not 87.01/87.11). No ASEAN\u2013Korea (AK1) rate exists for this line in the database. A RCEP row (code R3C/R3D) shows 5% for 2026, but which RCEP partner that code covers was not confirmed, so it is not used.",
        "ko": "8409.91.46 (\uC678\uACBD 50~155mm \uC790\uB3D9\uCC28\uC6A9 \uD53C\uC2A4\uD1A4). \uD55C-\uC544\uC138\uC548 FTA \uC138\uC728\uC774 DB\uC5D0 \uC5C6\uC74C(\uC81C\uC678 \uD488\uBAA9). RCEP \uCF54\uB4DC R3C/R3D 5% \uC904\uC774 \uC788\uC73C\uB098 \uD55C\uAD6D \uC801\uC6A9 \uC5EC\uBD80\uB97C \uD655\uC778\uD558\uC9C0 \uBABB\uD574 \uC4F0\uC9C0 \uC54A\uC74C"
      },
      "source": {
        "title": "Thai Customs Integrated Tariff Database 8409.91.46 (2026-12-06; block 000 = MoF notice s.12, AK1 = ASEAN\u2013Korea)",
        "url": "http://itd.customs.go.th/igtf/viewerImportTariff.do"
      },
      "pref": null,
      "prefName": null
    },
    "MX": {
      "mfn": 5,
      "note": {
        "en": "8409.91.05: aluminium pistons OD 58-140 mm (not tractor): 5%. Cylinder heads/other parts would be 8409.91.99, exempt. Mexico has no FTA with Korea, so the general LIGIE rate applies.",
        "ko": "8409.91.05 (\uC54C\uB8E8\uBBF8\uB284 \uD53C\uC2A4\uD1A4 \uC678\uACBD 58~140mm): 5%. \uC2E4\uB9B0\uB354 \uD5E4\uB4DC \uB4F1\uC740 8409.91.99 \uBA74\uC138. \uBA55\uC2DC\uCF54\uB294 \uD55C\uAD6D\uACFC FTA\uAC00 \uC5C6\uC5B4 \uC77C\uBC18 \uC138\uC728\uC774 \uBD99\uC2B5\uB2C8\uB2E4."
      },
      "source": {
        "title": "DOF 2022-06-07: LIGIE (Tarifa); all 17 later LIGIE decrees to DOF 2026-12-04 checked (none changes this fraction)",
        "url": "https://dof.gob.mx/2022/SEECO/SEECO_070622.pdf"
      },
      "pref": null,
      "prefName": null
    },
    "CN": {
      "mfn": 5,
      "pref": 0,
      "prefName": "China\u2013Korea FTA",
      "note": {
        "en": "China line 8409.9199. MFN 5%, China\u2013Korea FTA 0% (RCEP Korea 2.5%). Marine-engine parts 8409.9110 (6%) and EFI units 8409.9191 (5%, FTA 1%) differ; electronic throttle bodies have a 3% provisional rate. Import VAT 13%.",
        "ko": "\uC911\uAD6D \uC138\uBC88 8409.9199. \uC77C\uBC18 5%, \uD55C-\uC911 FTA 0% (RCEP \uD55C\uAD6D 2.5%). \uC120\uBC15 \uC5D4\uC9C4\uC6A9 8409.9110(6%), \uC804\uC790\uC2DD \uC5F0\uB8CC\uBD84\uC0AC\uC7A5\uCE58 8409.9191(5%, FTA 1%)\uC740 \uB530\uB85C. \uC804\uC790 \uC2A4\uB85C\uD2C0\uC740 \uC7A0\uC815\uC138\uC728 3%. \uC218\uC785 \uBD80\uAC00\uC138 13%"
      },
      "source": {
        "title": "\u4E2D\u56FD \u8D22\u653F\u90E8 \u8FDB\u51FA\u53E3\u7A0E\u5219(2026) \xB7 2026\u5E74\u5173\u7A0E\u8C03\u6574\u65B9\u6848 \u9644\u4EF61\xB76 (\u7A0E\u59D4\u4F1A\u516C\u544A2025\u5E74\u7B2C11\u53F7)",
        "url": "https://gss.mof.gov.cn/gzdt/zhengcefabu/202512/t20251231_3981044.htm"
      }
    },
    "TW": {
      "mfn": 15,
      "note": {
        "en": "CCC 8409.91.90.90-3, Column 1 15% (Korea has no FTA with Taiwan). Pistons and other petrol-engine parts. Cylinder heads (8409.91.70.10-4) are 0%; cylinder blocks 11.5%. No Taiwan anti-dumping duty on this Korean product. Trade promotion fee 0.04%, business tax 5%.",
        "ko": "CCC 8409.91.90.90-3, \uC81C1\uB780 15% (\uD55C\uAD6D-\uB300\uB9CC FTA \uC5C6\uC74C). \uD53C\uC2A4\uD1A4 \uB4F1 \uAC00\uC194\uB9B0 \uC5D4\uC9C4 \uBD80\uD488. \uC2E4\uB9B0\uB354 \uD5E4\uB4DC(8409.91.70.10-4)\uB294 0%, \uC2E4\uB9B0\uB354 \uBE14\uB85D 11.5%. \uB300\uB9CC\uC758 \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uCD94\uC9C4\uBB34\uC5ED\uC11C\uBE44\uC2A4\uBE44 0.04%, \uC601\uC5C5\uC138 5%"
      },
      "source": {
        "title": "\u8CA1\u653F\u90E8\u95DC\u52D9\u7F72 \u6D77\u95DC\u9032\u53E3\u7A05\u5247 112\u5E74\u7248\u5408\u8A02\u672C + \u4FEE\u6B63 112.11.29\xB7113.8.14\xB7114.6.4\xB7115.1.28 (checked 2026-12-06)",
        "url": "https://law-out.mof.gov.tw/LawContent.aspx?id=FL006328"
      },
      "pref": null,
      "prefName": null
    },
    "IN": {
      "mfn": 15,
      "extra": [
        {
          "id": "sws",
          "ofDuty": 10,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Social Welfare Surcharge (10% of the duty paid)",
            "ko": "\uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138 (\uB0B8 \uAE30\uBCF8\uAD00\uC138\uC758 10%)"
          },
          "source": {
            "title": "CBIC Customs Tariff 8409 91 12 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
            "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
          }
        }
      ],
      "note": {
        "en": "8409 91 12 (pistons; petrol car engine parts 8409 91 91): basic duty 15%. No India\u2013Korea CEPA concession for this line; Social Welfare Surcharge 10% of the duty applies. IGST 18% on value + duties (input credit for registered buyers). The 7.5% rate of Notfn 45/2025 S.No.250 excludes parts for car/truck/motorcycle engines, so 15% applies. CEPA table has no 8409.91 entry.",
        "ko": "8409 91 12 (pistons; petrol car engine parts 8409 91 91): \uAE30\uBCF8\uAD00\uC138 15%. \uD55C-\uC778\uB3C4 CEPA \uC591\uD5C8 \uC5C6\uC74C. \uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138(\uAD00\uC138\uC758 10%) \uBD99\uC74C. IGST 18%(\uACFC\uC138\uAC00\uACA9+\uAD00\uC138, \uB4F1\uB85D \uC0AC\uC5C5\uC790\uB294 \uACF5\uC81C). \uC2E4\uD6A8\uC138\uC728 \uACE0\uC2DC 45/2025 S.No.250\uC758 7.5%\uB294 \uC790\uB3D9\uCC28\xB7\uD2B8\uB7ED\xB7\uC774\uB95C\uCC28 \uC5D4\uC9C4 \uBD80\uD488\uC744 \uBE7C\uBBC0\uB85C 15%. CEPA \uC591\uD5C8\uD45C\uC5D0 8409.91 \uC5C6\uC74C"
      },
      "source": {
        "title": "CBIC Customs Tariff 8409 91 12 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
        "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
      },
      "pref": null,
      "prefName": null
    },
    "VN": {
      "mfn": 10,
      "pref": 10,
      "prefName": "Korea\u2013Vietnam FTA",
      "note": {
        "en": 'Line 8409.91.46 = pistons 50\u2013155 mm OD for car petrol engines ("other vehicles of Ch.87"). No FTA saving: Korea\u2013Vietnam FTA keeps 10% (= MFN), ASEAN\u2013Korea FTA is 16% (higher than MFN), RCEP excludes this line. Cylinder heads 8409.91.45 are 0% under the Korea\u2013Vietnam FTA (MFN 10%); pistons outside 50\u2013155 mm 8409.91.47 also 0%. 2026 rates for Korean origin: Korea\u2013Vietnam FTA 10% (ASEAN\u2013Korea FTA 16%, RCEP excluded). VAT 8% until 2026-12-31 (Decree 174/2025), 10% from 2027. No Vietnamese anti-dumping or safeguard measure on this product from Korea (trav.gov.vn case list, 2026-12-06).',
        "ko": "\uC2B9\uC6A9\uCC28 \uAC00\uC194\uB9B0 \uD53C\uC2A4\uD1A4(\uC9C0\uB984 50~155mm)\uC740 8409.91.46. \uD55C-\uBCA0\uD2B8\uB0A8 FTA\uB3C4 10%\uB85C \uC77C\uBC18\uACFC \uAC19\uC544 \uC808\uAC10 \uC5C6\uC74C(\uD55C-\uC544\uC138\uC548 16%, RCEP \uC81C\uC678). \uC2E4\uB9B0\uB354 \uD5E4\uB4DC 8409.91.45\uB294 \uD55C-\uBCA0\uD2B8\uB0A8 FTA 0%. 2026\uB144 \uD55C\uAD6D\uC0B0: \uD55C-\uBCA0\uD2B8\uB0A8 FTA 10% (\uD55C-\uC544\uC138\uC548 16%, RCEP \uC81C\uC678). \uBD80\uAC00\uC138\uB294 2026-12-31\uAE4C\uC9C0 8%(\uC2DC\uD589\uB839 174/2025), 2027\uB144\uBD80\uD130 10%. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C"
      },
      "source": {
        "title": "Ngh\u1ECB \u0111\u1ECBnh 26/2023/N\u0110-CP Ph\u1EE5 l\u1EE5c II 8409.91.46 (amendments 144/2024, 73/2025, 108/2025, 199/2025 checked: line not amended) \xB7 VKFTA Ngh\u1ECB \u0111\u1ECBnh 125/2022/N\u0110-CP \xB7 AKFTA/RCEP-Korea 2026 via MOIT VNTR (2026-12-06)",
        "url": "https://vntr.moit.gov.vn/search?t=good&id=84099146&v=84099146&country%5B%5D=66"
      }
    },
    "ID": {
      "mfn": 0,
      "pref": 0,
      "prefName": "IK-CEPA",
      "note": {
        "en": "8409.91.46: MFN 0%. IK-CEPA 0%, AKFTA 0%, RCEP 0% (2026). VAT 12% on 11/12 of value = 11% effective. No anti-dumping or safeguard duty. No border import restriction listed. Pistons 50\u2013155 mm for Chapter 87 vehicles. MFN is already 0.",
        "ko": "8409.91.46: \uC77C\uBC18 0%. IK-CEPA 0%, \uD55C-\uC544\uC138\uC548 0%, RCEP 0% (2026\uB144). \uBD80\uAC00\uC138 12% \xD7 11/12 = \uC2E4\uD6A8 11%. \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C. \uD1B5\uAD00 \uADDC\uC81C \uC5C6\uC74C. \uC790\uB3D9\uCC28\uC6A9 \uD53C\uC2A4\uD1A4 (\uC9C0\uB984 50~155mm). \uC77C\uBC18 \uAD00\uC138\uBD80\uD130 0%"
      },
      "source": {
        "title": "INSW detail-komoditas 8409.91.46 (MFN PMK 50/2026; IK-CEPA PMK 227/2022; AKFTA PMK 45/2022 jo. 152/2023; RCEP-Korea PMK 223/2022 jo. 37/2023; checked 2026-12-06)",
        "url": "https://www.insw.go.id/intr"
      }
    },
    "SA": {
      "mfn": 5,
      "note": {
        "en": "840991100000: duty 5%. No FTA in force with Korea. VAT 15% on value + duty. ZATCA lists a SABER certificate of conformity for this line. No GCC or Saudi anti-dumping measure on this Korean product. Pistons and rings. Cylinder heads are 840991200000 at 7%.",
        "ko": "840991100000: \uAD00\uC138 5%. \uD55C\uAD6D\uACFC \uBC1C\uD6A8\uB41C FTA \uC5C6\uC74C. \uBD80\uAC00\uC138 15% (\uACFC\uC138\uAC00\uACA9+\uAD00\uC138). SABER \uC801\uD569\uC131 \uC778\uC99D\uC11C \uD544\uC694. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC870\uCE58 \uC5C6\uC74C. \uD53C\uC2A4\uD1A4\xB7\uB9C1 \uAE30\uC900. \uC2E4\uB9B0\uB354 \uD5E4\uB4DC\uB294 840991200000, 7%"
      },
      "source": {
        "title": "ZATCA Integrated Customs Tariff 840991100000 (checked 2026-12-06)",
        "url": "https://eservices.zatca.gov.sa/sites/sc/en/tariff/Pages/TariffPages/TariffSearch.aspx"
      },
      "pref": null,
      "prefName": null
    }
  },
  "8409.99": {
    "US": {
      "mfn": 2.5,
      "pref": 0,
      "prefName": "KORUS",
      "extra": [
        {
          "id": "s301fl",
          "allIn": 12.5,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Section 301 forced labor (Korea, all-in 12.5%) \u2013 default",
            "ko": "301\uC870 \uAC15\uC81C\uB178\uB3D9 \uAD00\uC138 (\uD55C\uAD6D\uC0B0 \uD569\uACC4 12.5%) \u2013 \uAE30\uBCF8"
          },
          "source": {
            "title": "FR 2026-15181: Section 301 forced labor, Korea all-in 12.5% from 2026-07-24 (HTSUS 9903.05.71, note 52)",
            "url": "https://www.federalregister.gov/documents/2026/07/28/2026-15181/notice-of-actions-in-section-301-investigations-of-acts-policies-and-practices-of-various-economies"
          },
          "applies": false
        },
        {
          "id": "s232auto",
          "allIn": 15,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Section 232 auto parts, Korea (9903.94.65): all-in 15% if the importer certifies use in US car/light-truck production or repair",
            "ko": "232\uC870 \uC790\uB3D9\uCC28 \uBD80\uD488 \uD55C\uAD6D (9903.94.65): \uC218\uC785\uC790\uAC00 \uBBF8\uAD6D \uB0B4 \uC2B9\uC6A9\uCC28\xB7\uACBD\uD2B8\uB7ED \uC0DD\uC0B0\xB7\uC218\uB9AC\uC6A9\uC774\uB77C\uACE0 \uC2E0\uACE0\uD558\uBA74 \uD569\uACC4 15%"
          },
          "source": {
            "title": "HTSUS ch.99 U.S. note 33(g),(r),(t) + 9903.94.62-.65 (Section 232 auto parts, Korea)",
            "url": "https://hts.usitc.gov/reststop/file?release=currentRelease&filename=Chapter%2099"
          }
        },
        {
          "id": "s232mhdv",
          "rate": 25,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Section 232 medium/heavy-duty vehicle parts (9903.74.09): +25% if the importer certifies use in US medium/heavy truck production or repair",
            "ko": "232\uC870 \uC911\xB7\uB300\uD615 \uD2B8\uB7ED \uBD80\uD488 (9903.74.09): \uC218\uC785\uC790\uAC00 \uBBF8\uAD6D \uB0B4 \uC911\xB7\uB300\uD615 \uD2B8\uB7ED \uC0DD\uC0B0\xB7\uC218\uB9AC\uC6A9\uC774\uB77C\uACE0 \uC2E0\uACE0\uD558\uBA74 25% \uCD94\uAC00"
          },
          "source": {
            "title": "HTSUS ch.99 U.S. note 38(i),(j) + 9903.74.08/.09 (Section 232 medium/heavy-duty vehicle parts)",
            "url": "https://hts.usitc.gov/reststop/file?release=currentRelease&filename=Chapter%2099"
          },
          "applies": false
        }
      ],
      "note": {
        "en": "8409.99.91 is for diesel-engine parts to be installed in vehicles (industrial-engine parts go to 8409.99.99, free, 12.5% all-in); it pays 12.5% all-in via 301, or 15% all-in if certified for US car production/repair, or +25% if certified for US medium/heavy-truck production/repair (note 38(j)). No Korean AD/CVD order. Pending: USTR proposed a Section 301 excess-capacity duty on Korea on 2026-12-03 (comments to 2027-01-05). Not in force; 232 goods would be exempt.",
        "ko": "8409.99.91\uC740 \uCC28\uB7C9\uC5D0 \uC7A5\uCC29\uD560 \uB514\uC824 \uC5D4\uC9C4 \uBD80\uD488(\uC0B0\uC5C5\uC6A9 \uC5D4\uC9C4 \uBD80\uD488\uC740 8409.99.99 \uBB34\uC138, \uD569\uACC4 12.5%). \uAE30\uBCF8\uC740 301\uC870\uB85C \uD569\uACC4 12.5%, \uBBF8\uAD6D \uC790\uB3D9\uCC28 \uC0DD\uC0B0\xB7\uC218\uB9AC\uC6A9 \uC2E0\uACE0 \uC2DC \uD569\uACC4 15%, \uC911\xB7\uB300\uD615 \uD2B8\uB7ED\uC6A9 \uC2E0\uACE0 \uC2DC 25% \uCD94\uAC00. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uB300\uAE30 \uC911: 2026-12-03 \uBBF8\uAD6D\uC774 \uD55C\uAD6D\uC0B0\uC5D0 \uACFC\uC789\uC0DD\uC0B0 301\uC870 \uAD00\uC138\uB97C \uC81C\uC548\uD588\uC2B5\uB2C8\uB2E4(\uC758\uACAC 2027-01-05\uAE4C\uC9C0). \uC544\uC9C1 \uC2DC\uD589 \uC804\uC774\uBA70 232 \uB300\uC0C1\uC740 \uC81C\uC678\uC548\uC785\uB2C8\uB2E4."
      },
      "source": {
        "title": "USITC HTS 8409.99.91 (HTSUS 2026 Rev.23)",
        "url": "https://hts.usitc.gov/search?query=8409.99.91"
      }
    },
    "DE": {
      "mfn": 2.7,
      "pref": 0,
      "prefName": "EU\u2013Korea FTA",
      "note": {
        "en": "Pistons and liners share line 8409 99 00 90. FTA 0%.",
        "ko": "\uD53C\uC2A4\uD1A4\xB7\uB77C\uC774\uB108 \uBAA8\uB450 8409 99 00 90. FTA 0%"
      },
      "source": {
        "title": "EU TARIC / Access2Markets 8409990090 origin KR (2026-12-06)",
        "url": "https://ec.europa.eu/taxation_customs/dds2/taric/measures.jsp?Lang=en&SimDate=20261206&Area=KR&Taric=8409990090&LangDescr=en"
      }
    },
    "GB": {
      "mfn": 2,
      "pref": 0,
      "prefName": "UK\u2013Korea FTA",
      "note": {
        "en": "Line 8409990090. UK\u2013Korea FTA 0% instead of 2%. No UK trade remedy on this line.",
        "ko": "\uC138\uBC88 8409990090. \uC601\uAD6D-\uD55C\uAD6D FTA\uB85C 2% \uB300\uC2E0 0%. \uC774 \uC138\uBC88\uC5D0 \uC601\uAD6D \uBB34\uC5ED\uAD6C\uC81C \uC870\uCE58 \uC5C6\uC74C"
      },
      "source": {
        "title": "UK Trade Tariff 8409990090 (2026-12-06)",
        "url": "https://www.trade-tariff.service.gov.uk/commodities/8409990090"
      }
    },
    "TR": {
      "mfn": 2.7,
      "pref": 0,
      "prefName": "Korea\u2013T\xFCrkiye FTA",
      "alerts": [
        {
          "id": "tr-igv",
          "name": {
            "en": "Additional duty (\u0130GV): 0% with Korean origin proof, 15% without",
            "ko": "\uCD94\uAC00 \uAD00\uC138(\u0130GV): \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59 \uC2DC 0%, \uC5C6\uC73C\uBA74 15%"
          },
          "text": {
            "en": "Korean-origin goods pay no \u0130GV. Without Korean preferential origin proof (e.g. shipped via the EU on an A.TR) the non-preferential \u0130GV of 15% applies. Cylinder liners are 8409.99.00.00.14 with 7% \u0130GV.",
            "ko": "\uD55C\uAD6D\uC0B0\uC740 \u0130GV\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59 \uC5C6\uC774 \uB4E4\uC5B4\uAC00\uBA74(EU\uB97C \uAC70\uCCD0 A.TR\uB85C \uB4E4\uC5B4\uAC00\uB294 \uACBD\uC6B0 \uB4F1) \uC77C\uBC18\uAD6D \u0130GV 15%\uAC00 \uBD99\uC2B5\uB2C8\uB2E4. \uC2E4\uB9B0\uB354 \uB77C\uC774\uB108\uB294 8409.99.00.00.14, \u0130GV 7%."
          },
          "source": {
            "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
            "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
          }
        }
      ],
      "note": {
        "en": "GT\u0130P 8409.99.00.00.12. Pistons are .12; cylinder liners .14 (same 2.7% duty).",
        "ko": "GT\u0130P 8409.99.00.00.12. \uD53C\uC2A4\uD1A4\uC740 .12, \uC2E4\uB9B0\uB354 \uB77C\uC774\uB108\uB294 .14 (\uAD00\uC138 2.7%\uB85C \uAC19\uC74C)"
      },
      "source": {
        "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
        "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
      }
    },
    "CA": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Canada\u2013Korea FTA",
      "note": {
        "en": "8409.99.00: MFN free, CKFTA free. Not listed in the steel-derivative surtax order SOR/2025-267.",
        "ko": "8409.99.00: MFN \uBB34\uC138, \uD55C-\uCE90\uB098\uB2E4 FTA \uBB34\uC138. \uCCA0\uAC15 \uD30C\uC0DD\uD488 \uCD94\uAC00\uC138(SOR/2025-267) \uB300\uC0C1 \uC138\uBC88 \uC544\uB2D8."
      },
      "source": {
        "title": "CBSA Customs Tariff T2026-3 (read 2026-12-06), Ch.84",
        "url": "https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/2026/html/03/ch84-eng.html"
      }
    },
    "JP": {
      "mfn": 0,
      "pref": 0,
      "prefName": "RCEP",
      "note": {
        "en": "8409.99.010 (for motor vehicles); 090 for other engines is also free.",
        "ko": "8409.99.010 (\uC790\uB3D9\uCC28\uC6A9). 090\uB3C4 \uBB34\uC138"
      },
      "source": {
        "title": "Japan Customs: Tariff Schedule as of 2026-12-03, Ch.84",
        "url": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_84.htm"
      }
    },
    "TH": {
      "mfn": 10,
      "note": {
        "en": "8409.99.46: diesel pistons OD 50-155 mm for Chapter 87 vehicles. No ASEAN\u2013Korea (AK1) rate exists for this line; no RCEP row either.",
        "ko": "8409.99.46 (\uC678\uACBD 50~155mm \uC790\uB3D9\uCC28\uC6A9 \uB514\uC824 \uD53C\uC2A4\uD1A4). \uD55C-\uC544\uC138\uC548 FTA \uC138\uC728 \uC5C6\uC74C(\uC81C\uC678 \uD488\uBAA9), RCEP \uC904\uB3C4 \uC5C6\uC74C"
      },
      "source": {
        "title": "Thai Customs Integrated Tariff Database 8409.99.46 (2026-12-06; block 000 = MoF notice s.12, AK1 = ASEAN\u2013Korea)",
        "url": "http://itd.customs.go.th/igtf/viewerImportTariff.do"
      },
      "pref": null,
      "prefName": null
    },
    "MX": {
      "mfn": 0,
      "note": {
        "en": "8409.99.02: aluminium pistons OD 58-140 mm: exempt; liners/rings 8409.99.03 also exempt. Not in the 2026-01-01 increase (which hit 8409.99.01/.04/.05/.08-.14 at 25%). Mexico has no FTA with Korea, so the general LIGIE rate applies.",
        "ko": "8409.99.02 (\uC54C\uB8E8\uBBF8\uB284 \uD53C\uC2A4\uD1A4 58~140mm): \uBA74\uC138. \uB77C\uC774\uB108 .03\uB3C4 \uBA74\uC138. 2026-01-01 \uC778\uC0C1(.01\xB7.04 \uB4F1 25%) \uB300\uC0C1 \uC544\uB2D8. \uBA55\uC2DC\uCF54\uB294 \uD55C\uAD6D\uACFC FTA\uAC00 \uC5C6\uC5B4 \uC77C\uBC18 \uC138\uC728\uC774 \uBD99\uC2B5\uB2C8\uB2E4."
      },
      "source": {
        "title": "DOF 2022-06-07: LIGIE (Tarifa); all 17 later LIGIE decrees to DOF 2026-12-04 checked (none changes this fraction)",
        "url": "https://dof.gob.mx/2022/SEECO/SEECO_070622.pdf"
      },
      "pref": null,
      "prefName": null
    },
    "CN": {
      "mfn": 8,
      "pref": 1.6,
      "prefName": "China\u2013Korea FTA",
      "note": {
        "en": "China line 8409.9999. MFN 8%, China\u2013Korea FTA 1.6% (RCEP Korea 5.6%). Parts for engines of 132.39 kW (180 hp) and over are 8409.9991: MFN 2%, FTA 0%. Electronic diesel injection parts have a 5% provisional rate. Import VAT 13%.",
        "ko": "\uC911\uAD6D \uC138\uBC88 8409.9999. \uC77C\uBC18 8%, \uD55C-\uC911 FTA 1.6% (RCEP \uD55C\uAD6D 5.6%). 132.39kW(180\uB9C8\uB825) \uC774\uC0C1 \uC5D4\uC9C4\uC6A9\uC740 8409.9991: \uC77C\uBC18 2%, FTA 0%. \uC804\uC790\uC2DD \uB514\uC824 \uBD84\uC0AC\uC7A5\uCE58 \uBD80\uD488\uC740 \uC7A0\uC815\uC138\uC728 5%. \uC218\uC785 \uBD80\uAC00\uC138 13%"
      },
      "source": {
        "title": "\u4E2D\u56FD \u8D22\u653F\u90E8 \u8FDB\u51FA\u53E3\u7A0E\u5219(2026) \xB7 2026\u5E74\u5173\u7A0E\u8C03\u6574\u65B9\u6848 \u9644\u4EF61\xB76 (\u7A0E\u59D4\u4F1A\u516C\u544A2025\u5E74\u7B2C11\u53F7)",
        "url": "https://gss.mof.gov.cn/gzdt/zhengcefabu/202512/t20251231_3981044.htm"
      }
    },
    "TW": {
      "mfn": 5,
      "note": {
        "en": "CCC 8409.99.90.00-4, Column 1 5% (Korea has no FTA with Taiwan). No Taiwan anti-dumping duty on this Korean product. Trade promotion fee 0.04%, business tax 5%.",
        "ko": "CCC 8409.99.90.00-4, \uC81C1\uB780 5% (\uD55C\uAD6D-\uB300\uB9CC FTA \uC5C6\uC74C). \uB300\uB9CC\uC758 \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uCD94\uC9C4\uBB34\uC5ED\uC11C\uBE44\uC2A4\uBE44 0.04%, \uC601\uC5C5\uC138 5%"
      },
      "source": {
        "title": "\u8CA1\u653F\u90E8\u95DC\u52D9\u7F72 \u6D77\u95DC\u9032\u53E3\u7A05\u5247 112\u5E74\u7248\u5408\u8A02\u672C + \u4FEE\u6B63 112.11.29\xB7113.8.14\xB7114.6.4\xB7115.1.28 (checked 2026-12-06)",
        "url": "https://law-out.mof.gov.tw/LawContent.aspx?id=FL006328"
      },
      "pref": null,
      "prefName": null
    },
    "IN": {
      "mfn": 15,
      "pref": 5,
      "prefName": "India\u2013Korea CEPA",
      "extra": [
        {
          "id": "sws",
          "ofDuty": 10,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Social Welfare Surcharge (10% of the duty paid)",
            "ko": "\uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138 (\uB0B8 \uAE30\uBCF8\uAD00\uC138\uC758 10%)"
          },
          "source": {
            "title": "CBIC Customs Tariff 8409 99 12 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
            "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
          }
        }
      ],
      "note": {
        "en": "8409 99 12 (pistons; liners 8409 99 90): basic duty 15%. India\u2013Korea CEPA 5% with certificate of origin; Social Welfare Surcharge 10% of the duty paid. IGST 18% on value + duties (input credit for registered buyers). 15% for vehicle diesel engine parts. Parts for industrial/stationary diesel engines get 7.5% (Notfn 45/2025 S.No.250). CEPA 5% either way.",
        "ko": "8409 99 12 (pistons; liners 8409 99 90): \uAE30\uBCF8\uAD00\uC138 15%. \uD55C-\uC778\uB3C4 CEPA 5% (\uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C \uD544\uC694). \uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138\uB294 \uB0B8 \uAD00\uC138\uC758 10%. IGST 18%(\uACFC\uC138\uAC00\uACA9+\uAD00\uC138, \uB4F1\uB85D \uC0AC\uC5C5\uC790\uB294 \uACF5\uC81C). \uCC28\uB7C9\uC6A9 \uB514\uC824 \uC5D4\uC9C4 \uBD80\uD488 15%. \uC0B0\uC5C5\uC6A9\xB7\uACE0\uC815\uC2DD \uC5D4\uC9C4 \uBD80\uD488\uC740 7.5% (\uACE0\uC2DC 45/2025 S.No.250). CEPA\uB294 \uC5B4\uB290 \uCABD\uC774\uB4E0 5%"
      },
      "source": {
        "title": "CBIC Customs Tariff 8409 99 12 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
        "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
      }
    },
    "VN": {
      "mfn": 10,
      "pref": 10,
      "prefName": "Korea\u2013Vietnam FTA",
      "note": {
        "en": "Line 8409.99.46 = diesel pistons 50\u2013155 mm OD for vehicle engines. Korea\u2013Vietnam FTA stays 10% (= MFN) and ASEAN\u2013Korea FTA is 16%, but RCEP (Korea) is 0% in 2026 \u2014 use an RCEP certificate of origin. Liners 8409.99.43: Korea\u2013Vietnam FTA 0%. Industrial/marine diesel parts use other 8409.99 lines. 2026 rates for Korean origin: Korea\u2013Vietnam FTA 10% (ASEAN\u2013Korea FTA 16%, RCEP 0%). VAT 8% until 2026-12-31 (Decree 174/2025), 10% from 2027. No Vietnamese anti-dumping or safeguard measure on this product from Korea (trav.gov.vn case list, 2026-12-06).",
        "ko": "\uCC28\uB7C9\uC6A9 \uB514\uC824 \uD53C\uC2A4\uD1A4(50~155mm)\uC740 8409.99.46. \uD55C-\uBCA0\uD2B8\uB0A8 FTA 10%(\uC77C\uBC18\uACFC \uAC19\uC74C)\uC9C0\uB9CC RCEP\uC740 0% \u2014 RCEP \uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C\uB97C \uC4F0\uC138\uC694. \uC2E4\uB9B0\uB354 \uB77C\uC774\uB108 8409.99.43\uC740 \uD55C-\uBCA0\uD2B8\uB0A8 FTA 0%. \uC0B0\uC5C5\xB7\uC120\uBC15\uC6A9 \uC5D4\uC9C4 \uBD80\uD488\uC740 \uB2E4\uB978 \uC904. 2026\uB144 \uD55C\uAD6D\uC0B0: \uD55C-\uBCA0\uD2B8\uB0A8 FTA 10% (\uD55C-\uC544\uC138\uC548 16%, RCEP 0%). \uBD80\uAC00\uC138\uB294 2026-12-31\uAE4C\uC9C0 8%(\uC2DC\uD589\uB839 174/2025), 2027\uB144\uBD80\uD130 10%. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C"
      },
      "source": {
        "title": "Ngh\u1ECB \u0111\u1ECBnh 26/2023/N\u0110-CP Ph\u1EE5 l\u1EE5c II 8409.99.46 (amendments 144/2024, 73/2025, 108/2025, 199/2025 checked: line not amended) \xB7 VKFTA Ngh\u1ECB \u0111\u1ECBnh 125/2022/N\u0110-CP \xB7 AKFTA/RCEP-Korea 2026 via MOIT VNTR (2026-12-06)",
        "url": "https://vntr.moit.gov.vn/search?t=good&id=84099946&v=84099946&country%5B%5D=66"
      }
    },
    "ID": {
      "mfn": 0,
      "pref": 0,
      "prefName": "IK-CEPA",
      "note": {
        "en": "8409.99.46: MFN 0%. IK-CEPA 0%, AKFTA 0%, RCEP 0% (2026). VAT 12% on 11/12 of value = 11% effective. No anti-dumping or safeguard duty. No border import restriction listed. Diesel pistons 50\u2013155 mm for Chapter 87 vehicles. MFN is already 0.",
        "ko": "8409.99.46: \uC77C\uBC18 0%. IK-CEPA 0%, \uD55C-\uC544\uC138\uC548 0%, RCEP 0% (2026\uB144). \uBD80\uAC00\uC138 12% \xD7 11/12 = \uC2E4\uD6A8 11%. \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C. \uD1B5\uAD00 \uADDC\uC81C \uC5C6\uC74C. \uC790\uB3D9\uCC28\uC6A9 \uB514\uC824 \uD53C\uC2A4\uD1A4 (\uC9C0\uB984 50~155mm). \uC77C\uBC18 \uAD00\uC138\uBD80\uD130 0%"
      },
      "source": {
        "title": "INSW detail-komoditas 8409.99.46 (MFN PMK 50/2026; IK-CEPA PMK 227/2022; AKFTA PMK 45/2022 jo. 152/2023; RCEP-Korea PMK 223/2022 jo. 37/2023; checked 2026-12-06)",
        "url": "https://www.insw.go.id/intr"
      }
    },
    "SA": {
      "mfn": 5,
      "note": {
        "en": "840999000001: duty 5%. No FTA in force with Korea. VAT 15% on value + duty. ZATCA lists a SABER certificate of conformity for this line. No GCC or Saudi anti-dumping measure on this Korean product. Pistons; liners/cylinders 840999000002, other parts 840999009999, all 5%.",
        "ko": "840999000001: \uAD00\uC138 5%. \uD55C\uAD6D\uACFC \uBC1C\uD6A8\uB41C FTA \uC5C6\uC74C. \uBD80\uAC00\uC138 15% (\uACFC\uC138\uAC00\uACA9+\uAD00\uC138). SABER \uC801\uD569\uC131 \uC778\uC99D\uC11C \uD544\uC694. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC870\uCE58 \uC5C6\uC74C. \uD53C\uC2A4\uD1A4 \uAE30\uC900. \uC2E4\uB9B0\uB354 840999000002, \uAE30\uD0C0 \uBD80\uD488 840999009999 \uBAA8\uB450 5%"
      },
      "source": {
        "title": "ZATCA Integrated Customs Tariff 840999000001 (checked 2026-12-06)",
        "url": "https://eservices.zatca.gov.sa/sites/sc/en/tariff/Pages/TariffPages/TariffSearch.aspx"
      },
      "pref": null,
      "prefName": null
    }
  },
  "8511.90": {
    "US": {
      "mfn": 2.5,
      "pref": 0,
      "prefName": "KORUS",
      "extra": [
        {
          "id": "s232auto",
          "allIn": 15,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Section 232 auto parts, Korea (9903.94.63): all-in 15% for parts of cars/light trucks",
            "ko": "232\uC870 \uC790\uB3D9\uCC28 \uBD80\uD488 \uD55C\uAD6D (9903.94.63): \uC2B9\uC6A9\uCC28\xB7\uACBD\uD2B8\uB7ED \uBD80\uD488\uC774\uBA74 \uD569\uACC4 15%"
          },
          "source": {
            "title": "HTSUS ch.99 U.S. note 33(g),(r),(t) + 9903.94.62-.65 (Section 232 auto parts, Korea)",
            "url": "https://hts.usitc.gov/reststop/file?release=currentRelease&filename=Chapter%2099"
          }
        },
        {
          "id": "s232mhdv",
          "rate": 25,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Section 232 medium/heavy-duty vehicle parts (9903.74.08): +25% if a part of a medium/heavy truck",
            "ko": "232\uC870 \uC911\xB7\uB300\uD615 \uD2B8\uB7ED \uBD80\uD488 (9903.74.08): \uC911\xB7\uB300\uD615 \uD2B8\uB7ED \uBD80\uD488\uC774\uBA74 25% \uCD94\uAC00"
          },
          "source": {
            "title": "HTSUS ch.99 U.S. note 38(i),(j) + 9903.74.08/.09 (Section 232 medium/heavy-duty vehicle parts)",
            "url": "https://hts.usitc.gov/reststop/file?release=currentRelease&filename=Chapter%2099"
          },
          "applies": false
        }
      ],
      "note": {
        "en": "8511.90.60 (parts of starters, alternators, etc.; 8511.90.20/.40 are only regulator parts) is on the auto-parts list (.6020/.6040), so Korean parts for cars pay 15% all-in with no 301; as medium/heavy-truck parts the truck-parts 232 adds 25%. No Korean AD/CVD order. Pending: USTR proposed a Section 301 excess-capacity duty on Korea on 2026-12-03 (comments to 2027-01-05). Not in force; 232 goods would be exempt.",
        "ko": "8511.90.60(\uC2DC\uB3D9\uAE30\xB7\uBC1C\uC804\uAE30 \uBD80\uD488, .20/.40\uC740 \uC804\uC555\uC870\uC815\uAE30 \uBD80\uD488\uB9CC)\uC740 \uC790\uB3D9\uCC28 \uBD80\uD488 \uBAA9\uB85D\uC5D0 \uC788\uC5B4 \uC2B9\uC6A9\uCC28\uC6A9 \uD55C\uAD6D\uC0B0\uC740 \uD569\uACC4 15%(301\uC870 \uC5C6\uC74C). \uC911\xB7\uB300\uD615 \uD2B8\uB7ED\uC6A9\uC774\uBA74 25% \uCD94\uAC00. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uB300\uAE30 \uC911: 2026-12-03 \uBBF8\uAD6D\uC774 \uD55C\uAD6D\uC0B0\uC5D0 \uACFC\uC789\uC0DD\uC0B0 301\uC870 \uAD00\uC138\uB97C \uC81C\uC548\uD588\uC2B5\uB2C8\uB2E4(\uC758\uACAC 2027-01-05\uAE4C\uC9C0). \uC544\uC9C1 \uC2DC\uD589 \uC804\uC774\uBA70 232 \uB300\uC0C1\uC740 \uC81C\uC678\uC548\uC785\uB2C8\uB2E4."
      },
      "source": {
        "title": "USITC HTS 8511.90.60 (HTSUS 2026 Rev.23)",
        "url": "https://hts.usitc.gov/search?query=8511.90.60"
      }
    },
    "DE": {
      "mfn": 3.2,
      "pref": 0,
      "prefName": "EU\u2013Korea FTA",
      "note": {
        "en": "Line 8511900090. FTA 0% instead of 3.2%.",
        "ko": "\uC138\uBC88 8511900090. 3.2% \uB300\uC2E0 FTA 0%"
      },
      "source": {
        "title": "EU TARIC / Access2Markets 8511900090 origin KR (2026-12-06)",
        "url": "https://ec.europa.eu/taxation_customs/dds2/taric/measures.jsp?Lang=en&SimDate=20261206&Area=KR&Taric=8511900090&LangDescr=en"
      }
    },
    "GB": {
      "mfn": 2,
      "pref": 0,
      "prefName": "UK\u2013Korea FTA",
      "note": {
        "en": "Line 8511900090. UK\u2013Korea FTA 0% instead of 2%. No UK trade remedy on this line.",
        "ko": "\uC138\uBC88 8511900090. \uC601\uAD6D-\uD55C\uAD6D FTA\uB85C 2% \uB300\uC2E0 0%. \uC774 \uC138\uBC88\uC5D0 \uC601\uAD6D \uBB34\uC5ED\uAD6C\uC81C \uC870\uCE58 \uC5C6\uC74C"
      },
      "source": {
        "title": "UK Trade Tariff 8511900090 (2026-12-06)",
        "url": "https://www.trade-tariff.service.gov.uk/commodities/8511900090"
      }
    },
    "TR": {
      "mfn": 3.2,
      "pref": 0,
      "prefName": "Korea\u2013T\xFCrkiye FTA",
      "alerts": [
        {
          "id": "tr-igv",
          "name": {
            "en": "No additional duty (\u0130GV) on this line",
            "ko": "\uC774 \uC138\uBC88\uC740 \uCD94\uAC00 \uAD00\uC138(\u0130GV) \uC5C6\uC74C"
          },
          "text": {
            "en": "This GT\u0130P is not listed in \u0130GV Decree Annex 1, so no \u0130GV applies even without Korean origin proof.",
            "ko": "\uC774 GT\u0130P\uC740 \u0130GV \uACB0\uC815 \uBD80\uC18D\uC11C 1\uC5D0 \uC5C6\uC5B4 \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59\uC774 \uC5C6\uC5B4\uB3C4 \u0130GV\uAC00 \uBD99\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4."
          },
          "source": {
            "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
            "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
          }
        }
      ],
      "note": {
        "en": "GT\u0130P 8511.90.00.00.00. One national line for parts of ignition/starting equipment.",
        "ko": "GT\u0130P 8511.90.00.00.00. \uC810\uD654\xB7\uC2DC\uB3D9 \uC7A5\uCE58 \uBD80\uD488\uC740 \uC138\uBC88 \uD558\uB098"
      },
      "source": {
        "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
        "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
      }
    },
    "CA": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Canada\u2013Korea FTA",
      "note": {
        "en": "8511.90.00: MFN free, CKFTA free. Not listed in the steel-derivative surtax order SOR/2025-267.",
        "ko": "8511.90.00: MFN \uBB34\uC138, \uD55C-\uCE90\uB098\uB2E4 FTA \uBB34\uC138. \uCCA0\uAC15 \uD30C\uC0DD\uD488 \uCD94\uAC00\uC138(SOR/2025-267) \uB300\uC0C1 \uC138\uBC88 \uC544\uB2D8."
      },
      "source": {
        "title": "CBSA Customs Tariff T2026-3 (read 2026-12-06), Ch.85",
        "url": "https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/2026/html/03/ch85-eng.html"
      }
    },
    "JP": {
      "mfn": 0,
      "pref": 0,
      "prefName": "RCEP",
      "note": {
        "en": "8511.90.010 (parts of generators or starter motors).",
        "ko": "8511.90.010 (\uBC1C\uC804\uAE30\xB7\uC2DC\uB3D9 \uC804\uB3D9\uAE30 \uBD80\uBD84\uD488)"
      },
      "source": {
        "title": "Japan Customs: Tariff Schedule as of 2026-12-03, Ch.85",
        "url": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_85.htm"
      }
    },
    "TH": {
      "mfn": 10,
      "pref": 0,
      "prefName": "ASEAN\u2013Korea FTA",
      "note": {
        "en": "8511.90.20 (for motor-vehicle engines): 10%; free only for spark-plug parts with metal cores.",
        "ko": "8511.90.20 (\uC790\uB3D9\uCC28 \uC5D4\uC9C4\uC6A9): 10%. \uAE08\uC18D \uC2EC \uC810\uD654\uD50C\uB7EC\uADF8 \uBD80\uD488\uB9CC \uBB34\uC138"
      },
      "source": {
        "title": "Thai Customs Integrated Tariff Database 8511.90.20 (2026-12-06; block 000 = MoF notice s.12, AK1 = ASEAN\u2013Korea)",
        "url": "http://itd.customs.go.th/igtf/viewerImportTariff.do"
      }
    },
    "MX": {
      "mfn": 0,
      "note": {
        "en": "8511.90.06: exempt. Mexico has no FTA with Korea, so the general LIGIE rate applies.",
        "ko": "8511.90.06: \uBA74\uC138. \uBA55\uC2DC\uCF54\uB294 \uD55C\uAD6D\uACFC FTA\uAC00 \uC5C6\uC5B4 \uC77C\uBC18 \uC138\uC728\uC774 \uBD99\uC2B5\uB2C8\uB2E4."
      },
      "source": {
        "title": "DOF 2022-06-07: LIGIE (Tarifa); all 17 later LIGIE decrees to DOF 2026-12-04 checked (none changes this fraction)",
        "url": "https://dof.gob.mx/2022/SEECO/SEECO_070622.pdf"
      },
      "pref": null,
      "prefName": null
    },
    "CN": {
      "mfn": 5,
      "pref": 0,
      "prefName": "China\u2013Korea FTA",
      "note": {
        "en": "China line 8511.9090. MFN 5%, China\u2013Korea FTA 0% (RCEP Korea 2.5%). Import VAT 13%.",
        "ko": "\uC911\uAD6D \uC138\uBC88 8511.9090. \uC77C\uBC18 5%, \uD55C-\uC911 FTA 0% (RCEP \uD55C\uAD6D 2.5%). \uC218\uC785 \uBD80\uAC00\uC138 13%"
      },
      "source": {
        "title": "\u4E2D\u56FD \u8D22\u653F\u90E8 \u8FDB\u51FA\u53E3\u7A0E\u5219(2026) \xB7 2026\u5E74\u5173\u7A0E\u8C03\u6574\u65B9\u6848 \u9644\u4EF61\xB76 (\u7A0E\u59D4\u4F1A\u516C\u544A2025\u5E74\u7B2C11\u53F7)",
        "url": "https://gss.mof.gov.cn/gzdt/zhengcefabu/202512/t20251231_3981044.htm"
      }
    },
    "TW": {
      "mfn": 7.5,
      "note": {
        "en": "CCC 8511.90.20.00-3, Column 1 7.5% (Korea has no FTA with Taiwan). No Taiwan anti-dumping duty on this Korean product. Trade promotion fee 0.04%, business tax 5%.",
        "ko": "CCC 8511.90.20.00-3, \uC81C1\uB780 7.5% (\uD55C\uAD6D-\uB300\uB9CC FTA \uC5C6\uC74C). \uB300\uB9CC\uC758 \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uCD94\uC9C4\uBB34\uC5ED\uC11C\uBE44\uC2A4\uBE44 0.04%, \uC601\uC5C5\uC138 5%"
      },
      "source": {
        "title": "\u8CA1\u653F\u90E8\u95DC\u52D9\u7F72 \u6D77\u95DC\u9032\u53E3\u7A05\u5247 112\u5E74\u7248\u5408\u8A02\u672C + \u4FEE\u6B63 112.11.29\xB7113.8.14\xB7114.6.4\xB7115.1.28 (checked 2026-12-06)",
        "url": "https://law-out.mof.gov.tw/LawContent.aspx?id=FL006328"
      },
      "pref": null,
      "prefName": null
    },
    "IN": {
      "mfn": 15,
      "extra": [
        {
          "id": "sws",
          "ofDuty": 10,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Social Welfare Surcharge (10% of the duty paid)",
            "ko": "\uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138 (\uB0B8 \uAE30\uBCF8\uAD00\uC138\uC758 10%)"
          },
          "source": {
            "title": "CBIC Customs Tariff 8511 90 00 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
            "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
          }
        }
      ],
      "note": {
        "en": "8511 90 00: basic duty 15%. No India\u2013Korea CEPA concession for this line; Social Welfare Surcharge 10% of the duty applies. IGST 18% on value + duties (input credit for registered buyers). The 7.5% rate of Notfn 45/2025 S.No.279 is only for goods not used with motor-vehicle engines, so car starter/alternator parts pay 15%. CEPA table has no 8511 entry.",
        "ko": "8511 90 00: \uAE30\uBCF8\uAD00\uC138 15%. \uD55C-\uC778\uB3C4 CEPA \uC591\uD5C8 \uC5C6\uC74C. \uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138(\uAD00\uC138\uC758 10%) \uBD99\uC74C. IGST 18%(\uACFC\uC138\uAC00\uACA9+\uAD00\uC138, \uB4F1\uB85D \uC0AC\uC5C5\uC790\uB294 \uACF5\uC81C). \uACE0\uC2DC 45/2025 S.No.279\uC758 7.5%\uB294 \uC790\uB3D9\uCC28 \uC5D4\uC9C4\uC6A9\uC774 \uC544\uB2CC \uAC83\uB9CC\uC774\uB77C \uC790\uB3D9\uCC28 \uC2DC\uB3D9\uAE30\xB7\uBC1C\uC804\uAE30 \uBD80\uD488\uC740 15%. CEPA \uC591\uD5C8\uD45C\uC5D0 8511 \uC5C6\uC74C"
      },
      "source": {
        "title": "CBIC Customs Tariff 8511 90 00 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
        "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
      },
      "pref": null,
      "prefName": null
    },
    "VN": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Korea\u2013Vietnam FTA",
      "note": {
        "en": "Line 8511.90.20 (parts for motor-car engine ignition/starting equipment). 2026 rates for Korean origin: Korea\u2013Vietnam FTA 0% (ASEAN\u2013Korea FTA 0%, RCEP 0%). VAT 8% until 2026-12-31 (Decree 174/2025), 10% from 2027. No Vietnamese anti-dumping or safeguard measure on this product from Korea (trav.gov.vn case list, 2026-12-06).",
        "ko": "\uC790\uB3D9\uCC28 \uC5D4\uC9C4\uC6A9\uC740 8511.90.20. 2026\uB144 \uD55C\uAD6D\uC0B0: \uD55C-\uBCA0\uD2B8\uB0A8 FTA 0% (\uD55C-\uC544\uC138\uC548 0%, RCEP 0%). \uBD80\uAC00\uC138\uB294 2026-12-31\uAE4C\uC9C0 8%(\uC2DC\uD589\uB839 174/2025), 2027\uB144\uBD80\uD130 10%. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C"
      },
      "source": {
        "title": "Ngh\u1ECB \u0111\u1ECBnh 26/2023/N\u0110-CP Ph\u1EE5 l\u1EE5c II 8511.90.20 (amendments 144/2024, 73/2025, 108/2025, 199/2025 checked: line not amended) \xB7 VKFTA Ngh\u1ECB \u0111\u1ECBnh 125/2022/N\u0110-CP \xB7 AKFTA/RCEP-Korea 2026 via MOIT VNTR (2026-12-06)",
        "url": "https://vntr.moit.gov.vn/search?t=good&id=85119020&v=85119020&country%5B%5D=66"
      }
    },
    "ID": {
      "mfn": 0,
      "pref": 0,
      "prefName": "IK-CEPA",
      "note": {
        "en": "8511.90.20: MFN 0%. IK-CEPA 0%, AKFTA 0%, RCEP 0% (2026). VAT 12% on 11/12 of value = 11% effective. No anti-dumping or safeguard duty. No border import restriction listed. Parts for motor-vehicle engines. MFN is already 0.",
        "ko": "8511.90.20: \uC77C\uBC18 0%. IK-CEPA 0%, \uD55C-\uC544\uC138\uC548 0%, RCEP 0% (2026\uB144). \uBD80\uAC00\uC138 12% \xD7 11/12 = \uC2E4\uD6A8 11%. \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C. \uD1B5\uAD00 \uADDC\uC81C \uC5C6\uC74C. \uC790\uB3D9\uCC28 \uC5D4\uC9C4\uC6A9 \uBD80\uD488. \uC77C\uBC18 \uAD00\uC138\uBD80\uD130 0%"
      },
      "source": {
        "title": "INSW detail-komoditas 8511.90.20 (MFN PMK 50/2026; IK-CEPA PMK 227/2022; AKFTA PMK 45/2022 jo. 152/2023; RCEP-Korea PMK 223/2022 jo. 37/2023; checked 2026-12-06)",
        "url": "https://www.insw.go.id/intr"
      }
    },
    "SA": {
      "mfn": 5,
      "note": {
        "en": "851190000000: duty 5%. No FTA in force with Korea. VAT 15% on value + duty. ZATCA lists a SABER certificate of conformity for this line. No GCC or Saudi anti-dumping measure on this Korean product.",
        "ko": "851190000000: \uAD00\uC138 5%. \uD55C\uAD6D\uACFC \uBC1C\uD6A8\uB41C FTA \uC5C6\uC74C. \uBD80\uAC00\uC138 15% (\uACFC\uC138\uAC00\uACA9+\uAD00\uC138). SABER \uC801\uD569\uC131 \uC778\uC99D\uC11C \uD544\uC694. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC870\uCE58 \uC5C6\uC74C."
      },
      "source": {
        "title": "ZATCA Integrated Customs Tariff 851190000000 (checked 2026-12-06)",
        "url": "https://eservices.zatca.gov.sa/sites/sc/en/tariff/Pages/TariffPages/TariffSearch.aspx"
      },
      "pref": null,
      "prefName": null
    }
  },
  "8512.90": {
    "US": {
      "mfn": 0,
      "extra": [
        {
          "id": "s232auto",
          "allIn": 15,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Section 232 auto parts, Korea (9903.94.63): all-in 15% for parts of cars/light trucks",
            "ko": "232\uC870 \uC790\uB3D9\uCC28 \uBD80\uD488 \uD55C\uAD6D (9903.94.63): \uC2B9\uC6A9\uCC28\xB7\uACBD\uD2B8\uB7ED \uBD80\uD488\uC774\uBA74 \uD569\uACC4 15%"
          },
          "source": {
            "title": "HTSUS ch.99 U.S. note 33(g),(r),(t) + 9903.94.62-.65 (Section 232 auto parts, Korea)",
            "url": "https://hts.usitc.gov/reststop/file?release=currentRelease&filename=Chapter%2099"
          }
        },
        {
          "id": "s232mhdv",
          "rate": 25,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Section 232 medium/heavy-duty vehicle parts (9903.74.08): +25% if a part of a medium/heavy truck",
            "ko": "232\uC870 \uC911\xB7\uB300\uD615 \uD2B8\uB7ED \uBD80\uD488 (9903.74.08): \uC911\xB7\uB300\uD615 \uD2B8\uB7ED \uBD80\uD488\uC774\uBA74 25% \uCD94\uAC00"
          },
          "source": {
            "title": "HTSUS ch.99 U.S. note 38(i),(j) + 9903.74.08/.09 (Section 232 medium/heavy-duty vehicle parts)",
            "url": "https://hts.usitc.gov/reststop/file?release=currentRelease&filename=Chapter%2099"
          },
          "applies": false
        }
      ],
      "note": {
        "en": "Headlamp housings and lenses are parts of lighting equipment, 8512.90.60 (MFN free), which is on the auto-parts list: 15% all-in for car parts from Korea, no 301; as medium/heavy-truck parts +25%. No Korean AD/CVD order. Pending: USTR proposed a Section 301 excess-capacity duty on Korea on 2026-12-03 (comments to 2027-01-05). Not in force; 232 goods would be exempt.",
        "ko": "\uD5E4\uB4DC\uB7A8\uD504 \uD558\uC6B0\uC9D5\xB7\uB80C\uC988\uB294 \uC870\uBA85\uAE30\uAE30 \uBD80\uD488 8512.90.60(\uC77C\uBC18 \uBB34\uC138)\uC774\uACE0 \uC790\uB3D9\uCC28 \uBD80\uD488 \uBAA9\uB85D\uC5D0 \uC788\uC5B4 \uC2B9\uC6A9\uCC28\uC6A9 \uD55C\uAD6D\uC0B0\uC740 \uD569\uACC4 15%(301\uC870 \uC5C6\uC74C). \uC911\xB7\uB300\uD615 \uD2B8\uB7ED\uC6A9\uC774\uBA74 25% \uCD94\uAC00. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uB300\uAE30 \uC911: 2026-12-03 \uBBF8\uAD6D\uC774 \uD55C\uAD6D\uC0B0\uC5D0 \uACFC\uC789\uC0DD\uC0B0 301\uC870 \uAD00\uC138\uB97C \uC81C\uC548\uD588\uC2B5\uB2C8\uB2E4(\uC758\uACAC 2027-01-05\uAE4C\uC9C0). \uC544\uC9C1 \uC2DC\uD589 \uC804\uC774\uBA70 232 \uB300\uC0C1\uC740 \uC81C\uC678\uC548\uC785\uB2C8\uB2E4."
      },
      "source": {
        "title": "USITC HTS 8512.90.60 (HTSUS 2026 Rev.23)",
        "url": "https://hts.usitc.gov/search?query=8512.90.60"
      },
      "pref": null,
      "prefName": null
    },
    "DE": {
      "mfn": 2.7,
      "pref": 0,
      "prefName": "EU\u2013Korea FTA",
      "note": {
        "en": "Line 8512 90 90 (not for burglar alarms). FTA 0%.",
        "ko": "\uC138\uBC88 8512 90 90(\uB3C4\uB09C \uACBD\uBCF4\uAE30\uC6A9 \uC544\uB2D8). FTA 0%"
      },
      "source": {
        "title": "EU TARIC / Access2Markets 8512909000 origin KR (2026-12-06)",
        "url": "https://ec.europa.eu/taxation_customs/dds2/taric/measures.jsp?Lang=en&SimDate=20261206&Area=KR&Taric=8512909000&LangDescr=en"
      }
    },
    "GB": {
      "mfn": 2,
      "pref": 0,
      "prefName": "UK\u2013Korea FTA",
      "note": {
        "en": "Line 8512909000. UK\u2013Korea FTA 0% instead of 2%. No UK trade remedy on this line.",
        "ko": "\uC138\uBC88 8512909000. \uC601\uAD6D-\uD55C\uAD6D FTA\uB85C 2% \uB300\uC2E0 0%. \uC774 \uC138\uBC88\uC5D0 \uC601\uAD6D \uBB34\uC5ED\uAD6C\uC81C \uC870\uCE58 \uC5C6\uC74C"
      },
      "source": {
        "title": "UK Trade Tariff 8512909000 (2026-12-06)",
        "url": "https://www.trade-tariff.service.gov.uk/commodities/8512909000"
      }
    },
    "TR": {
      "mfn": 2.7,
      "pref": 0,
      "prefName": "Korea\u2013T\xFCrkiye FTA",
      "alerts": [
        {
          "id": "tr-igv",
          "name": {
            "en": "No additional duty (\u0130GV) on this line",
            "ko": "\uC774 \uC138\uBC88\uC740 \uCD94\uAC00 \uAD00\uC138(\u0130GV) \uC5C6\uC74C"
          },
          "text": {
            "en": "This GT\u0130P is not listed in \u0130GV Decree Annex 1, so no \u0130GV applies even without Korean origin proof.",
            "ko": "\uC774 GT\u0130P\uC740 \u0130GV \uACB0\uC815 \uBD80\uC18D\uC11C 1\uC5D0 \uC5C6\uC5B4 \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59\uC774 \uC5C6\uC5B4\uB3C4 \u0130GV\uAC00 \uBD99\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4."
          },
          "source": {
            "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
            "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
          }
        }
      ],
      "note": {
        "en": "GT\u0130P 8512.90.90.00.11. Parts of lighting equipment are .90.90.00.11.",
        "ko": "GT\u0130P 8512.90.90.00.11. \uC870\uBA85 \uC7A5\uCE58 \uBD80\uD488\uC740 .90.90.00.11"
      },
      "source": {
        "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
        "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
      }
    },
    "CA": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Canada\u2013Korea FTA",
      "note": {
        "en": "8512.90.00: MFN free, CKFTA free. Not listed in the steel-derivative surtax order SOR/2025-267.",
        "ko": "8512.90.00: MFN \uBB34\uC138, \uD55C-\uCE90\uB098\uB2E4 FTA \uBB34\uC138. \uCCA0\uAC15 \uD30C\uC0DD\uD488 \uCD94\uAC00\uC138(SOR/2025-267) \uB300\uC0C1 \uC138\uBC88 \uC544\uB2D8."
      },
      "source": {
        "title": "CBSA Customs Tariff T2026-3 (read 2026-12-06), Ch.85",
        "url": "https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/2026/html/03/ch85-eng.html"
      }
    },
    "JP": {
      "mfn": 0,
      "pref": 0,
      "prefName": "RCEP",
      "note": {
        "en": "8512.90.000: free (Korea RCEP column also free).",
        "ko": "8512.90.000: \uBB34\uC138 (RCEP \uD55C\uAD6D\uB3C4 \uBB34\uC138)"
      },
      "source": {
        "title": "Japan Customs: Tariff Schedule as of 2026-12-03, Ch.85",
        "url": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_85.htm"
      }
    },
    "TH": {
      "mfn": 10,
      "pref": 0,
      "prefName": "ASEAN\u2013Korea FTA",
      "note": {
        "en": "8512.90.20: parts of 8512.20/30/40 goods (headlamps).",
        "ko": "8512.90.20: 8512.20 \uB4F1 \uC870\uBA85\uAE30\uAE30 \uBD80\uD488"
      },
      "source": {
        "title": "Thai Customs Integrated Tariff Database 8512.90.20 (2026-12-06; block 000 = MoF notice s.12, AK1 = ASEAN\u2013Korea)",
        "url": "http://itd.customs.go.th/igtf/viewerImportTariff.do"
      }
    },
    "MX": {
      "mfn": 0,
      "note": {
        "en": "8512.90.07: exempt. Mexico has no FTA with Korea, so the general LIGIE rate applies.",
        "ko": "8512.90.07: \uBA74\uC138. \uBA55\uC2DC\uCF54\uB294 \uD55C\uAD6D\uACFC FTA\uAC00 \uC5C6\uC5B4 \uC77C\uBC18 \uC138\uC728\uC774 \uBD99\uC2B5\uB2C8\uB2E4."
      },
      "source": {
        "title": "DOF 2022-06-07: LIGIE (Tarifa); all 17 later LIGIE decrees to DOF 2026-12-04 checked (none changes this fraction)",
        "url": "https://dof.gob.mx/2022/SEECO/SEECO_070622.pdf"
      },
      "pref": null,
      "prefName": null
    },
    "CN": {
      "mfn": 8,
      "pref": 0,
      "prefName": "China\u2013Korea FTA",
      "note": {
        "en": "China line 8512.9000. MFN 8%, China\u2013Korea FTA 0% (RCEP Korea 4%). Import VAT 13%.",
        "ko": "\uC911\uAD6D \uC138\uBC88 8512.9000. \uC77C\uBC18 8%, \uD55C-\uC911 FTA 0% (RCEP \uD55C\uAD6D 4%). \uC218\uC785 \uBD80\uAC00\uC138 13%"
      },
      "source": {
        "title": "\u4E2D\u56FD \u8D22\u653F\u90E8 \u8FDB\u51FA\u53E3\u7A0E\u5219(2026) \xB7 2026\u5E74\u5173\u7A0E\u8C03\u6574\u65B9\u6848 \u9644\u4EF61\xB76 (\u7A0E\u59D4\u4F1A\u516C\u544A2025\u5E74\u7B2C11\u53F7)",
        "url": "https://gss.mof.gov.cn/gzdt/zhengcefabu/202512/t20251231_3981044.htm"
      }
    },
    "TW": {
      "mfn": 5,
      "note": {
        "en": "CCC 8512.90.20.00-2, Column 1 5% (Korea has no FTA with Taiwan). No Taiwan anti-dumping duty on this Korean product. Trade promotion fee 0.04%, business tax 5%.",
        "ko": "CCC 8512.90.20.00-2, \uC81C1\uB780 5% (\uD55C\uAD6D-\uB300\uB9CC FTA \uC5C6\uC74C). \uB300\uB9CC\uC758 \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uCD94\uC9C4\uBB34\uC5ED\uC11C\uBE44\uC2A4\uBE44 0.04%, \uC601\uC5C5\uC138 5%"
      },
      "source": {
        "title": "\u8CA1\u653F\u90E8\u95DC\u52D9\u7F72 \u6D77\u95DC\u9032\u53E3\u7A05\u5247 112\u5E74\u7248\u5408\u8A02\u672C + \u4FEE\u6B63 112.11.29\xB7113.8.14\xB7114.6.4\xB7115.1.28 (checked 2026-12-06)",
        "url": "https://law-out.mof.gov.tw/LawContent.aspx?id=FL006328"
      },
      "pref": null,
      "prefName": null
    },
    "IN": {
      "mfn": 15,
      "extra": [
        {
          "id": "sws",
          "ofDuty": 10,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Social Welfare Surcharge (10% of the duty paid)",
            "ko": "\uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138 (\uB0B8 \uAE30\uBCF8\uAD00\uC138\uC758 10%)"
          },
          "source": {
            "title": "CBIC Customs Tariff 8512 90 00 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
            "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
          }
        }
      ],
      "note": {
        "en": "8512 90 00: basic duty 15%. No India\u2013Korea CEPA concession for this line; Social Welfare Surcharge 10% of the duty applies. IGST 18% on value + duties (input credit for registered buyers). CEPA covers only 8512.10 and 8512.20, not parts (8512.90).",
        "ko": "8512 90 00: \uAE30\uBCF8\uAD00\uC138 15%. \uD55C-\uC778\uB3C4 CEPA \uC591\uD5C8 \uC5C6\uC74C. \uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138(\uAD00\uC138\uC758 10%) \uBD99\uC74C. IGST 18%(\uACFC\uC138\uAC00\uACA9+\uAD00\uC138, \uB4F1\uB85D \uC0AC\uC5C5\uC790\uB294 \uACF5\uC81C). CEPA\uB294 8512.10\xB78512.20\uB9CC \uC788\uACE0 \uBD80\uD488(8512.90)\uC740 \uC5C6\uC74C"
      },
      "source": {
        "title": "CBIC Customs Tariff 8512 90 00 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
        "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
      },
      "pref": null,
      "prefName": null
    },
    "VN": {
      "mfn": 15,
      "pref": 0,
      "prefName": "Korea\u2013Vietnam FTA",
      "note": {
        "en": "Line 8512.90.20 (parts of lighting/signalling equipment of 8512.20\u20138512.40, e.g. headlamp housings and lenses). 2026 rates for Korean origin: Korea\u2013Vietnam FTA 0% (ASEAN\u2013Korea FTA 0%, RCEP 0%). VAT 8% until 2026-12-31 (Decree 174/2025), 10% from 2027. No Vietnamese anti-dumping or safeguard measure on this product from Korea (trav.gov.vn case list, 2026-12-06).",
        "ko": "\uD5E4\uB4DC\uB7A8\uD504 \uD558\uC6B0\uC9D5\xB7\uB80C\uC988 \uB4F1\uC740 8512.90.20. 2026\uB144 \uD55C\uAD6D\uC0B0: \uD55C-\uBCA0\uD2B8\uB0A8 FTA 0% (\uD55C-\uC544\uC138\uC548 0%, RCEP 0%). \uBD80\uAC00\uC138\uB294 2026-12-31\uAE4C\uC9C0 8%(\uC2DC\uD589\uB839 174/2025), 2027\uB144\uBD80\uD130 10%. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C"
      },
      "source": {
        "title": "Ngh\u1ECB \u0111\u1ECBnh 26/2023/N\u0110-CP Ph\u1EE5 l\u1EE5c II 8512.90.20 (amendments 144/2024, 73/2025, 108/2025, 199/2025 checked: line not amended) \xB7 VKFTA Ngh\u1ECB \u0111\u1ECBnh 125/2022/N\u0110-CP \xB7 AKFTA/RCEP-Korea 2026 via MOIT VNTR (2026-12-06)",
        "url": "https://vntr.moit.gov.vn/search?t=good&id=85129020&v=85129020&country%5B%5D=66"
      }
    },
    "ID": {
      "mfn": 5,
      "pref": 0,
      "prefName": "IK-CEPA",
      "note": {
        "en": "8512.90.20: MFN 5%. IK-CEPA 0%, AKFTA 0%, RCEP 2% (2026). VAT 12% on 11/12 of value = 11% effective. No anti-dumping or safeguard duty. No border import restriction listed. Parts of lamps of 8512.20 (headlamps).",
        "ko": "8512.90.20: \uC77C\uBC18 5%. IK-CEPA 0%, \uD55C-\uC544\uC138\uC548 0%, RCEP 2% (2026\uB144). \uBD80\uAC00\uC138 12% \xD7 11/12 = \uC2E4\uD6A8 11%. \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C. \uD1B5\uAD00 \uADDC\uC81C \uC5C6\uC74C. 8512.20 (\uC804\uC870\uB4F1) \uBD80\uD488"
      },
      "source": {
        "title": "INSW detail-komoditas 8512.90.20 (MFN PMK 50/2026; IK-CEPA PMK 227/2022; AKFTA PMK 45/2022 jo. 152/2023; RCEP-Korea PMK 223/2022 jo. 37/2023; checked 2026-12-06)",
        "url": "https://www.insw.go.id/intr"
      }
    },
    "SA": {
      "mfn": 5,
      "note": {
        "en": "851290000000: duty 5%. No FTA in force with Korea. VAT 15% on value + duty. ZATCA lists a SABER certificate of conformity for this line. No GCC or Saudi anti-dumping measure on this Korean product.",
        "ko": "851290000000: \uAD00\uC138 5%. \uD55C\uAD6D\uACFC \uBC1C\uD6A8\uB41C FTA \uC5C6\uC74C. \uBD80\uAC00\uC138 15% (\uACFC\uC138\uAC00\uACA9+\uAD00\uC138). SABER \uC801\uD569\uC131 \uC778\uC99D\uC11C \uD544\uC694. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC870\uCE58 \uC5C6\uC74C."
      },
      "source": {
        "title": "ZATCA Integrated Customs Tariff 851290000000 (checked 2026-12-06)",
        "url": "https://eservices.zatca.gov.sa/sites/sc/en/tariff/Pages/TariffPages/TariffSearch.aspx"
      },
      "pref": null,
      "prefName": null
    }
  },
  "8708.99": {
    "US": {
      "mfn": 2.5,
      "pref": 0,
      "prefName": "KORUS",
      "extra": [
        {
          "id": "s232auto",
          "allIn": 15,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Section 232 auto parts, Korea (9903.94.65): all-in 15% if the importer certifies use in US car/light-truck production or repair",
            "ko": "232\uC870 \uC790\uB3D9\uCC28 \uBD80\uD488 \uD55C\uAD6D (9903.94.65): \uC218\uC785\uC790\uAC00 \uBBF8\uAD6D \uB0B4 \uC2B9\uC6A9\uCC28\xB7\uACBD\uD2B8\uB7ED \uC0DD\uC0B0\xB7\uC218\uB9AC\uC6A9\uC774\uB77C\uACE0 \uC2E0\uACE0\uD558\uBA74 \uD569\uACC4 15%"
          },
          "source": {
            "title": "HTSUS ch.99 U.S. note 33(g),(r),(t) + 9903.94.62-.65 (Section 232 auto parts, Korea)",
            "url": "https://hts.usitc.gov/reststop/file?release=currentRelease&filename=Chapter%2099"
          }
        },
        {
          "id": "s232ib",
          "rate": 25,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Section 232 Annex I-B (9903.82.09): +25% of full value, only if steel is \u226515% of weight; if no auto-use certification",
            "ko": "232\uC870 Annex I-B (9903.82.09): \uBB3C\uD488 \uC804\uCCB4 \uAC00\uACA9\uC758 25% \uCD94\uAC00, \uCCA0\uAC15 \uBB34\uAC8C\uAC00 15% \uC774\uC0C1\uC77C \uB54C\uB9CC; \uC790\uB3D9\uCC28\uC6A9 \uC2E0\uACE0\uAC00 \uC5C6\uC744 \uB54C"
          },
          "source": {
            "title": "Proclamation 11021 (FR 2026-06960), Annex I-A/I-B/III",
            "url": "https://www.govinfo.gov/content/pkg/FR-2026-04-09/pdf/2026-06960.pdf"
          },
          "applies": false
        }
      ],
      "note": {
        "en": "8708.99.81 (other parts for cars) is not on the auto-parts list but is on Annex I-B: with the importer's certification of US car production/repair use it pays 15% all-in (note 33(r)), otherwise 25% of full value as a steel derivative; 301 does not apply either way. No Korean AD/CVD order. Pending: USTR proposed a Section 301 excess-capacity duty on Korea on 2026-12-03 (comments to 2027-01-05). Not in force; 232 goods would be exempt.",
        "ko": "8708.99.81(\uADF8 \uBC16\uC758 \uC2B9\uC6A9\uCC28 \uBD80\uD488)\uC740 \uC790\uB3D9\uCC28 \uBD80\uD488 \uBAA9\uB85D\uC5D0\uB294 \uC5C6\uACE0 Annex I-B\uC5D0 \uC788\uC2B5\uB2C8\uB2E4. \uC218\uC785\uC790\uAC00 \uBBF8\uAD6D \uB0B4 \uC790\uB3D9\uCC28 \uC0DD\uC0B0\xB7\uC218\uB9AC\uC6A9\uC73C\uB85C \uC2E0\uACE0\uD558\uBA74 \uD569\uACC4 15%, \uC544\uB2C8\uBA74 \uCCA0\uAC15 \uD30C\uC0DD\uD488\uC73C\uB85C \uBB3C\uD488 \uAC00\uACA9\uC758 25%. \uC5B4\uB290 \uCABD\uC774\uB4E0 301\uC870\uB294 \uC548 \uBD99\uC74C. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uB300\uAE30 \uC911: 2026-12-03 \uBBF8\uAD6D\uC774 \uD55C\uAD6D\uC0B0\uC5D0 \uACFC\uC789\uC0DD\uC0B0 301\uC870 \uAD00\uC138\uB97C \uC81C\uC548\uD588\uC2B5\uB2C8\uB2E4(\uC758\uACAC 2027-01-05\uAE4C\uC9C0). \uC544\uC9C1 \uC2DC\uD589 \uC804\uC774\uBA70 232 \uB300\uC0C1\uC740 \uC81C\uC678\uC548\uC785\uB2C8\uB2E4."
      },
      "source": {
        "title": "USITC HTS 8708.99.81 (HTSUS 2026 Rev.23)",
        "url": "https://hts.usitc.gov/search?query=8708.99.81"
      }
    },
    "DE": {
      "mfn": 3.5,
      "pref": 0,
      "prefName": "EU\u2013Korea FTA",
      "note": {
        "en": "Stamped steel parts (not closed-die forged) 8708 99 97 90: 3.5%; the end-use line 8708 99 10 is 3%. FTA 0%.",
        "ko": "\uD504\uB808\uC2A4 \uAC15\uD310 \uBD80\uD488(\uD615\uB2E8\uC870 \uC544\uB2D8) 8708 99 97 90\uC740 3.5%, \uC870\uB9BD\uC6A9 \uCD5C\uC885\uC6A9\uB3C4 8708 99 10\uC740 3%. FTA 0%"
      },
      "source": {
        "title": "EU TARIC / Access2Markets 8708999790 origin KR (2026-12-06)",
        "url": "https://ec.europa.eu/taxation_customs/dds2/taric/measures.jsp?Lang=en&SimDate=20261206&Area=KR&Taric=8708999790&LangDescr=en"
      }
    },
    "GB": {
      "mfn": 2,
      "pref": 0,
      "prefName": "UK\u2013Korea FTA",
      "note": {
        "en": "Line 8708999790. UK\u2013Korea FTA 0% instead of 2%. No UK trade remedy on this line.",
        "ko": "\uC138\uBC88 8708999790. \uC601\uAD6D-\uD55C\uAD6D FTA\uB85C 2% \uB300\uC2E0 0%. \uC774 \uC138\uBC88\uC5D0 \uC601\uAD6D \uBB34\uC5ED\uAD6C\uC81C \uC870\uCE58 \uC5C6\uC74C"
      },
      "source": {
        "title": "UK Trade Tariff 8708999790 (2026-12-06)",
        "url": "https://www.trade-tariff.service.gov.uk/commodities/8708999790"
      }
    },
    "TR": {
      "mfn": 3.5,
      "pref": 0,
      "prefName": "Korea\u2013T\xFCrkiye FTA",
      "alerts": [
        {
          "id": "tr-igv",
          "name": {
            "en": "No additional duty (\u0130GV) on this line",
            "ko": "\uC774 \uC138\uBC88\uC740 \uCD94\uAC00 \uAD00\uC138(\u0130GV) \uC5C6\uC74C"
          },
          "text": {
            "en": "Stamped (not cast, not closed-die forged) parts, line .97.99.29, are not in \u0130GV Annex 1. Cast-metal parts (.97.99.21) carry 10% \u0130GV without Korean origin proof.",
            "ko": "\uD504\uB808\uC2A4 \uAC00\uACF5 \uBD80\uD488(.97.99.29)\uC740 \u0130GV \uBD80\uC18D\uC11C 1\uC5D0 \uC5C6\uC74C. \uC8FC\uC870 \uBD80\uD488(.97.99.21)\uC740 \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59\uC774 \uC5C6\uC73C\uBA74 \u0130GV 10%"
          },
          "source": {
            "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
            "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
          }
        }
      ],
      "note": {
        "en": "GT\u0130P 8708.99.97.99.29. Stamped steel parts for cars: .97.99.29; chassis parts .97.91.00, same rates. Line 8708.99.10 (end-use, industrial assembly) is 3%.",
        "ko": "GT\u0130P 8708.99.97.99.29. \uC790\uB3D9\uCC28\uC6A9 \uD504\uB808\uC2A4 \uAC15\uD310 \uBD80\uD488\uC740 .97.99.29, \uC100\uC2DC \uBD80\uD488\uC740 .97.91.00(\uC138\uC728 \uAC19\uC74C). \uC870\uB9BD \uACF5\uC7A5 \uCD5C\uC885\uC6A9\uB3C4(8708.99.10)\uB294 3%"
      },
      "source": {
        "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
        "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
      }
    },
    "CA": {
      "mfn": 6,
      "pref": 0,
      "prefName": "Canada\u2013Korea FTA",
      "note": {
        "en": "8708.99.99 (other parts, not power-train/vibration-control/hub units): MFN 6%, CKFTA free. Statistical suffix 13 = frame components for 87.03 vehicles. Not listed in the steel-derivative surtax order SOR/2025-267.",
        "ko": "8708.99.99 (\uADF8 \uBC16 \uBD80\uD488): MFN 6%, \uD55C-\uCE90\uB098\uB2E4 FTA \uBB34\uC138. \uC2B9\uC6A9\uCC28 \uD504\uB808\uC784 \uBD80\uD488 \uD1B5\uACC4\uBD80\uD638 13. \uCCA0\uAC15 \uD30C\uC0DD\uD488 \uCD94\uAC00\uC138(SOR/2025-267) \uB300\uC0C1 \uC138\uBC88 \uC544\uB2D8."
      },
      "source": {
        "title": "CBSA Customs Tariff T2026-3 (read 2026-12-06), Ch.87",
        "url": "https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/2026/html/03/ch87-eng.html"
      }
    },
    "JP": {
      "mfn": 0,
      "pref": 0,
      "prefName": "RCEP",
      "note": {
        "en": "8708.99.090 (not for tractors).",
        "ko": "8708.99.090 (\uD2B8\uB799\uD130\uC6A9 \uC544\uB2D8)"
      },
      "source": {
        "title": "Japan Customs: Tariff Schedule as of 2026-12-03, Ch.87",
        "url": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_87.htm"
      }
    },
    "TH": {
      "mfn": 30,
      "pref": 24,
      "prefName": "ASEAN\u2013Korea FTA",
      "note": {
        "en": "8708.99.80: other parts for vehicles of 87.02-87.04 (body brackets). Chassis-frame parts for 87.03 (8708.99.62) carry the same 30% / AK 24%.",
        "ko": "8708.99.80 (87.02~87.04 \uCC28\uB7C9\uC6A9 \uADF8 \uBC16 \uBD80\uD488). \uC2B9\uC6A9\uCC28 \uC100\uC2DC \uD504\uB808\uC784 \uBD80\uD488 8708.99.62\uB3C4 \uAC19\uC740 30%/24%"
      },
      "source": {
        "title": "Thai Customs Integrated Tariff Database 8708.99.80 (2026-12-06; block 000 = MoF notice s.12, AK1 = ASEAN\u2013Korea)",
        "url": "http://itd.customs.go.th/igtf/viewerImportTariff.do"
      }
    },
    "MX": {
      "mfn": 0,
      "note": {
        "en": "8708.99.99 (body brackets): exempt. Complete chassis frames 8708.99.07 are 5%; spring hangers/shackles .08/.09 rose to 25% on 2026-01-01. Mexico has no FTA with Korea, so the general LIGIE rate applies.",
        "ko": "8708.99.99 (\uCC28\uCCB4 \uBE0C\uB798\uD0B7): \uBA74\uC138. \uC100\uC2DC \uD504\uB808\uC784 .07\uC740 5%, \uC2A4\uD504\uB9C1 \uD589\uC5B4 .08\xB7.09\uB294 2026-01-01\uBD80\uD130 25%. \uBA55\uC2DC\uCF54\uB294 \uD55C\uAD6D\uACFC FTA\uAC00 \uC5C6\uC5B4 \uC77C\uBC18 \uC138\uC728\uC774 \uBD99\uC2B5\uB2C8\uB2E4."
      },
      "source": {
        "title": "DOF 2022-06-07: LIGIE (Tarifa); all 17 later LIGIE decrees to DOF 2026-12-04 checked (none changes this fraction)",
        "url": "https://dof.gob.mx/2022/SEECO/SEECO_070622.pdf"
      },
      "pref": null,
      "prefName": null
    },
    "CN": {
      "mfn": 6,
      "pref": 2,
      "prefName": "China\u2013Korea FTA",
      "note": {
        "en": "China line 8708.9999. MFN 6%, China\u2013Korea FTA 2% (RCEP Korea 6.7%). Line for parts of passenger cars (87.03) and other vehicles not named; frames/drive shafts have their own lines (8708.9991/9992, same 6%/FTA 2%). Import VAT 13%.",
        "ko": "\uC911\uAD6D \uC138\uBC88 8708.9999. \uC77C\uBC18 6%, \uD55C-\uC911 FTA 2% (RCEP \uD55C\uAD6D 6.7%). \uC2B9\uC6A9\uCC28(87.03) \uB4F1 \uADF8 \uBC16\uC758 \uCC28\uB7C9\uC6A9 \uBD80\uD488. \uCC28\uB300\xB7\uCD94\uC9C4\uCD95\uC740 8708.9991\xB79992 (\uAC19\uC740 6%, FTA 2%). \uC218\uC785 \uBD80\uAC00\uC138 13%"
      },
      "source": {
        "title": "\u4E2D\u56FD \u8D22\u653F\u90E8 \u8FDB\u51FA\u53E3\u7A0E\u5219(2026) \xB7 2026\u5E74\u5173\u7A0E\u8C03\u6574\u65B9\u6848 \u9644\u4EF61\xB76 (\u7A0E\u59D4\u4F1A\u516C\u544A2025\u5E74\u7B2C11\u53F7)",
        "url": "https://gss.mof.gov.cn/gzdt/zhengcefabu/202512/t20251231_3981044.htm"
      }
    },
    "TW": {
      "mfn": 15,
      "note": {
        "en": "CCC 8708.99.90.90-3, Column 1 15% (Korea has no FTA with Taiwan). No Taiwan anti-dumping duty on this Korean product. Trade promotion fee 0.04%, business tax 5%.",
        "ko": "CCC 8708.99.90.90-3, \uC81C1\uB780 15% (\uD55C\uAD6D-\uB300\uB9CC FTA \uC5C6\uC74C). \uB300\uB9CC\uC758 \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uCD94\uC9C4\uBB34\uC5ED\uC11C\uBE44\uC2A4\uBE44 0.04%, \uC601\uC5C5\uC138 5%"
      },
      "source": {
        "title": "\u8CA1\u653F\u90E8\u95DC\u52D9\u7F72 \u6D77\u95DC\u9032\u53E3\u7A05\u5247 112\u5E74\u7248\u5408\u8A02\u672C + \u4FEE\u6B63 112.11.29\xB7113.8.14\xB7114.6.4\xB7115.1.28 (checked 2026-12-06)",
        "url": "https://law-out.mof.gov.tw/LawContent.aspx?id=FL006328"
      },
      "pref": null,
      "prefName": null
    },
    "IN": {
      "mfn": 15,
      "pref": 5,
      "prefName": "India\u2013Korea CEPA",
      "extra": [
        {
          "id": "sws",
          "ofDuty": 10,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Social Welfare Surcharge (10% of the duty paid)",
            "ko": "\uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138 (\uB0B8 \uAE30\uBCF8\uAD00\uC138\uC758 10%)"
          },
          "source": {
            "title": "CBIC Customs Tariff 8708 99 00 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
            "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
          }
        }
      ],
      "note": {
        "en": "8708 99 00: basic duty 15%. India\u2013Korea CEPA 5% with certificate of origin; Social Welfare Surcharge 10% of the duty paid. IGST 18% on value + duties (input credit for registered buyers). Notfn 45/2025 S.No.327 (10%) excludes parts of vehicles of 8702-8704, so passenger-car parts pay 15%. CEPA 5%.",
        "ko": "8708 99 00: \uAE30\uBCF8\uAD00\uC138 15%. \uD55C-\uC778\uB3C4 CEPA 5% (\uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C \uD544\uC694). \uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138\uB294 \uB0B8 \uAD00\uC138\uC758 10%. IGST 18%(\uACFC\uC138\uAC00\uACA9+\uAD00\uC138, \uB4F1\uB85D \uC0AC\uC5C5\uC790\uB294 \uACF5\uC81C). \uACE0\uC2DC 45/2025 S.No.327(10%)\uC740 8702~8704 \uCC28\uB7C9 \uBD80\uD488\uC744 \uBE7C\uBBC0\uB85C \uC2B9\uC6A9\uCC28 \uBD80\uD488\uC740 15%. CEPA 5%"
      },
      "source": {
        "title": "CBIC Customs Tariff 8708 99 00 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
        "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
      }
    },
    "VN": {
      "mfn": 15,
      "pref": 0,
      "prefName": "Korea\u2013Vietnam FTA",
      "note": {
        "en": 'Line 8708.99.80 ("other" parts for vehicles of 87.02/87.03/87.04, e.g. body brackets). Chassis frames or their parts for passenger cars \u2192 8708.99.62 (MFN 15%, Korea\u2013Vietnam FTA 5%); for trucks 8708.99.63 (MFN 10%). RCEP gives no cut on 8708.99.80 in 2026 (15%). 2026 rates for Korean origin: Korea\u2013Vietnam FTA 0% (ASEAN\u2013Korea FTA 5%, RCEP 15%). VAT 8% until 2026-12-31 (Decree 174/2025), 10% from 2027. No Vietnamese anti-dumping or safeguard measure on this product from Korea (trav.gov.vn case list, 2026-12-06).',
        "ko": "\uCC28\uCCB4 \uBE0C\uB798\uD0B7 \uB4F1\uC740 8708.99.80. \uC2B9\uC6A9\uCC28 \uCC28\uB300(\uC100\uC2DC \uD504\uB808\uC784) \uBD80\uD488\uC774\uBA74 8708.99.62(\uC77C\uBC18 15%, \uD55C-\uBCA0\uD2B8\uB0A8 FTA 5%). 2026\uB144 \uD55C\uAD6D\uC0B0: \uD55C-\uBCA0\uD2B8\uB0A8 FTA 0% (\uD55C-\uC544\uC138\uC548 5%, RCEP 15%). \uBD80\uAC00\uC138\uB294 2026-12-31\uAE4C\uC9C0 8%(\uC2DC\uD589\uB839 174/2025), 2027\uB144\uBD80\uD130 10%. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C"
      },
      "source": {
        "title": "Ngh\u1ECB \u0111\u1ECBnh 26/2023/N\u0110-CP Ph\u1EE5 l\u1EE5c II 8708.99.80 (amendments 144/2024, 73/2025, 108/2025, 199/2025 checked: line not amended) \xB7 VKFTA Ngh\u1ECB \u0111\u1ECBnh 125/2022/N\u0110-CP \xB7 AKFTA/RCEP-Korea 2026 via MOIT VNTR (2026-12-06)",
        "url": "https://vntr.moit.gov.vn/search?t=good&id=87089980&v=87089980&country%5B%5D=66"
      }
    },
    "ID": {
      "mfn": 10,
      "pref": 0,
      "prefName": "IK-CEPA",
      "note": {
        "en": "8708.99.80: MFN 10%. IK-CEPA 0%, AKFTA 0%, RCEP 5% (2026). VAT 12% on 11/12 of value = 11% effective. No anti-dumping or safeguard duty. Other parts for 87.02\u201387.04 vehicles. Engine brackets are .70, battery brackets .40. Only used (non-new) units need a PI/LS under Permendag 16/2025; new units have no border restriction. RCEP is 5%: use IK-CEPA.",
        "ko": "8708.99.80: \uC77C\uBC18 10%. IK-CEPA 0%, \uD55C-\uC544\uC138\uC548 0%, RCEP 5% (2026\uB144). \uBD80\uAC00\uC138 12% \xD7 11/12 = \uC2E4\uD6A8 11%. \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C. 87.02~87.04 \uCC28\uB7C9\uC6A9 \uAE30\uD0C0 \uBD80\uD488. \uC5D4\uC9C4 \uBE0C\uB798\uD0B7\uC740 .70, \uBC30\uD130\uB9AC \uBE0C\uB798\uD0B7 .40. \uC911\uACE0(\uC2E0\uD488 \uC544\uB2D8)\uB9CC \uC218\uC785 \uC2B9\uC778(PI)\xB7\uAC80\uC0AC(LS) \uB300\uC0C1\uC774\uACE0 \uC2E0\uD488\uC740 \uD1B5\uAD00 \uC81C\uD55C\uC774 \uC5C6\uC2B5\uB2C8\uB2E4. RCEP\uC740 5%\uB77C IK-CEPA\uB97C \uC4F0\uC138\uC694"
      },
      "source": {
        "title": "INSW detail-komoditas 8708.99.80 (MFN PMK 50/2026; IK-CEPA PMK 227/2022; AKFTA PMK 45/2022 jo. 152/2023; RCEP-Korea PMK 223/2022 jo. 37/2023; checked 2026-12-06)",
        "url": "https://www.insw.go.id/intr"
      }
    },
    "SA": {
      "mfn": 7,
      "note": {
        "en": "870899900000: duty 7%. No FTA in force with Korea. VAT 15% on value + duty. ZATCA lists a SABER certificate of conformity for this line. No GCC or Saudi anti-dumping measure on this Korean product. Other parts for 87.01\u201387.05 vehicles.",
        "ko": "870899900000: \uAD00\uC138 7%. \uD55C\uAD6D\uACFC \uBC1C\uD6A8\uB41C FTA \uC5C6\uC74C. \uBD80\uAC00\uC138 15% (\uACFC\uC138\uAC00\uACA9+\uAD00\uC138). SABER \uC801\uD569\uC131 \uC778\uC99D\uC11C \uD544\uC694. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC870\uCE58 \uC5C6\uC74C. 87.01~87.05 \uCC28\uB7C9\uC6A9 \uAE30\uD0C0 \uBD80\uD488"
      },
      "source": {
        "title": "ZATCA Integrated Customs Tariff 870899900000 (checked 2026-12-06)",
        "url": "https://eservices.zatca.gov.sa/sites/sc/en/tariff/Pages/TariffPages/TariffSearch.aspx"
      },
      "pref": null,
      "prefName": null
    }
  },
  "8202.39": {
    "US": {
      "mfn": 0,
      "extra": [
        {
          "id": "s301fl",
          "allIn": 12.5,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Section 301 forced labor (Korea, all-in 12.5%)",
            "ko": "301\uC870 \uAC15\uC81C\uB178\uB3D9 \uAD00\uC138 (\uD55C\uAD6D\uC0B0 \uD569\uACC4 12.5%)"
          },
          "source": {
            "title": "FR 2026-15181: Section 301 forced labor, Korea all-in 12.5% from 2026-07-24 (HTSUS 9903.05.71, note 52)",
            "url": "https://www.federalregister.gov/documents/2026/07/28/2026-15181/notice-of-actions-in-section-301-investigations-of-acts-policies-and-practices-of-various-economies"
          }
        }
      ],
      "note": {
        "en": "8202.39.00 (stat. .0010 with diamond working parts); only diamond sawblade cores (.0040) are on Annex I-B, so finished blades pay 12.5% all-in via 301; the old Korean diamond sawblade AD order is no longer listed (only the China order was continued in Nov 2026). Pending: USTR proposed a Section 301 excess-capacity duty on Korea on 2026-12-03 (comments to 2027-01-05). Not in force; 232 goods would be exempt.",
        "ko": "8202.39.00(\uD1B5\uACC4\uBD80\uD638 .0010 \uB2E4\uC774\uC544\uBAAC\uB4DC \uB0A0). Annex I-B\uB294 \uD1B1\uB0A0 \uCF54\uC5B4(.0040)\uB9CC\uC774\uB77C \uC644\uC131 \uD1B1\uB0A0\uC740 301\uC870\uB85C \uD569\uACC4 12.5%. \uD55C\uAD6D\uC0B0 \uB2E4\uC774\uC544\uBAAC\uB4DC \uD1B1\uB0A0 \uBC18\uB364\uD551\uC740 \uB354 \uC774\uC0C1 \uC5C6\uC74C(2026-11 \uC911\uAD6D\uC0B0\uB9CC \uC5F0\uC7A5). \uB300\uAE30 \uC911: 2026-12-03 \uBBF8\uAD6D\uC774 \uD55C\uAD6D\uC0B0\uC5D0 \uACFC\uC789\uC0DD\uC0B0 301\uC870 \uAD00\uC138\uB97C \uC81C\uC548\uD588\uC2B5\uB2C8\uB2E4(\uC758\uACAC 2027-01-05\uAE4C\uC9C0). \uC544\uC9C1 \uC2DC\uD589 \uC804\uC774\uBA70 232 \uB300\uC0C1\uC740 \uC81C\uC678\uC548\uC785\uB2C8\uB2E4."
      },
      "source": {
        "title": "USITC HTS 8202.39.00 (HTSUS 2026 Rev.23)",
        "url": "https://hts.usitc.gov/search?query=8202.39.00"
      },
      "pref": null,
      "prefName": null
    },
    "DE": {
      "mfn": 2.7,
      "pref": 0,
      "prefName": "EU\u2013Korea FTA",
      "note": {
        "en": "Line 8202390000. One line incl. diamond blades. FTA 0%.",
        "ko": "\uC138\uBC88 8202390000. \uB2E4\uC774\uC544\uBAAC\uB4DC \uD1B1\uB0A0 \uD3EC\uD568 \uC138\uBC88 \uD558\uB098. FTA 0%"
      },
      "source": {
        "title": "EU TARIC / Access2Markets 8202390000 origin KR (2026-12-06)",
        "url": "https://ec.europa.eu/taxation_customs/dds2/taric/measures.jsp?Lang=en&SimDate=20261206&Area=KR&Taric=8202390000&LangDescr=en"
      }
    },
    "GB": {
      "mfn": 2,
      "pref": 0,
      "prefName": "UK\u2013Korea FTA",
      "note": {
        "en": "Line 8202390000. UK\u2013Korea FTA 0% instead of 2%. No UK trade remedy on this line.",
        "ko": "\uC138\uBC88 8202390000. \uC601\uAD6D-\uD55C\uAD6D FTA\uB85C 2% \uB300\uC2E0 0%. \uC774 \uC138\uBC88\uC5D0 \uC601\uAD6D \uBB34\uC5ED\uAD6C\uC81C \uC870\uCE58 \uC5C6\uC74C"
      },
      "source": {
        "title": "UK Trade Tariff 8202390000 (2026-12-06)",
        "url": "https://www.trade-tariff.service.gov.uk/commodities/8202390000"
      }
    },
    "TR": {
      "mfn": 2.7,
      "pref": 0,
      "prefName": "Korea\u2013T\xFCrkiye FTA",
      "alerts": [
        {
          "id": "tr-igv",
          "name": {
            "en": "Additional duty (\u0130GV): 0% with Korean origin proof, 25% without",
            "ko": "\uCD94\uAC00 \uAD00\uC138(\u0130GV): \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59 \uC2DC 0%, \uC5C6\uC73C\uBA74 25%"
          },
          "text": {
            "en": "Korean-origin goods pay no \u0130GV. Without Korean preferential origin proof (e.g. shipped via the EU on an A.TR) the non-preferential \u0130GV of 25% applies.",
            "ko": "\uD55C\uAD6D\uC0B0\uC740 \u0130GV\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59 \uC5C6\uC774 \uB4E4\uC5B4\uAC00\uBA74(EU\uB97C \uAC70\uCCD0 A.TR\uB85C \uB4E4\uC5B4\uAC00\uB294 \uACBD\uC6B0 \uB4F1) \uC77C\uBC18\uAD6D \u0130GV 25%\uAC00 \uBD99\uC2B5\uB2C8\uB2E4."
          },
          "source": {
            "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
            "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
          }
        }
      ],
      "note": {
        "en": "GT\u0130P 8202.39.00.00.00. One national line for circular saw blades incl. diamond blades.",
        "ko": "GT\u0130P 8202.39.00.00.00. \uB2E4\uC774\uC544\uBAAC\uB4DC \uD1B1\uB0A0 \uD3EC\uD568 \uC6D0\uD615 \uD1B1\uB0A0\uC740 \uC138\uBC88 \uD558\uB098"
      },
      "source": {
        "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
        "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
      }
    },
    "CA": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Canada\u2013Korea FTA",
      "note": {
        "en": "8202.39.00: MFN free, CKFTA free. Not listed in the steel-derivative surtax order SOR/2025-267.",
        "ko": "8202.39.00: MFN \uBB34\uC138, \uD55C-\uCE90\uB098\uB2E4 FTA \uBB34\uC138. \uCCA0\uAC15 \uD30C\uC0DD\uD488 \uCD94\uAC00\uC138(SOR/2025-267) \uB300\uC0C1 \uC138\uBC88 \uC544\uB2D8."
      },
      "source": {
        "title": "CBSA Customs Tariff T2026-3 (read 2026-12-06), Ch.82",
        "url": "https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/2026/html/03/ch82-eng.html"
      }
    },
    "JP": {
      "mfn": 0,
      "pref": 0,
      "prefName": "RCEP",
      "note": {
        "en": "8202.39.000: free (Korea RCEP column also free).",
        "ko": "8202.39.000: \uBB34\uC138 (RCEP \uD55C\uAD6D\uB3C4 \uBB34\uC138)"
      },
      "source": {
        "title": "Japan Customs: Tariff Schedule as of 2026-12-03, Ch.82",
        "url": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_82.htm"
      }
    },
    "TH": {
      "mfn": 0,
      "pref": 0,
      "prefName": "ASEAN\u2013Korea FTA",
      "note": {
        "en": "8202.39.00: free.",
        "ko": "8202.39.00: \uBB34\uC138"
      },
      "source": {
        "title": "Thai Customs Integrated Tariff Database 8202.39.00 (2026-12-06; block 000 = MoF notice s.12, AK1 = ASEAN\u2013Korea)",
        "url": "http://itd.customs.go.th/igtf/viewerImportTariff.do"
      }
    },
    "MX": {
      "mfn": 0,
      "note": {
        "en": "8202.39.02 (diamond-tipped): exempt. Mexico has no FTA with Korea, so the general LIGIE rate applies.",
        "ko": "8202.39.02 (\uB2E4\uC774\uC544\uBAAC\uB4DC \uB0A0): \uBA74\uC138. \uBA55\uC2DC\uCF54\uB294 \uD55C\uAD6D\uACFC FTA\uAC00 \uC5C6\uC5B4 \uC77C\uBC18 \uC138\uC728\uC774 \uBD99\uC2B5\uB2C8\uB2E4."
      },
      "source": {
        "title": "DOF 2022-06-07: LIGIE (Tarifa); all 17 later LIGIE decrees to DOF 2026-12-04 checked (none changes this fraction)",
        "url": "https://dof.gob.mx/2022/SEECO/SEECO_070622.pdf"
      },
      "pref": null,
      "prefName": null
    },
    "CN": {
      "mfn": 8,
      "pref": 0,
      "prefName": "China\u2013Korea FTA",
      "note": {
        "en": "China line 8202.3910. MFN 8%, China\u2013Korea FTA 0% (RCEP Korea 0%). Line for blades with diamond or CBN working parts; other blades 8202.3990, same rates. Import VAT 13%.",
        "ko": "\uC911\uAD6D \uC138\uBC88 8202.3910. \uC77C\uBC18 8%, \uD55C-\uC911 FTA 0% (RCEP \uD55C\uAD6D 0%). \uB2E4\uC774\uC544\uBAAC\uB4DC\xB7CBN \uB0A0 \uBD80\uCC29 \uD1B1\uB0A0 \uC138\uBC88. \uADF8 \uBC16\uC758 \uD1B1\uB0A0\uC740 8202.3990, \uC138\uC728 \uAC19\uC74C. \uC218\uC785 \uBD80\uAC00\uC138 13%"
      },
      "source": {
        "title": "\u4E2D\u56FD \u8D22\u653F\u90E8 \u8FDB\u51FA\u53E3\u7A0E\u5219(2026) \xB7 2026\u5E74\u5173\u7A0E\u8C03\u6574\u65B9\u6848 \u9644\u4EF61\xB76 (\u7A0E\u59D4\u4F1A\u516C\u544A2025\u5E74\u7B2C11\u53F7)",
        "url": "https://gss.mof.gov.cn/gzdt/zhengcefabu/202512/t20251231_3981044.htm"
      }
    },
    "TW": {
      "mfn": 7.5,
      "note": {
        "en": "CCC 8202.39.10.00-3, Column 1 7.5% (Korea has no FTA with Taiwan). Blades with non-steel (e.g. diamond) working part. No Taiwan anti-dumping duty on this Korean product. Trade promotion fee 0.04%, business tax 5%.",
        "ko": "CCC 8202.39.10.00-3, \uC81C1\uB780 7.5% (\uD55C\uAD6D-\uB300\uB9CC FTA \uC5C6\uC74C). \uAC15\uCCA0\uC774 \uC544\uB2CC \uB0A0(\uB2E4\uC774\uC544\uBAAC\uB4DC \uB4F1) \uBD80\uCC29 \uD1B1\uB0A0. \uB300\uB9CC\uC758 \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uCD94\uC9C4\uBB34\uC5ED\uC11C\uBE44\uC2A4\uBE44 0.04%, \uC601\uC5C5\uC138 5%"
      },
      "source": {
        "title": "\u8CA1\u653F\u90E8\u95DC\u52D9\u7F72 \u6D77\u95DC\u9032\u53E3\u7A05\u5247 112\u5E74\u7248\u5408\u8A02\u672C + \u4FEE\u6B63 112.11.29\xB7113.8.14\xB7114.6.4\xB7115.1.28 (checked 2026-12-06)",
        "url": "https://law-out.mof.gov.tw/LawContent.aspx?id=FL006328"
      },
      "pref": null,
      "prefName": null
    },
    "IN": {
      "mfn": 10,
      "pref": 0,
      "prefName": "India\u2013Korea CEPA",
      "extra": [
        {
          "id": "sws",
          "ofDuty": 10,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Social Welfare Surcharge (10% of the duty paid)",
            "ko": "\uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138 (\uB0B8 \uAE30\uBCF8\uAD00\uC138\uC758 10%)"
          },
          "source": {
            "title": "CBIC Customs Tariff 8202 39 00 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
            "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
          }
        }
      ],
      "note": {
        "en": "8202 39 00: basic duty 10%. India\u2013Korea CEPA 0% with an institution-issued certificate of origin, so the Social Welfare Surcharge is also 0. IGST 18% on value + duties (input credit for registered buyers).",
        "ko": "8202 39 00: \uAE30\uBCF8\uAD00\uC138 10%. \uD55C-\uC778\uB3C4 CEPA 0% (\uAE30\uAD00 \uBC1C\uAE09 \uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C \uD544\uC694)\uB77C \uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138\uB3C4 0. IGST 18%(\uACFC\uC138\uAC00\uACA9+\uAD00\uC138, \uB4F1\uB85D \uC0AC\uC5C5\uC790\uB294 \uACF5\uC81C)."
      },
      "source": {
        "title": "CBIC Customs Tariff 8202 39 00 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
        "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
      }
    },
    "VN": {
      "mfn": 2,
      "pref": 0,
      "prefName": "Korea\u2013Vietnam FTA",
      "note": {
        "en": "Line 8202.39.00 (circular saw blades other than with steel working part, incl. diamond-segment blades and parts). 2026 rates for Korean origin: Korea\u2013Vietnam FTA 0% (ASEAN\u2013Korea FTA 0%, RCEP 0%). VAT 8% until 2026-12-31 (Decree 174/2025), 10% from 2027. No Vietnamese anti-dumping or safeguard measure on this product from Korea (trav.gov.vn case list, 2026-12-06).",
        "ko": "\uB2E4\uC774\uC544\uBAAC\uB4DC \uC138\uADF8\uBA3C\uD2B8 \uC6D0\uD615 \uD1B1\uB0A0\uC740 8202.39.00. 2026\uB144 \uD55C\uAD6D\uC0B0: \uD55C-\uBCA0\uD2B8\uB0A8 FTA 0% (\uD55C-\uC544\uC138\uC548 0%, RCEP 0%). \uBD80\uAC00\uC138\uB294 2026-12-31\uAE4C\uC9C0 8%(\uC2DC\uD589\uB839 174/2025), 2027\uB144\uBD80\uD130 10%. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C"
      },
      "source": {
        "title": "Ngh\u1ECB \u0111\u1ECBnh 26/2023/N\u0110-CP Ph\u1EE5 l\u1EE5c II 8202.39.00 (amendments 144/2024, 73/2025, 108/2025, 199/2025 checked: line not amended) \xB7 VKFTA Ngh\u1ECB \u0111\u1ECBnh 125/2022/N\u0110-CP \xB7 AKFTA/RCEP-Korea 2026 via MOIT VNTR (2026-12-06)",
        "url": "https://vntr.moit.gov.vn/search?t=good&id=82023900&v=82023900&country%5B%5D=66"
      }
    },
    "ID": {
      "mfn": 5,
      "pref": 0,
      "prefName": "IK-CEPA",
      "note": {
        "en": "8202.39.00: MFN 5%. IK-CEPA 0%, AKFTA 0%, RCEP 0% (2026). VAT 12% on 11/12 of value = 11% effective. No anti-dumping or safeguard duty. No border import restriction listed.",
        "ko": "8202.39.00: \uC77C\uBC18 5%. IK-CEPA 0%, \uD55C-\uC544\uC138\uC548 0%, RCEP 0% (2026\uB144). \uBD80\uAC00\uC138 12% \xD7 11/12 = \uC2E4\uD6A8 11%. \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C. \uD1B5\uAD00 \uADDC\uC81C \uC5C6\uC74C."
      },
      "source": {
        "title": "INSW detail-komoditas 8202.39.00 (MFN PMK 50/2026; IK-CEPA PMK 227/2022; AKFTA PMK 45/2022 jo. 152/2023; RCEP-Korea PMK 223/2022 jo. 37/2023; checked 2026-12-06)",
        "url": "https://www.insw.go.id/intr"
      }
    },
    "SA": {
      "mfn": 5,
      "note": {
        "en": "820239000000: duty 5%. No FTA in force with Korea. VAT 15% on value + duty. ZATCA lists a SABER certificate of conformity for this line. No GCC or Saudi anti-dumping measure on this Korean product.",
        "ko": "820239000000: \uAD00\uC138 5%. \uD55C\uAD6D\uACFC \uBC1C\uD6A8\uB41C FTA \uC5C6\uC74C. \uBD80\uAC00\uC138 15% (\uACFC\uC138\uAC00\uACA9+\uAD00\uC138). SABER \uC801\uD569\uC131 \uC778\uC99D\uC11C \uD544\uC694. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC870\uCE58 \uC5C6\uC74C."
      },
      "source": {
        "title": "ZATCA Integrated Customs Tariff 820239000000 (checked 2026-12-06)",
        "url": "https://eservices.zatca.gov.sa/sites/sc/en/tariff/Pages/TariffPages/TariffSearch.aspx"
      },
      "pref": null,
      "prefName": null
    }
  },
  "8209.00": {
    "US": {
      "mfn": 4.6,
      "pref": 0,
      "prefName": "KORUS",
      "extra": [
        {
          "id": "s301fl",
          "allIn": 12.5,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Section 301 forced labor (Korea, all-in 12.5%)",
            "ko": "301\uC870 \uAC15\uC81C\uB178\uB3D9 \uAD00\uC138 (\uD55C\uAD6D\uC0B0 \uD569\uACC4 12.5%)"
          },
          "source": {
            "title": "FR 2026-15181: Section 301 forced labor, Korea all-in 12.5% from 2026-07-24 (HTSUS 9903.05.71, note 52)",
            "url": "https://www.federalregister.gov/documents/2026/07/28/2026-15181/notice-of-actions-in-section-301-investigations-of-acts-policies-and-practices-of-various-economies"
          }
        }
      ],
      "note": {
        "en": "8209.00.00 (stat. .0030 sintered carbide). Not on any Section 232 list, so the forced-labor 301 duty makes Korean goods 12.5% all-in even with KORUS. No US AD/CVD order on this product from Korea (ITA review-opportunity notices Dec 2025\u2013Nov 2026 checked). Pending: USTR proposed a Section 301 excess-capacity duty on Korea on 2026-12-03 (comments to 2027-01-05). Not in force; 232 goods would be exempt.",
        "ko": "8209.00.00(\uD1B5\uACC4\uBD80\uD638 .0030 \uCD08\uACBD). 232\uC870 \uBAA9\uB85D\uC5D0 \uC5C6\uC5B4 \uAC15\uC81C\uB178\uB3D9 301\uC870\uB85C KORUS\uB97C \uBC1B\uC544\uB3C4 \uD55C\uAD6D\uC0B0 \uD569\uACC4 12.5%\uC785\uB2C8\uB2E4. \uD55C\uAD6D\uC0B0 \uC774 \uD488\uBAA9\uC5D0 \uBBF8\uAD6D \uBC18\uB364\uD551\xB7\uC0C1\uACC4\uAD00\uC138 \uBA85\uB839 \uC5C6\uC74C (2025-12~2026-11 ITA \uACF5\uACE0 \uB300\uC870) \uB300\uAE30 \uC911: 2026-12-03 \uBBF8\uAD6D\uC774 \uD55C\uAD6D\uC0B0\uC5D0 \uACFC\uC789\uC0DD\uC0B0 301\uC870 \uAD00\uC138\uB97C \uC81C\uC548\uD588\uC2B5\uB2C8\uB2E4(\uC758\uACAC 2027-01-05\uAE4C\uC9C0). \uC544\uC9C1 \uC2DC\uD589 \uC804\uC774\uBA70 232 \uB300\uC0C1\uC740 \uC81C\uC678\uC548\uC785\uB2C8\uB2E4."
      },
      "source": {
        "title": "USITC HTS 8209.00.00 (HTSUS 2026 Rev.23)",
        "url": "https://hts.usitc.gov/search?query=8209.00.00"
      }
    },
    "DE": {
      "mfn": 2.7,
      "pref": 0,
      "prefName": "EU\u2013Korea FTA",
      "note": {
        "en": "Indexable inserts 8209 00 20. FTA 0%.",
        "ko": "\uC778\uB371\uC11C\uBE14 \uC778\uC11C\uD2B8 8209 00 20. FTA 0%"
      },
      "source": {
        "title": "EU TARIC / Access2Markets 8209002000 origin KR (2026-12-06)",
        "url": "https://ec.europa.eu/taxation_customs/dds2/taric/measures.jsp?Lang=en&SimDate=20261206&Area=KR&Taric=8209002000&LangDescr=en"
      }
    },
    "GB": {
      "mfn": 0,
      "pref": 0,
      "prefName": "UK\u2013Korea FTA",
      "note": {
        "en": "Line 8209002000. UK duty is 0% for all origins. No UK trade remedy on this line.",
        "ko": "\uC138\uBC88 8209002000. \uC601\uAD6D \uAD00\uC138\uB294 \uBAA8\uB4E0 \uB098\uB77C 0%. \uC774 \uC138\uBC88\uC5D0 \uC601\uAD6D \uBB34\uC5ED\uAD6C\uC81C \uC870\uCE58 \uC5C6\uC74C"
      },
      "source": {
        "title": "UK Trade Tariff 8209002000 (2026-12-06)",
        "url": "https://www.trade-tariff.service.gov.uk/commodities/8209002000"
      }
    },
    "TR": {
      "mfn": 2.7,
      "pref": 0,
      "prefName": "Korea\u2013T\xFCrkiye FTA",
      "alerts": [
        {
          "id": "tr-igv",
          "name": {
            "en": "Additional duty (\u0130GV): 0% with Korean origin proof, 8.3% without",
            "ko": "\uCD94\uAC00 \uAD00\uC138(\u0130GV): \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59 \uC2DC 0%, \uC5C6\uC73C\uBA74 8.3%"
          },
          "text": {
            "en": "Korean-origin goods pay no \u0130GV. Without Korean preferential origin proof (e.g. shipped via the EU on an A.TR) the non-preferential \u0130GV of 8.3% applies.",
            "ko": "\uD55C\uAD6D\uC0B0\uC740 \u0130GV\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59 \uC5C6\uC774 \uB4E4\uC5B4\uAC00\uBA74(EU\uB97C \uAC70\uCCD0 A.TR\uB85C \uB4E4\uC5B4\uAC00\uB294 \uACBD\uC6B0 \uB4F1) \uC77C\uBC18\uAD6D \u0130GV 8.3%\uAC00 \uBD99\uC2B5\uB2C8\uB2E4."
          },
          "source": {
            "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
            "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
          }
        }
      ],
      "note": {
        "en": "GT\u0130P 8209.00.20.00.00. Indexable inserts are 8209.00.20.",
        "ko": "GT\u0130P 8209.00.20.00.00. \uC778\uB371\uC11C\uBE14 \uC778\uC11C\uD2B8\uB294 8209.00.20"
      },
      "source": {
        "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
        "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
      }
    },
    "CA": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Canada\u2013Korea FTA",
      "note": {
        "en": "8209.00.00: MFN free, CKFTA free. Not listed in the steel-derivative surtax order SOR/2025-267.",
        "ko": "8209.00.00: MFN \uBB34\uC138, \uD55C-\uCE90\uB098\uB2E4 FTA \uBB34\uC138. \uCCA0\uAC15 \uD30C\uC0DD\uD488 \uCD94\uAC00\uC138(SOR/2025-267) \uB300\uC0C1 \uC138\uBC88 \uC544\uB2D8."
      },
      "source": {
        "title": "CBSA Customs Tariff T2026-3 (read 2026-12-06), Ch.82",
        "url": "https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/2026/html/03/ch82-eng.html"
      }
    },
    "JP": {
      "mfn": 0,
      "pref": 0,
      "prefName": "RCEP",
      "note": {
        "en": "8209.00.010 (throw-away tips).",
        "ko": "8209.00.010 (\uC778\uC11C\uD2B8 \uD301)"
      },
      "source": {
        "title": "Japan Customs: Tariff Schedule as of 2026-12-03, Ch.82",
        "url": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_82.htm"
      }
    },
    "TH": {
      "mfn": 10,
      "pref": 0,
      "prefName": "ASEAN\u2013Korea FTA",
      "note": {
        "en": "8209.00.00: 10%.",
        "ko": "8209.00.00: 10%"
      },
      "source": {
        "title": "Thai Customs Integrated Tariff Database 8209.00.00 (2026-12-06; block 000 = MoF notice s.12, AK1 = ASEAN\u2013Korea)",
        "url": "http://itd.customs.go.th/igtf/viewerImportTariff.do"
      }
    },
    "MX": {
      "mfn": 0,
      "note": {
        "en": "8209.00.01: exempt. Mexico has no FTA with Korea, so the general LIGIE rate applies.",
        "ko": "8209.00.01: \uBA74\uC138. \uBA55\uC2DC\uCF54\uB294 \uD55C\uAD6D\uACFC FTA\uAC00 \uC5C6\uC5B4 \uC77C\uBC18 \uC138\uC728\uC774 \uBD99\uC2B5\uB2C8\uB2E4."
      },
      "source": {
        "title": "DOF 2022-06-07: LIGIE (Tarifa); all 17 later LIGIE decrees to DOF 2026-12-04 checked (none changes this fraction)",
        "url": "https://dof.gob.mx/2022/SEECO/SEECO_070622.pdf"
      },
      "pref": null,
      "prefName": null
    },
    "CN": {
      "mfn": 8,
      "pref": 1.6,
      "prefName": "China\u2013Korea FTA",
      "note": {
        "en": "China line 8209.0030. MFN 8%, China\u2013Korea FTA 1.6% (RCEP Korea 5.3%). Inserts taken as tips (\u5200\u5934). If customs files them as plates 8209.0010, FTA is 0% (RCEP 4%); MFN 8% either way. Import VAT 13%.",
        "ko": "\uC911\uAD6D \uC138\uBC88 8209.0030. \uC77C\uBC18 8%, \uD55C-\uC911 FTA 1.6% (RCEP \uD55C\uAD6D 5.3%). \uC778\uC11C\uD2B8\uB97C \u5200\u5934(\uD301)\uB85C \uBD04. \uC138\uAD00\uC774 \uD310(\u677F) 8209.0010\uC73C\uB85C \uBCF4\uBA74 FTA 0% (RCEP 4%). \uC77C\uBC18\uC138\uC728\uC740 \uC5B4\uB290 \uCABD\uC774\uB4E0 8%. \uC218\uC785 \uBD80\uAC00\uC138 13%"
      },
      "source": {
        "title": "\u4E2D\u56FD \u8D22\u653F\u90E8 \u8FDB\u51FA\u53E3\u7A0E\u5219(2026) \xB7 2026\u5E74\u5173\u7A0E\u8C03\u6574\u65B9\u6848 \u9644\u4EF61\xB76 (\u7A0E\u59D4\u4F1A\u516C\u544A2025\u5E74\u7B2C11\u53F7)",
        "url": "https://gss.mof.gov.cn/gzdt/zhengcefabu/202512/t20251231_3981044.htm"
      }
    },
    "TW": {
      "mfn": 0,
      "note": {
        "en": "CCC 8209.00.10.00-1, Column 1 free (0%) (Korea has no FTA with Taiwan). Tungsten carbide line. No Taiwan anti-dumping duty on this Korean product. Trade promotion fee 0.04%, business tax 5%.",
        "ko": "CCC 8209.00.10.00-1, \uC81C1\uB780 \uBA74\uC138(0%) (\uD55C\uAD6D-\uB300\uB9CC FTA \uC5C6\uC74C). \uD145\uC2A4\uD150 \uCE74\uBC14\uC774\uB4DC \uC138\uBC88. \uB300\uB9CC\uC758 \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uCD94\uC9C4\uBB34\uC5ED\uC11C\uBE44\uC2A4\uBE44 0.04%, \uC601\uC5C5\uC138 5%"
      },
      "source": {
        "title": "\u8CA1\u653F\u90E8\u95DC\u52D9\u7F72 \u6D77\u95DC\u9032\u53E3\u7A05\u5247 112\u5E74\u7248\u5408\u8A02\u672C + \u4FEE\u6B63 112.11.29\xB7113.8.14\xB7114.6.4\xB7115.1.28 (checked 2026-12-06)",
        "url": "https://law-out.mof.gov.tw/LawContent.aspx?id=FL006328"
      },
      "pref": null,
      "prefName": null
    },
    "IN": {
      "mfn": 10,
      "pref": 0,
      "prefName": "India\u2013Korea CEPA",
      "extra": [
        {
          "id": "sws",
          "ofDuty": 10,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Social Welfare Surcharge (10% of the duty paid)",
            "ko": "\uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138 (\uB0B8 \uAE30\uBCF8\uAD00\uC138\uC758 10%)"
          },
          "source": {
            "title": "CBIC Customs Tariff 8209 00 90 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
            "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
          }
        }
      ],
      "note": {
        "en": "8209 00 90 (tungsten carbide tips: 8209 00 10): basic duty 10%. India\u2013Korea CEPA 0% with an institution-issued certificate of origin, so the Social Welfare Surcharge is also 0. IGST 18% on value + duties (input credit for registered buyers).",
        "ko": "8209 00 90 (tungsten carbide tips: 8209 00 10): \uAE30\uBCF8\uAD00\uC138 10%. \uD55C-\uC778\uB3C4 CEPA 0% (\uAE30\uAD00 \uBC1C\uAE09 \uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C \uD544\uC694)\uB77C \uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138\uB3C4 0. IGST 18%(\uACFC\uC138\uAC00\uACA9+\uAD00\uC138, \uB4F1\uB85D \uC0AC\uC5C5\uC790\uB294 \uACF5\uC81C)."
      },
      "source": {
        "title": "CBIC Customs Tariff 8209 00 90 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
        "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
      }
    },
    "VN": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Korea\u2013Vietnam FTA",
      "note": {
        "en": "Line 8209.00.00 (cemented carbide / cermet inserts, unmounted). 2026 rates for Korean origin: Korea\u2013Vietnam FTA 0% (ASEAN\u2013Korea FTA 0%, RCEP 0%). VAT 8% until 2026-12-31 (Decree 174/2025), 10% from 2027. No Vietnamese anti-dumping or safeguard measure on this product from Korea (trav.gov.vn case list, 2026-12-06).",
        "ko": "\uCD08\uACBD \uC778\uC11C\uD2B8\uB294 8209.00.00. 2026\uB144 \uD55C\uAD6D\uC0B0: \uD55C-\uBCA0\uD2B8\uB0A8 FTA 0% (\uD55C-\uC544\uC138\uC548 0%, RCEP 0%). \uBD80\uAC00\uC138\uB294 2026-12-31\uAE4C\uC9C0 8%(\uC2DC\uD589\uB839 174/2025), 2027\uB144\uBD80\uD130 10%. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C"
      },
      "source": {
        "title": "Ngh\u1ECB \u0111\u1ECBnh 26/2023/N\u0110-CP Ph\u1EE5 l\u1EE5c II 8209.00.00 (amendments 144/2024, 73/2025, 108/2025, 199/2025 checked: line not amended) \xB7 VKFTA Ngh\u1ECB \u0111\u1ECBnh 125/2022/N\u0110-CP \xB7 AKFTA/RCEP-Korea 2026 via MOIT VNTR (2026-12-06)",
        "url": "https://vntr.moit.gov.vn/search?t=good&id=82090000&v=82090000&country%5B%5D=66"
      }
    },
    "ID": {
      "mfn": 5,
      "pref": 0,
      "prefName": "IK-CEPA",
      "note": {
        "en": "8209.00.00: MFN 5%. IK-CEPA 0%, AKFTA 0%, RCEP 2% (2026). VAT 12% on 11/12 of value = 11% effective. No anti-dumping or safeguard duty. No border import restriction listed.",
        "ko": "8209.00.00: \uC77C\uBC18 5%. IK-CEPA 0%, \uD55C-\uC544\uC138\uC548 0%, RCEP 2% (2026\uB144). \uBD80\uAC00\uC138 12% \xD7 11/12 = \uC2E4\uD6A8 11%. \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C. \uD1B5\uAD00 \uADDC\uC81C \uC5C6\uC74C."
      },
      "source": {
        "title": "INSW detail-komoditas 8209.00.00 (MFN PMK 50/2026; IK-CEPA PMK 227/2022; AKFTA PMK 45/2022 jo. 152/2023; RCEP-Korea PMK 223/2022 jo. 37/2023; checked 2026-12-06)",
        "url": "https://www.insw.go.id/intr"
      }
    },
    "SA": {
      "mfn": 5,
      "note": {
        "en": "820900000000: duty 5%. No FTA in force with Korea. VAT 15% on value + duty. ZATCA lists a SABER certificate of conformity for this line. No GCC or Saudi anti-dumping measure on this Korean product.",
        "ko": "820900000000: \uAD00\uC138 5%. \uD55C\uAD6D\uACFC \uBC1C\uD6A8\uB41C FTA \uC5C6\uC74C. \uBD80\uAC00\uC138 15% (\uACFC\uC138\uAC00\uACA9+\uAD00\uC138). SABER \uC801\uD569\uC131 \uC778\uC99D\uC11C \uD544\uC694. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC870\uCE58 \uC5C6\uC74C."
      },
      "source": {
        "title": "ZATCA Integrated Customs Tariff 820900000000 (checked 2026-12-06)",
        "url": "https://eservices.zatca.gov.sa/sites/sc/en/tariff/Pages/TariffPages/TariffSearch.aspx"
      },
      "pref": null,
      "prefName": null
    }
  },
  "8207.40": {
    "US": {
      "mfn": 5.7,
      "pref": 0,
      "prefName": "KORUS",
      "extra": [
        {
          "id": "s301fl",
          "allIn": 12.5,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Section 301 forced labor (Korea, all-in 12.5%)",
            "ko": "301\uC870 \uAC15\uC81C\uB178\uB3D9 \uAD00\uC138 (\uD55C\uAD6D\uC0B0 \uD569\uACC4 12.5%)"
          },
          "source": {
            "title": "FR 2026-15181: Section 301 forced labor, Korea all-in 12.5% from 2026-07-24 (HTSUS 9903.05.71, note 52)",
            "url": "https://www.federalregister.gov/documents/2026/07/28/2026-15181/notice-of-actions-in-section-301-investigations-of-acts-policies-and-practices-of-various-economies"
          }
        }
      ],
      "note": {
        "en": "8207.40.30 (cutting part over 0.2% Cr/Mo/W, true of HSS and carbide). Not on any Section 232 list, so the forced-labor 301 duty makes Korean goods 12.5% all-in even with KORUS. No US AD/CVD order on this product from Korea (ITA review-opportunity notices Dec 2025\u2013Nov 2026 checked). Pending: USTR proposed a Section 301 excess-capacity duty on Korea on 2026-12-03 (comments to 2027-01-05). Not in force; 232 goods would be exempt.",
        "ko": "8207.40.30(\uC808\uC0AD\uBD80 \uD06C\uB86C\xB7\uBAB0\uB9AC\uBE0C\uB374\xB7\uD145\uC2A4\uD150 0.2% \uCD08\uACFC, \uACE0\uC18D\uB3C4\uAC15\xB7\uCD08\uACBD \uD574\uB2F9). 232\uC870 \uBAA9\uB85D\uC5D0 \uC5C6\uC5B4 \uAC15\uC81C\uB178\uB3D9 301\uC870\uB85C KORUS\uB97C \uBC1B\uC544\uB3C4 \uD55C\uAD6D\uC0B0 \uD569\uACC4 12.5%\uC785\uB2C8\uB2E4. \uD55C\uAD6D\uC0B0 \uC774 \uD488\uBAA9\uC5D0 \uBBF8\uAD6D \uBC18\uB364\uD551\xB7\uC0C1\uACC4\uAD00\uC138 \uBA85\uB839 \uC5C6\uC74C (2025-12~2026-11 ITA \uACF5\uACE0 \uB300\uC870) \uB300\uAE30 \uC911: 2026-12-03 \uBBF8\uAD6D\uC774 \uD55C\uAD6D\uC0B0\uC5D0 \uACFC\uC789\uC0DD\uC0B0 301\uC870 \uAD00\uC138\uB97C \uC81C\uC548\uD588\uC2B5\uB2C8\uB2E4(\uC758\uACAC 2027-01-05\uAE4C\uC9C0). \uC544\uC9C1 \uC2DC\uD589 \uC804\uC774\uBA70 232 \uB300\uC0C1\uC740 \uC81C\uC678\uC548\uC785\uB2C8\uB2E4."
      },
      "source": {
        "title": "USITC HTS 8207.40.30 (HTSUS 2026 Rev.23)",
        "url": "https://hts.usitc.gov/search?query=8207.40.30"
      }
    },
    "DE": {
      "mfn": 2.7,
      "pref": 0,
      "prefName": "EU\u2013Korea FTA",
      "note": {
        "en": "Taps for metal 8207 40 10. FTA 0%.",
        "ko": "\uAE08\uC18D\uC6A9 \uD0ED 8207 40 10. FTA 0%"
      },
      "source": {
        "title": "EU TARIC / Access2Markets 8207401000 origin KR (2026-12-06)",
        "url": "https://ec.europa.eu/taxation_customs/dds2/taric/measures.jsp?Lang=en&SimDate=20261206&Area=KR&Taric=8207401000&LangDescr=en"
      }
    },
    "GB": {
      "mfn": 0,
      "pref": 0,
      "prefName": "UK\u2013Korea FTA",
      "note": {
        "en": "Line 8207401000. UK duty is 0% for all origins. No UK trade remedy on this line.",
        "ko": "\uC138\uBC88 8207401000. \uC601\uAD6D \uAD00\uC138\uB294 \uBAA8\uB4E0 \uB098\uB77C 0%. \uC774 \uC138\uBC88\uC5D0 \uC601\uAD6D \uBB34\uC5ED\uAD6C\uC81C \uC870\uCE58 \uC5C6\uC74C"
      },
      "source": {
        "title": "UK Trade Tariff 8207401000 (2026-12-06)",
        "url": "https://www.trade-tariff.service.gov.uk/commodities/8207401000"
      }
    },
    "TR": {
      "mfn": 2.7,
      "pref": 0,
      "prefName": "Korea\u2013T\xFCrkiye FTA",
      "alerts": [
        {
          "id": "tr-igv",
          "name": {
            "en": "No additional duty (\u0130GV) on this line",
            "ko": "\uC774 \uC138\uBC88\uC740 \uCD94\uAC00 \uAD00\uC138(\u0130GV) \uC5C6\uC74C"
          },
          "text": {
            "en": "HSS taps (line .10.10.00, 'of iron') are not in \u0130GV Annex 1. If customs classes carbide taps as .10.90.00 ('other'), 8.8% \u0130GV applies without Korean origin proof.",
            "ko": "\uACE0\uC18D\uB3C4\uAC15 \uD0ED(.10.10.00, '\uCCA0\uC81C')\uC740 \u0130GV \uBD80\uC18D\uC11C 1\uC5D0 \uC5C6\uC74C. \uCD08\uACBD \uD0ED\uC744 .10.90.00(\uAE30\uD0C0)\uC73C\uB85C \uBCF4\uBA74 \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59\uC774 \uC5C6\uC744 \uB54C \u0130GV 8.8%"
          },
          "source": {
            "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
            "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
          }
        }
      ],
      "note": {
        "en": "GT\u0130P 8207.40.10.10.00. Tapping tools split into .10.10.00 'of iron' (HSS) and .10.90.00 'other' (carbide); both 2.7%.",
        "ko": "GT\u0130P 8207.40.10.10.00. \uD0ED\uC740 .10.10.00(\uCCA0\uC81C, \uACE0\uC18D\uB3C4\uAC15)\uACFC .10.90.00(\uAE30\uD0C0, \uCD08\uACBD)\uC73C\uB85C \uB098\uB258\uBA70 \uAD00\uC138\uB294 \uB458 \uB2E4 2.7%"
      },
      "source": {
        "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
        "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
      }
    },
    "CA": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Canada\u2013Korea FTA",
      "note": {
        "en": "8207.40.00: MFN free, CKFTA free. Not listed in the steel-derivative surtax order SOR/2025-267.",
        "ko": "8207.40.00: MFN \uBB34\uC138, \uD55C-\uCE90\uB098\uB2E4 FTA \uBB34\uC138. \uCCA0\uAC15 \uD30C\uC0DD\uD488 \uCD94\uAC00\uC138(SOR/2025-267) \uB300\uC0C1 \uC138\uBC88 \uC544\uB2D8."
      },
      "source": {
        "title": "CBSA Customs Tariff T2026-3 (read 2026-12-06), Ch.82",
        "url": "https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/2026/html/03/ch82-eng.html"
      }
    },
    "JP": {
      "mfn": 0,
      "pref": 0,
      "prefName": "RCEP",
      "note": {
        "en": "8207.40.000: free (Korea RCEP column also free).",
        "ko": "8207.40.000: \uBB34\uC138 (RCEP \uD55C\uAD6D\uB3C4 \uBB34\uC138)"
      },
      "source": {
        "title": "Japan Customs: Tariff Schedule as of 2026-12-03, Ch.82",
        "url": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_82.htm"
      }
    },
    "TH": {
      "mfn": 10,
      "pref": 0,
      "prefName": "ASEAN\u2013Korea FTA",
      "note": {
        "en": "8207.40.00: 10%.",
        "ko": "8207.40.00: 10%"
      },
      "source": {
        "title": "Thai Customs Integrated Tariff Database 8207.40.00 (2026-12-06; block 000 = MoF notice s.12, AK1 = ASEAN\u2013Korea)",
        "url": "http://itd.customs.go.th/igtf/viewerImportTariff.do"
      }
    },
    "MX": {
      "mfn": 0,
      "note": {
        "en": "8207.40.04: exempt. Mexico has no FTA with Korea, so the general LIGIE rate applies.",
        "ko": "8207.40.04: \uBA74\uC138. \uBA55\uC2DC\uCF54\uB294 \uD55C\uAD6D\uACFC FTA\uAC00 \uC5C6\uC5B4 \uC77C\uBC18 \uC138\uC728\uC774 \uBD99\uC2B5\uB2C8\uB2E4."
      },
      "source": {
        "title": "DOF 2022-06-07: LIGIE (Tarifa); all 17 later LIGIE decrees to DOF 2026-12-04 checked (none changes this fraction)",
        "url": "https://dof.gob.mx/2022/SEECO/SEECO_070622.pdf"
      },
      "pref": null,
      "prefName": null
    },
    "CN": {
      "mfn": 8,
      "note": {
        "en": "China line 8207.4000. MFN 8%. Neither the China\u2013Korea FTA nor RCEP gives Korea a cut on this line. Import VAT 13%.",
        "ko": "\uC911\uAD6D \uC138\uBC88 8207.4000. \uC77C\uBC18 8%. \uD55C-\uC911 FTA\xB7RCEP \uBAA8\uB450 \uD55C\uAD6D \uC591\uD5C8 \uC5C6\uC74C. \uC218\uC785 \uBD80\uAC00\uC138 13%"
      },
      "source": {
        "title": "\u4E2D\u56FD \u8D22\u653F\u90E8 \u8FDB\u51FA\u53E3\u7A0E\u5219(2026) \xB7 2026\u5E74\u5173\u7A0E\u8C03\u6574\u65B9\u6848 \u9644\u4EF61\xB76 (\u7A0E\u59D4\u4F1A\u516C\u544A2025\u5E74\u7B2C11\u53F7)",
        "url": "https://gss.mof.gov.cn/gzdt/zhengcefabu/202512/t20251231_3981044.htm"
      },
      "pref": null,
      "prefName": null
    },
    "TW": {
      "mfn": 10,
      "note": {
        "en": "CCC 8207.40.00.00-7, Column 1 10% (Korea has no FTA with Taiwan). No Taiwan anti-dumping duty on this Korean product. Trade promotion fee 0.04%, business tax 5%.",
        "ko": "CCC 8207.40.00.00-7, \uC81C1\uB780 10% (\uD55C\uAD6D-\uB300\uB9CC FTA \uC5C6\uC74C). \uB300\uB9CC\uC758 \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uCD94\uC9C4\uBB34\uC5ED\uC11C\uBE44\uC2A4\uBE44 0.04%, \uC601\uC5C5\uC138 5%"
      },
      "source": {
        "title": "\u8CA1\u653F\u90E8\u95DC\u52D9\u7F72 \u6D77\u95DC\u9032\u53E3\u7A05\u5247 112\u5E74\u7248\u5408\u8A02\u672C + \u4FEE\u6B63 112.11.29\xB7113.8.14\xB7114.6.4\xB7115.1.28 (checked 2026-12-06)",
        "url": "https://law-out.mof.gov.tw/LawContent.aspx?id=FL006328"
      },
      "pref": null,
      "prefName": null
    },
    "IN": {
      "mfn": 10,
      "pref": 0,
      "prefName": "India\u2013Korea CEPA",
      "extra": [
        {
          "id": "sws",
          "ofDuty": 10,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Social Welfare Surcharge (10% of the duty paid)",
            "ko": "\uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138 (\uB0B8 \uAE30\uBCF8\uAD00\uC138\uC758 10%)"
          },
          "source": {
            "title": "CBIC Customs Tariff 8207 40 90 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
            "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
          }
        }
      ],
      "note": {
        "en": "8207 40 90: basic duty 10%. India\u2013Korea CEPA 0% with an institution-issued certificate of origin, so the Social Welfare Surcharge is also 0. IGST 18% on value + duties (input credit for registered buyers).",
        "ko": "8207 40 90: \uAE30\uBCF8\uAD00\uC138 10%. \uD55C-\uC778\uB3C4 CEPA 0% (\uAE30\uAD00 \uBC1C\uAE09 \uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C \uD544\uC694)\uB77C \uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138\uB3C4 0. IGST 18%(\uACFC\uC138\uAC00\uACA9+\uAD00\uC138, \uB4F1\uB85D \uC0AC\uC5C5\uC790\uB294 \uACF5\uC81C)."
      },
      "source": {
        "title": "CBIC Customs Tariff 8207 40 90 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
        "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
      }
    },
    "VN": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Korea\u2013Vietnam FTA",
      "note": {
        "en": "Line 8207.40.00 (tapping/threading tools). 2026 rates for Korean origin: Korea\u2013Vietnam FTA 0% (ASEAN\u2013Korea FTA 0%, RCEP 0%). VAT 8% until 2026-12-31 (Decree 174/2025), 10% from 2027. No Vietnamese anti-dumping or safeguard measure on this product from Korea (trav.gov.vn case list, 2026-12-06).",
        "ko": "\uD0ED\xB7\uB2E4\uC774\uC2A4\uB294 8207.40.00. 2026\uB144 \uD55C\uAD6D\uC0B0: \uD55C-\uBCA0\uD2B8\uB0A8 FTA 0% (\uD55C-\uC544\uC138\uC548 0%, RCEP 0%). \uBD80\uAC00\uC138\uB294 2026-12-31\uAE4C\uC9C0 8%(\uC2DC\uD589\uB839 174/2025), 2027\uB144\uBD80\uD130 10%. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C"
      },
      "source": {
        "title": "Ngh\u1ECB \u0111\u1ECBnh 26/2023/N\u0110-CP Ph\u1EE5 l\u1EE5c II 8207.40.00 (amendments 144/2024, 73/2025, 108/2025, 199/2025 checked: line not amended) \xB7 VKFTA Ngh\u1ECB \u0111\u1ECBnh 125/2022/N\u0110-CP \xB7 AKFTA/RCEP-Korea 2026 via MOIT VNTR (2026-12-06)",
        "url": "https://vntr.moit.gov.vn/search?t=good&id=82074000&v=82074000&country%5B%5D=66"
      }
    },
    "ID": {
      "mfn": 0,
      "pref": 0,
      "prefName": "IK-CEPA",
      "note": {
        "en": "8207.40.00: MFN 0%. IK-CEPA 0%, AKFTA 0%, RCEP 0% (2026). VAT 12% on 11/12 of value = 11% effective. No anti-dumping or safeguard duty. No border import restriction listed. MFN is already 0.",
        "ko": "8207.40.00: \uC77C\uBC18 0%. IK-CEPA 0%, \uD55C-\uC544\uC138\uC548 0%, RCEP 0% (2026\uB144). \uBD80\uAC00\uC138 12% \xD7 11/12 = \uC2E4\uD6A8 11%. \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C. \uD1B5\uAD00 \uADDC\uC81C \uC5C6\uC74C. \uC77C\uBC18 \uAD00\uC138\uBD80\uD130 0%"
      },
      "source": {
        "title": "INSW detail-komoditas 8207.40.00 (MFN PMK 50/2026; IK-CEPA PMK 227/2022; AKFTA PMK 45/2022 jo. 152/2023; RCEP-Korea PMK 223/2022 jo. 37/2023; checked 2026-12-06)",
        "url": "https://www.insw.go.id/intr"
      }
    },
    "SA": {
      "mfn": 5,
      "note": {
        "en": "820740000000: duty 5%. No FTA in force with Korea. VAT 15% on value + duty. ZATCA lists a SABER certificate of conformity for this line. No GCC or Saudi anti-dumping measure on this Korean product.",
        "ko": "820740000000: \uAD00\uC138 5%. \uD55C\uAD6D\uACFC \uBC1C\uD6A8\uB41C FTA \uC5C6\uC74C. \uBD80\uAC00\uC138 15% (\uACFC\uC138\uAC00\uACA9+\uAD00\uC138). SABER \uC801\uD569\uC131 \uC778\uC99D\uC11C \uD544\uC694. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC870\uCE58 \uC5C6\uC74C."
      },
      "source": {
        "title": "ZATCA Integrated Customs Tariff 820740000000 (checked 2026-12-06)",
        "url": "https://eservices.zatca.gov.sa/sites/sc/en/tariff/Pages/TariffPages/TariffSearch.aspx"
      },
      "pref": null,
      "prefName": null
    }
  },
  "6805.10": {
    "US": {
      "mfn": 0,
      "extra": [
        {
          "id": "s301fl",
          "allIn": 12.5,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Section 301 forced labor (Korea, all-in 12.5%)",
            "ko": "301\uC870 \uAC15\uC81C\uB178\uB3D9 \uAD00\uC138 (\uD55C\uAD6D\uC0B0 \uD569\uACC4 12.5%)"
          },
          "source": {
            "title": "FR 2026-15181: Section 301 forced labor, Korea all-in 12.5% from 2026-07-24 (HTSUS 9903.05.71, note 52)",
            "url": "https://www.federalregister.gov/documents/2026/07/28/2026-15181/notice-of-actions-in-section-301-investigations-of-acts-policies-and-practices-of-various-economies"
          }
        }
      ],
      "note": {
        "en": "6805.10.00 (MFN free). Not on any Section 232 list, so the forced-labor 301 duty makes Korean goods 12.5% all-in even with KORUS. No US AD/CVD order on this product from Korea (ITA review-opportunity notices Dec 2025\u2013Nov 2026 checked). Pending: USTR proposed a Section 301 excess-capacity duty on Korea on 2026-12-03 (comments to 2027-01-05). Not in force; 232 goods would be exempt.",
        "ko": "6805.10.00(\uC77C\uBC18 \uBB34\uC138). 232\uC870 \uBAA9\uB85D\uC5D0 \uC5C6\uC5B4 \uAC15\uC81C\uB178\uB3D9 301\uC870\uB85C KORUS\uB97C \uBC1B\uC544\uB3C4 \uD55C\uAD6D\uC0B0 \uD569\uACC4 12.5%\uC785\uB2C8\uB2E4. \uD55C\uAD6D\uC0B0 \uC774 \uD488\uBAA9\uC5D0 \uBBF8\uAD6D \uBC18\uB364\uD551\xB7\uC0C1\uACC4\uAD00\uC138 \uBA85\uB839 \uC5C6\uC74C (2025-12~2026-11 ITA \uACF5\uACE0 \uB300\uC870) \uB300\uAE30 \uC911: 2026-12-03 \uBBF8\uAD6D\uC774 \uD55C\uAD6D\uC0B0\uC5D0 \uACFC\uC789\uC0DD\uC0B0 301\uC870 \uAD00\uC138\uB97C \uC81C\uC548\uD588\uC2B5\uB2C8\uB2E4(\uC758\uACAC 2027-01-05\uAE4C\uC9C0). \uC544\uC9C1 \uC2DC\uD589 \uC804\uC774\uBA70 232 \uB300\uC0C1\uC740 \uC81C\uC678\uC548\uC785\uB2C8\uB2E4."
      },
      "source": {
        "title": "USITC HTS 6805.10.00 (HTSUS 2026 Rev.23)",
        "url": "https://hts.usitc.gov/search?query=6805.10.00"
      },
      "pref": null,
      "prefName": null
    },
    "DE": {
      "mfn": 1.7,
      "pref": 0,
      "prefName": "EU\u2013Korea FTA",
      "note": {
        "en": "Line 6805100000. FTA 0% instead of 1.7%.",
        "ko": "\uC138\uBC88 6805100000. 1.7% \uB300\uC2E0 FTA 0%"
      },
      "source": {
        "title": "EU TARIC / Access2Markets 6805100000 origin KR (2026-12-06)",
        "url": "https://ec.europa.eu/taxation_customs/dds2/taric/measures.jsp?Lang=en&SimDate=20261206&Area=KR&Taric=6805100000&LangDescr=en"
      }
    },
    "GB": {
      "mfn": 0,
      "pref": 0,
      "prefName": "UK\u2013Korea FTA",
      "note": {
        "en": "Line 6805100000. UK duty is 0% for all origins. No UK trade remedy on this line.",
        "ko": "\uC138\uBC88 6805100000. \uC601\uAD6D \uAD00\uC138\uB294 \uBAA8\uB4E0 \uB098\uB77C 0%. \uC774 \uC138\uBC88\uC5D0 \uC601\uAD6D \uBB34\uC5ED\uAD6C\uC81C \uC870\uCE58 \uC5C6\uC74C"
      },
      "source": {
        "title": "UK Trade Tariff 6805100000 (2026-12-06)",
        "url": "https://www.trade-tariff.service.gov.uk/commodities/6805100000"
      }
    },
    "TR": {
      "mfn": 1.7,
      "pref": 0,
      "prefName": "Korea\u2013T\xFCrkiye FTA",
      "alerts": [
        {
          "id": "tr-igv",
          "name": {
            "en": "Additional duty (\u0130GV): 0% with Korean origin proof, 10% without",
            "ko": "\uCD94\uAC00 \uAD00\uC138(\u0130GV): \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59 \uC2DC 0%, \uC5C6\uC73C\uBA74 10%"
          },
          "text": {
            "en": "Korean-origin goods pay no \u0130GV. Without Korean preferential origin proof (e.g. shipped via the EU on an A.TR) the non-preferential \u0130GV of 10% applies.",
            "ko": "\uD55C\uAD6D\uC0B0\uC740 \u0130GV\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59 \uC5C6\uC774 \uB4E4\uC5B4\uAC00\uBA74(EU\uB97C \uAC70\uCCD0 A.TR\uB85C \uB4E4\uC5B4\uAC00\uB294 \uACBD\uC6B0 \uB4F1) \uC77C\uBC18\uAD6D \u0130GV 10%\uAC00 \uBD99\uC2B5\uB2C8\uB2E4."
          },
          "source": {
            "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
            "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
          }
        }
      ],
      "note": {
        "en": "GT\u0130P 6805.10.00.00.00. One national line for abrasives on woven fabric.",
        "ko": "GT\u0130P 6805.10.00.00.00. \uC9C1\uBB3C \uBC14\uD0D5 \uC5F0\uB9C8\uC7AC\uB294 \uC138\uBC88 \uD558\uB098"
      },
      "source": {
        "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
        "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
      }
    },
    "CA": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Canada\u2013Korea FTA",
      "note": {
        "en": "6805.10.00: MFN free, CKFTA free. Not listed in the steel-derivative surtax order SOR/2025-267.",
        "ko": "6805.10.00: MFN \uBB34\uC138, \uD55C-\uCE90\uB098\uB2E4 FTA \uBB34\uC138. \uCCA0\uAC15 \uD30C\uC0DD\uD488 \uCD94\uAC00\uC138(SOR/2025-267) \uB300\uC0C1 \uC138\uBC88 \uC544\uB2D8."
      },
      "source": {
        "title": "CBSA Customs Tariff T2026-3 (read 2026-12-06), Ch.68",
        "url": "https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/2026/html/03/ch68-eng.html"
      }
    },
    "JP": {
      "mfn": 3.5,
      "pref": 0,
      "prefName": "RCEP",
      "note": {
        "en": "Line 6805.10.000. General 5.2%, WTO 3.5% applied; Korea (RCEP) free.",
        "ko": "\uC138\uBC88 6805.10.000. \uAE30\uBCF8 5.2%, WTO 3.5% \uC801\uC6A9. RCEP \uD55C\uAD6D \uBB34\uC138"
      },
      "source": {
        "title": "Japan Customs: Tariff Schedule as of 2026-12-03, Ch.68",
        "url": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_68.htm"
      }
    },
    "TH": {
      "mfn": 10,
      "pref": 0,
      "prefName": "ASEAN\u2013Korea FTA",
      "note": {
        "en": "6805.10.00: 10%.",
        "ko": "6805.10.00: 10%"
      },
      "source": {
        "title": "Thai Customs Integrated Tariff Database 6805.10.00 (2026-12-06; block 000 = MoF notice s.12, AK1 = ASEAN\u2013Korea)",
        "url": "http://itd.customs.go.th/igtf/viewerImportTariff.do"
      }
    },
    "MX": {
      "mfn": 5,
      "note": {
        "en": "6805.10.01: 5%. Mexico has no FTA with Korea, so the general LIGIE rate applies.",
        "ko": "6805.10.01: 5%. \uBA55\uC2DC\uCF54\uB294 \uD55C\uAD6D\uACFC FTA\uAC00 \uC5C6\uC5B4 \uC77C\uBC18 \uC138\uC728\uC774 \uBD99\uC2B5\uB2C8\uB2E4."
      },
      "source": {
        "title": "DOF 2022-06-07: LIGIE (Tarifa); all 17 later LIGIE decrees to DOF 2026-12-04 checked (none changes this fraction)",
        "url": "https://dof.gob.mx/2022/SEECO/SEECO_070622.pdf"
      },
      "pref": null,
      "prefName": null
    },
    "CN": {
      "mfn": 8,
      "pref": 1.6,
      "prefName": "China\u2013Korea FTA",
      "note": {
        "en": "China line 6805.1000. MFN 8%, China\u2013Korea FTA 1.6% (RCEP Korea 5.3%). Import VAT 13%.",
        "ko": "\uC911\uAD6D \uC138\uBC88 6805.1000. \uC77C\uBC18 8%, \uD55C-\uC911 FTA 1.6% (RCEP \uD55C\uAD6D 5.3%). \uC218\uC785 \uBD80\uAC00\uC138 13%"
      },
      "source": {
        "title": "\u4E2D\u56FD \u8D22\u653F\u90E8 \u8FDB\u51FA\u53E3\u7A0E\u5219(2026) \xB7 2026\u5E74\u5173\u7A0E\u8C03\u6574\u65B9\u6848 \u9644\u4EF61\xB76 (\u7A0E\u59D4\u4F1A\u516C\u544A2025\u5E74\u7B2C11\u53F7)",
        "url": "https://gss.mof.gov.cn/gzdt/zhengcefabu/202512/t20251231_3981044.htm"
      }
    },
    "TW": {
      "mfn": 10,
      "note": {
        "en": "CCC 6805.10.00.00-3, Column 1 10% (Korea has no FTA with Taiwan). No Taiwan anti-dumping duty on this Korean product. Trade promotion fee 0.04%, business tax 5%.",
        "ko": "CCC 6805.10.00.00-3, \uC81C1\uB780 10% (\uD55C\uAD6D-\uB300\uB9CC FTA \uC5C6\uC74C). \uB300\uB9CC\uC758 \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uCD94\uC9C4\uBB34\uC5ED\uC11C\uBE44\uC2A4\uBE44 0.04%, \uC601\uC5C5\uC138 5%"
      },
      "source": {
        "title": "\u8CA1\u653F\u90E8\u95DC\u52D9\u7F72 \u6D77\u95DC\u9032\u53E3\u7A05\u5247 112\u5E74\u7248\u5408\u8A02\u672C + \u4FEE\u6B63 112.11.29\xB7113.8.14\xB7114.6.4\xB7115.1.28 (checked 2026-12-06)",
        "url": "https://law-out.mof.gov.tw/LawContent.aspx?id=FL006328"
      },
      "pref": null,
      "prefName": null
    },
    "IN": {
      "mfn": 10,
      "pref": 0,
      "prefName": "India\u2013Korea CEPA",
      "extra": [
        {
          "id": "sws",
          "ofDuty": 10,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Social Welfare Surcharge (10% of the duty paid)",
            "ko": "\uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138 (\uB0B8 \uAE30\uBCF8\uAD00\uC138\uC758 10%)"
          },
          "source": {
            "title": "CBIC Customs Tariff 6805 10 10 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
            "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
          }
        }
      ],
      "note": {
        "en": "6805 10 10 (abrasive cloth): basic duty 10%. India\u2013Korea CEPA 0% with an institution-issued certificate of origin, so the Social Welfare Surcharge is also 0. IGST 18% on value + duties (input credit for registered buyers).",
        "ko": "6805 10 10 (abrasive cloth): \uAE30\uBCF8\uAD00\uC138 10%. \uD55C-\uC778\uB3C4 CEPA 0% (\uAE30\uAD00 \uBC1C\uAE09 \uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C \uD544\uC694)\uB77C \uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138\uB3C4 0. IGST 18%(\uACFC\uC138\uAC00\uACA9+\uAD00\uC138, \uB4F1\uB85D \uC0AC\uC5C5\uC790\uB294 \uACF5\uC81C)."
      },
      "source": {
        "title": "CBIC Customs Tariff 6805 10 10 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
        "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
      }
    },
    "VN": {
      "mfn": 10,
      "pref": 0,
      "prefName": "Korea\u2013Vietnam FTA",
      "note": {
        "en": "Line 6805.10.00 (abrasive on woven textile only). Paper-backed 6805.20 and other backings 6805.30 also MFN 10%. 2026 rates for Korean origin: Korea\u2013Vietnam FTA 0% (ASEAN\u2013Korea FTA 0%, RCEP 0%). VAT 8% until 2026-12-31 (Decree 174/2025), 10% from 2027. No Vietnamese anti-dumping or safeguard measure on this product from Korea (trav.gov.vn case list, 2026-12-06).",
        "ko": "\uC9C1\uBB3C \uBC14\uD0D5 \uC5F0\uB9C8\uD3EC\uB294 6805.10.00(\uC885\uC774 \uBC14\uD0D5 6805.20\uB3C4 \uC77C\uBC18 10%). 2026\uB144 \uD55C\uAD6D\uC0B0: \uD55C-\uBCA0\uD2B8\uB0A8 FTA 0% (\uD55C-\uC544\uC138\uC548 0%, RCEP 0%). \uBD80\uAC00\uC138\uB294 2026-12-31\uAE4C\uC9C0 8%(\uC2DC\uD589\uB839 174/2025), 2027\uB144\uBD80\uD130 10%. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C"
      },
      "source": {
        "title": "Ngh\u1ECB \u0111\u1ECBnh 26/2023/N\u0110-CP Ph\u1EE5 l\u1EE5c II 6805.10.00 (amendments 144/2024, 73/2025, 108/2025, 199/2025 checked: line not amended) \xB7 VKFTA Ngh\u1ECB \u0111\u1ECBnh 125/2022/N\u0110-CP \xB7 AKFTA/RCEP-Korea 2026 via MOIT VNTR (2026-12-06)",
        "url": "https://vntr.moit.gov.vn/search?t=good&id=68051000&v=68051000&country%5B%5D=66"
      }
    },
    "ID": {
      "mfn": 10,
      "pref": 0,
      "prefName": "IK-CEPA",
      "note": {
        "en": "6805.10.00: MFN 10%. IK-CEPA 0%, AKFTA 0%, RCEP 5.9% (2026). VAT 12% on 11/12 of value = 11% effective. No anti-dumping or safeguard duty. No border import restriction listed. Use IK-CEPA or AKFTA: RCEP is still 5.9%.",
        "ko": "6805.10.00: \uC77C\uBC18 10%. IK-CEPA 0%, \uD55C-\uC544\uC138\uC548 0%, RCEP 5.9% (2026\uB144). \uBD80\uAC00\uC138 12% \xD7 11/12 = \uC2E4\uD6A8 11%. \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C. \uD1B5\uAD00 \uADDC\uC81C \uC5C6\uC74C. IK-CEPA\uB098 \uD55C-\uC544\uC138\uC548\uC744 \uC4F0\uC138\uC694. RCEP\uC740 \uC544\uC9C1 5.9%"
      },
      "source": {
        "title": "INSW detail-komoditas 6805.10.00 (MFN PMK 50/2026; IK-CEPA PMK 227/2022; AKFTA PMK 45/2022 jo. 152/2023; RCEP-Korea PMK 223/2022 jo. 37/2023; checked 2026-12-06)",
        "url": "https://www.insw.go.id/intr"
      }
    },
    "SA": {
      "mfn": 15,
      "note": {
        "en": "680510000000: duty 15%. No FTA in force with Korea. VAT 15% on value + duty. ZATCA lists a SABER certificate of conformity for this line. No GCC or Saudi anti-dumping measure on this Korean product.",
        "ko": "680510000000: \uAD00\uC138 15%. \uD55C\uAD6D\uACFC \uBC1C\uD6A8\uB41C FTA \uC5C6\uC74C. \uBD80\uAC00\uC138 15% (\uACFC\uC138\uAC00\uACA9+\uAD00\uC138). SABER \uC801\uD569\uC131 \uC778\uC99D\uC11C \uD544\uC694. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC870\uCE58 \uC5C6\uC74C."
      },
      "source": {
        "title": "ZATCA Integrated Customs Tariff 680510000000 (checked 2026-12-06)",
        "url": "https://eservices.zatca.gov.sa/sites/sc/en/tariff/Pages/TariffPages/TariffSearch.aspx"
      },
      "pref": null,
      "prefName": null
    }
  },
  "8311.20": {
    "US": {
      "mfn": 0,
      "extra": [
        {
          "id": "s301fl",
          "allIn": 12.5,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Section 301 forced labor (Korea, all-in 12.5%)",
            "ko": "301\uC870 \uAC15\uC81C\uB178\uB3D9 \uAD00\uC138 (\uD55C\uAD6D\uC0B0 \uD569\uACC4 12.5%)"
          },
          "source": {
            "title": "FR 2026-15181: Section 301 forced labor, Korea all-in 12.5% from 2026-07-24 (HTSUS 9903.05.71, note 52)",
            "url": "https://www.federalregister.gov/documents/2026/07/28/2026-15181/notice-of-actions-in-section-301-investigations-of-acts-policies-and-practices-of-various-economies"
          }
        }
      ],
      "note": {
        "en": "8311.20.00 (MFN free). Not on any Section 232 list, so the forced-labor 301 duty makes Korean goods 12.5% all-in even with KORUS. No US AD/CVD order on this product from Korea (ITA review-opportunity notices Dec 2025\u2013Nov 2026 checked). Pending: USTR proposed a Section 301 excess-capacity duty on Korea on 2026-12-03 (comments to 2027-01-05). Not in force; 232 goods would be exempt.",
        "ko": "8311.20.00(\uC77C\uBC18 \uBB34\uC138). 232\uC870 \uBAA9\uB85D\uC5D0 \uC5C6\uC5B4 \uAC15\uC81C\uB178\uB3D9 301\uC870\uB85C KORUS\uB97C \uBC1B\uC544\uB3C4 \uD55C\uAD6D\uC0B0 \uD569\uACC4 12.5%\uC785\uB2C8\uB2E4. \uD55C\uAD6D\uC0B0 \uC774 \uD488\uBAA9\uC5D0 \uBBF8\uAD6D \uBC18\uB364\uD551\xB7\uC0C1\uACC4\uAD00\uC138 \uBA85\uB839 \uC5C6\uC74C (2025-12~2026-11 ITA \uACF5\uACE0 \uB300\uC870) \uB300\uAE30 \uC911: 2026-12-03 \uBBF8\uAD6D\uC774 \uD55C\uAD6D\uC0B0\uC5D0 \uACFC\uC789\uC0DD\uC0B0 301\uC870 \uAD00\uC138\uB97C \uC81C\uC548\uD588\uC2B5\uB2C8\uB2E4(\uC758\uACAC 2027-01-05\uAE4C\uC9C0). \uC544\uC9C1 \uC2DC\uD589 \uC804\uC774\uBA70 232 \uB300\uC0C1\uC740 \uC81C\uC678\uC548\uC785\uB2C8\uB2E4."
      },
      "source": {
        "title": "USITC HTS 8311.20.00 (HTSUS 2026 Rev.23)",
        "url": "https://hts.usitc.gov/search?query=8311.20.00"
      },
      "pref": null,
      "prefName": null
    },
    "DE": {
      "mfn": 2.7,
      "pref": 0,
      "prefName": "EU\u2013Korea FTA",
      "note": {
        "en": "Line 8311200000. No EU anti-dumping on Korean cored wire.",
        "ko": "\uC138\uBC88 8311200000. \uD55C\uAD6D\uC0B0 \uCF54\uC5B4\uB4DC \uC640\uC774\uC5B4\uC5D0 EU \uBC18\uB364\uD551 \uC5C6\uC74C"
      },
      "source": {
        "title": "EU TARIC / Access2Markets 8311200000 origin KR (2026-12-06)",
        "url": "https://ec.europa.eu/taxation_customs/dds2/taric/measures.jsp?Lang=en&SimDate=20261206&Area=KR&Taric=8311200000&LangDescr=en"
      }
    },
    "GB": {
      "mfn": 0,
      "pref": 0,
      "prefName": "UK\u2013Korea FTA",
      "note": {
        "en": "Line 8311200000. UK duty is 0% for all origins. No UK trade remedy on this line.",
        "ko": "\uC138\uBC88 8311200000. \uC601\uAD6D \uAD00\uC138\uB294 \uBAA8\uB4E0 \uB098\uB77C 0%. \uC774 \uC138\uBC88\uC5D0 \uC601\uAD6D \uBB34\uC5ED\uAD6C\uC81C \uC870\uCE58 \uC5C6\uC74C"
      },
      "source": {
        "title": "UK Trade Tariff 8311200000 (2026-12-06)",
        "url": "https://www.trade-tariff.service.gov.uk/commodities/8311200000"
      }
    },
    "TR": {
      "mfn": 2.7,
      "pref": 0,
      "prefName": "Korea\u2013T\xFCrkiye FTA",
      "alerts": [
        {
          "id": "tr-igv",
          "name": {
            "en": "Additional duty (\u0130GV): 0% with Korean origin proof, 10% without",
            "ko": "\uCD94\uAC00 \uAD00\uC138(\u0130GV): \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59 \uC2DC 0%, \uC5C6\uC73C\uBA74 10%"
          },
          "text": {
            "en": "Korean-origin goods pay no \u0130GV. Without Korean preferential origin proof (e.g. shipped via the EU on an A.TR) the non-preferential \u0130GV of 10% applies.",
            "ko": "\uD55C\uAD6D\uC0B0\uC740 \u0130GV\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59 \uC5C6\uC774 \uB4E4\uC5B4\uAC00\uBA74(EU\uB97C \uAC70\uCCD0 A.TR\uB85C \uB4E4\uC5B4\uAC00\uB294 \uACBD\uC6B0 \uB4F1) \uC77C\uBC18\uAD6D \u0130GV 10%\uAC00 \uBD99\uC2B5\uB2C8\uB2E4."
          },
          "source": {
            "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
            "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
          }
        }
      ],
      "note": {
        "en": "GT\u0130P 8311.20.00.00.00. Turkish anti-dumping on cored wire applies to China (21.12-28.87%) and Vietnam only, not Korea.",
        "ko": "GT\u0130P 8311.20.00.00.00. \uD280\uB974\uD0A4\uC608\uC758 \uD50C\uB7ED\uC2A4 \uCF54\uC5B4\uB4DC \uC640\uC774\uC5B4 \uBC18\uB364\uD551\uC740 \uC911\uAD6D\xB7\uBCA0\uD2B8\uB0A8\uC0B0\uB9CC \uD574\uB2F9, \uD55C\uAD6D\uC0B0 \uC544\uB2D8"
      },
      "source": {
        "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
        "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
      }
    },
    "CA": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Canada\u2013Korea FTA",
      "note": {
        "en": "8311.20.00: MFN free, CKFTA free. Not listed in the steel-derivative surtax order SOR/2025-267.",
        "ko": "8311.20.00: MFN \uBB34\uC138, \uD55C-\uCE90\uB098\uB2E4 FTA \uBB34\uC138. \uCCA0\uAC15 \uD30C\uC0DD\uD488 \uCD94\uAC00\uC138(SOR/2025-267) \uB300\uC0C1 \uC138\uBC88 \uC544\uB2D8."
      },
      "source": {
        "title": "CBSA Customs Tariff T2026-3 (read 2026-12-06), Ch.83",
        "url": "https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/2026/html/03/ch83-eng.html"
      }
    },
    "JP": {
      "mfn": 3.3,
      "pref": 1.5,
      "prefName": "RCEP",
      "note": {
        "en": "Line 8311.20.000. General 3.9%, WTO 3.3% applied; Korea (RCEP) 1.5% in FY2026.",
        "ko": "\uC138\uBC88 8311.20.000. \uAE30\uBCF8 3.9%, WTO 3.3% \uC801\uC6A9. RCEP \uD55C\uAD6D 1.5%"
      },
      "source": {
        "title": "Japan Customs: Tariff Schedule as of 2026-12-03, Ch.83",
        "url": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_83.htm"
      }
    },
    "TH": {
      "mfn": 10,
      "pref": 0,
      "prefName": "ASEAN\u2013Korea FTA",
      "note": {
        "en": "8311.20.90 (not the high-carbon/high-chromium alloy-steel cored wire).",
        "ko": "8311.20.90 (\uACE0\uD0C4\uC18C\xB7\uACE0\uD06C\uB86C \uD569\uAE08\uAC15 \uC640\uC774\uC5B4 \uC544\uB2D8)"
      },
      "source": {
        "title": "Thai Customs Integrated Tariff Database 8311.20.90 (2026-12-06; block 000 = MoF notice s.12, AK1 = ASEAN\u2013Korea)",
        "url": "http://itd.customs.go.th/igtf/viewerImportTariff.do"
      }
    },
    "MX": {
      "mfn": 25,
      "note": {
        "en": "8311.20.05: exempt in LIGIE 2022, 25% since DOF 2024-04-22; re-set at 25% by DOF 2026-04-23 (in force next day). Mexico has no FTA with Korea, so the general LIGIE rate applies.",
        "ko": "8311.20.05: \uBA74\uC138 \u2192 25% (2024-04-22 \uACE0\uC2DC) \u2192 2026-04-23 \uACE0\uC2DC\uB85C 25% \uC720\uC9C0. \uBA55\uC2DC\uCF54\uB294 \uD55C\uAD6D\uACFC FTA\uAC00 \uC5C6\uC5B4 \uC77C\uBC18 \uC138\uC728\uC774 \uBD99\uC2B5\uB2C8\uB2E4."
      },
      "source": {
        "title": "DOF 2026-04-23 decree (5785818) amending the LIGIE Tarifa",
        "url": "https://dof.gob.mx/nota_detalle.php?codigo=5785818&fecha=23/04/2026"
      },
      "pref": null,
      "prefName": null
    },
    "CN": {
      "mfn": 8,
      "pref": 1.6,
      "prefName": "China\u2013Korea FTA",
      "note": {
        "en": "China line 8311.2000. MFN 8%, China\u2013Korea FTA 1.6% (RCEP Korea 5.3%). Import VAT 13%.",
        "ko": "\uC911\uAD6D \uC138\uBC88 8311.2000. \uC77C\uBC18 8%, \uD55C-\uC911 FTA 1.6% (RCEP \uD55C\uAD6D 5.3%). \uC218\uC785 \uBD80\uAC00\uC138 13%"
      },
      "source": {
        "title": "\u4E2D\u56FD \u8D22\u653F\u90E8 \u8FDB\u51FA\u53E3\u7A0E\u5219(2026) \xB7 2026\u5E74\u5173\u7A0E\u8C03\u6574\u65B9\u6848 \u9644\u4EF61\xB76 (\u7A0E\u59D4\u4F1A\u516C\u544A2025\u5E74\u7B2C11\u53F7)",
        "url": "https://gss.mof.gov.cn/gzdt/zhengcefabu/202512/t20251231_3981044.htm"
      }
    },
    "TW": {
      "mfn": 10,
      "note": {
        "en": "CCC 8311.20.00.00-4, Column 1 10% (Korea has no FTA with Taiwan). No Taiwan anti-dumping duty on this Korean product. Trade promotion fee 0.04%, business tax 5%.",
        "ko": "CCC 8311.20.00.00-4, \uC81C1\uB780 10% (\uD55C\uAD6D-\uB300\uB9CC FTA \uC5C6\uC74C). \uB300\uB9CC\uC758 \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uCD94\uC9C4\uBB34\uC5ED\uC11C\uBE44\uC2A4\uBE44 0.04%, \uC601\uC5C5\uC138 5%"
      },
      "source": {
        "title": "\u8CA1\u653F\u90E8\u95DC\u52D9\u7F72 \u6D77\u95DC\u9032\u53E3\u7A05\u5247 112\u5E74\u7248\u5408\u8A02\u672C + \u4FEE\u6B63 112.11.29\xB7113.8.14\xB7114.6.4\xB7115.1.28 (checked 2026-12-06)",
        "url": "https://law-out.mof.gov.tw/LawContent.aspx?id=FL006328"
      },
      "pref": null,
      "prefName": null
    },
    "IN": {
      "mfn": 10,
      "pref": 0,
      "prefName": "India\u2013Korea CEPA",
      "extra": [
        {
          "id": "sws",
          "ofDuty": 10,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Social Welfare Surcharge (10% of the duty paid)",
            "ko": "\uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138 (\uB0B8 \uAE30\uBCF8\uAD00\uC138\uC758 10%)"
          },
          "source": {
            "title": "CBIC Customs Tariff 8311 20 00 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
            "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
          }
        }
      ],
      "note": {
        "en": "8311 20 00: basic duty 10%. India\u2013Korea CEPA 0% with an institution-issued certificate of origin, so the Social Welfare Surcharge is also 0. IGST 18% on value + duties (input credit for registered buyers).",
        "ko": "8311 20 00: \uAE30\uBCF8\uAD00\uC138 10%. \uD55C-\uC778\uB3C4 CEPA 0% (\uAE30\uAD00 \uBC1C\uAE09 \uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C \uD544\uC694)\uB77C \uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138\uB3C4 0. IGST 18%(\uACFC\uC138\uAC00\uACA9+\uAD00\uC138, \uB4F1\uB85D \uC0AC\uC5C5\uC790\uB294 \uACF5\uC81C)."
      },
      "source": {
        "title": "CBIC Customs Tariff 8311 20 00 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
        "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
      },
      "alerts": [
        {
          "id": "in-bis",
          "name": {
            "en": "BIS certification required (Quality Control Order)",
            "ko": "BIS \uC778\uC99D \uC758\uBB34 (\uD488\uC9C8\uAD00\uB9AC\uB839)"
          },
          "text": {
            "en": "BIS mandatory certification (ISI mark) under the Flux Cored (Tubular) Electrodes (Quality Control) Order, 2021, in force since 1 Sep 2021, for flux-cored wire for gas-shielded and self-shielded welding of carbon and carbon-manganese steel (IS 15769:2008). Still on BIS's compulsory list as of 4 Dec 2026. Stainless or other alloy cored wires are not within IS 15769.",
            "ko": "'\uD50C\uB7ED\uC2A4 \uCF54\uC5B4\uB4DC \uC6A9\uC811\uBD09 \uD488\uC9C8\uAD00\uB9AC\uB839 2021'(2021\uB144 9\uC6D4 1\uC77C \uC2DC\uD589)\uC5D0 \uB530\uB77C \uD0C4\uC18C\uAC15\xB7\uD0C4\uC18C\uB9DD\uAC04\uAC15\uC6A9 \uD50C\uB7ED\uC2A4 \uCF54\uC5B4\uB4DC \uC640\uC774\uC5B4(IS 15769:2008)\uB294 BIS \uC778\uC99D(ISI \uB9C8\uD06C) \uC758\uBB34. 2026\uB144 12\uC6D4 4\uC77C \uAE30\uC900 BIS \uC758\uBB34\uC778\uC99D \uBAA9\uB85D\uC5D0 \uC788\uC74C. \uC2A4\uD14C\uC778\uB9AC\uC2A4 \uB4F1 \uD569\uAE08\uAC15\uC6A9 \uC640\uC774\uC5B4\uB294 IS 15769 \uBC94\uC704 \uBC16"
          },
          "source": {
            "title": "Flux Cored (Tubular) Electrodes (Quality Control) Order, 2021 \u2013 S.O. 1203(E), 12 Mar 2021 (DPIIT/BIS)",
            "url": "https://bis.gov.in/wp-content/uploads/2021/03/Flux-Cored-Tubular-Electrodes-Quality-Control-Order-2021.pdf"
          }
        }
      ]
    },
    "VN": {
      "mfn": 25,
      "pref": 0,
      "prefName": "Korea\u2013Vietnam FTA",
      "note": {
        "en": "Line 8311.20.90 (carbon/low-alloy steel flux-cored wire). Hard-facing cored wire of alloy steel with 4.5%+ carbon and 20%+ chromium \u2192 8311.20.21/.29 (MFN 2%). Vietnam's anti-dumping case AD15 on welding materials targets China, Thailand and Malaysia only, not Korea. 2026 rates for Korean origin: Korea\u2013Vietnam FTA 0% (ASEAN\u2013Korea FTA 0%, RCEP 0%). VAT 8% until 2026-12-31 (Decree 174/2025), 10% from 2027. No Vietnamese anti-dumping or safeguard measure on this product from Korea (trav.gov.vn case list, 2026-12-06).",
        "ko": "\uC77C\uBC18 \uAC15\uC7AC\uC6A9 \uD50C\uB7ED\uC2A4 \uCF54\uC5B4\uB4DC \uC640\uC774\uC5B4\uB294 8311.20.90(\uC77C\uBC18 25%). \uACE0\uD0C4\uC18C\xB7\uACE0\uD06C\uB86C \uACBD\uD654\uC721\uC131\uC6A9\uC740 8311.20.21/.29(\uC77C\uBC18 2%). \uBCA0\uD2B8\uB0A8 \uC6A9\uC811\uC7AC\uB8CC \uBC18\uB364\uD551(AD15)\uC740 \uC911\uAD6D\xB7\uD0DC\uAD6D\xB7\uB9D0\uB808\uC774\uC2DC\uC544\uB9CC \uB300\uC0C1, \uD55C\uAD6D\uC740 \uC544\uB2D8. 2026\uB144 \uD55C\uAD6D\uC0B0: \uD55C-\uBCA0\uD2B8\uB0A8 FTA 0% (\uD55C-\uC544\uC138\uC548 0%, RCEP 0%). \uBD80\uAC00\uC138\uB294 2026-12-31\uAE4C\uC9C0 8%(\uC2DC\uD589\uB839 174/2025), 2027\uB144\uBD80\uD130 10%. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C"
      },
      "source": {
        "title": "Ngh\u1ECB \u0111\u1ECBnh 26/2023/N\u0110-CP Ph\u1EE5 l\u1EE5c II 8311.20.90 (amendments 144/2024, 73/2025, 108/2025, 199/2025 checked: line not amended) \xB7 VKFTA Ngh\u1ECB \u0111\u1ECBnh 125/2022/N\u0110-CP \xB7 AKFTA/RCEP-Korea 2026 via MOIT VNTR (2026-12-06)",
        "url": "https://vntr.moit.gov.vn/search?t=good&id=83112090&v=83112090&country%5B%5D=66"
      }
    },
    "ID": {
      "mfn": 10,
      "pref": 0,
      "prefName": "IK-CEPA",
      "note": {
        "en": "8311.20.90: MFN 10%. IK-CEPA 0%, AKFTA 0%, RCEP 2% (2026). VAT 12% on 11/12 of value = 11% effective. No anti-dumping or safeguard duty. No border import restriction listed. Steel cored wire (not the high-C/Cr alloy lines .21/.29).",
        "ko": "8311.20.90: \uC77C\uBC18 10%. IK-CEPA 0%, \uD55C-\uC544\uC138\uC548 0%, RCEP 2% (2026\uB144). \uBD80\uAC00\uC138 12% \xD7 11/12 = \uC2E4\uD6A8 11%. \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C. \uD1B5\uAD00 \uADDC\uC81C \uC5C6\uC74C. \uC77C\uBC18 \uAC15 \uD50C\uB7ED\uC2A4 \uCF54\uC5B4\uB4DC \uC640\uC774\uC5B4 (\uACE0\uD0C4\uC18C\xB7\uACE0\uD06C\uB86C \uD569\uAE08\uC740 .21/.29)"
      },
      "source": {
        "title": "INSW detail-komoditas 8311.20.90 (MFN PMK 50/2026; IK-CEPA PMK 227/2022; AKFTA PMK 45/2022 jo. 152/2023; RCEP-Korea PMK 223/2022 jo. 37/2023; checked 2026-12-06)",
        "url": "https://www.insw.go.id/intr"
      }
    },
    "SA": {
      "mfn": 15,
      "note": {
        "en": "831120000000: duty 15%. No FTA in force with Korea. VAT 15% on value + duty. ZATCA lists a SABER certificate of conformity for this line. No GCC or Saudi anti-dumping measure on this Korean product.",
        "ko": "831120000000: \uAD00\uC138 15%. \uD55C\uAD6D\uACFC \uBC1C\uD6A8\uB41C FTA \uC5C6\uC74C. \uBD80\uAC00\uC138 15% (\uACFC\uC138\uAC00\uACA9+\uAD00\uC138). SABER \uC801\uD569\uC131 \uC778\uC99D\uC11C \uD544\uC694. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC870\uCE58 \uC5C6\uC74C."
      },
      "source": {
        "title": "ZATCA Integrated Customs Tariff 831120000000 (checked 2026-12-06)",
        "url": "https://eservices.zatca.gov.sa/sites/sc/en/tariff/Pages/TariffPages/TariffSearch.aspx"
      },
      "pref": null,
      "prefName": null
    }
  },
  "8515.80": {
    "US": {
      "mfn": 0,
      "extra": [
        {
          "id": "s301fl",
          "allIn": 12.5,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Section 301 forced labor (Korea, all-in 12.5%)",
            "ko": "301\uC870 \uAC15\uC81C\uB178\uB3D9 \uAD00\uC138 (\uD55C\uAD6D\uC0B0 \uD569\uACC4 12.5%)"
          },
          "source": {
            "title": "FR 2026-15181: Section 301 forced labor, Korea all-in 12.5% from 2026-07-24 (HTSUS 9903.05.71, note 52)",
            "url": "https://www.federalregister.gov/documents/2026/07/28/2026-15181/notice-of-actions-in-section-301-investigations-of-acts-policies-and-practices-of-various-economies"
          }
        }
      ],
      "note": {
        "en": "8515.80.00 (stat. .0080; MFN free). Not on any Section 232 list, so the forced-labor 301 duty makes Korean goods 12.5% all-in even with KORUS. No US AD/CVD order on this product from Korea (ITA review-opportunity notices Dec 2025\u2013Nov 2026 checked). Pending: USTR proposed a Section 301 excess-capacity duty on Korea on 2026-12-03 (comments to 2027-01-05). Not in force; 232 goods would be exempt.",
        "ko": "8515.80.00(\uD1B5\uACC4\uBD80\uD638 .0080, \uC77C\uBC18 \uBB34\uC138). 232\uC870 \uBAA9\uB85D\uC5D0 \uC5C6\uC5B4 \uAC15\uC81C\uB178\uB3D9 301\uC870\uB85C KORUS\uB97C \uBC1B\uC544\uB3C4 \uD55C\uAD6D\uC0B0 \uD569\uACC4 12.5%\uC785\uB2C8\uB2E4. \uD55C\uAD6D\uC0B0 \uC774 \uD488\uBAA9\uC5D0 \uBBF8\uAD6D \uBC18\uB364\uD551\xB7\uC0C1\uACC4\uAD00\uC138 \uBA85\uB839 \uC5C6\uC74C (2025-12~2026-11 ITA \uACF5\uACE0 \uB300\uC870) \uB300\uAE30 \uC911: 2026-12-03 \uBBF8\uAD6D\uC774 \uD55C\uAD6D\uC0B0\uC5D0 \uACFC\uC789\uC0DD\uC0B0 301\uC870 \uAD00\uC138\uB97C \uC81C\uC548\uD588\uC2B5\uB2C8\uB2E4(\uC758\uACAC 2027-01-05\uAE4C\uC9C0). \uC544\uC9C1 \uC2DC\uD589 \uC804\uC774\uBA70 232 \uB300\uC0C1\uC740 \uC81C\uC678\uC548\uC785\uB2C8\uB2E4."
      },
      "source": {
        "title": "USITC HTS 8515.80.00 (HTSUS 2026 Rev.23)",
        "url": "https://hts.usitc.gov/search?query=8515.80.00"
      },
      "pref": null,
      "prefName": null
    },
    "DE": {
      "mfn": 2.7,
      "pref": 0,
      "prefName": "EU\u2013Korea FTA",
      "note": {
        "en": "Machines for treating metals 8515 80 10. FTA 0%.",
        "ko": "\uAE08\uC18D\uC6A9 8515 80 10. FTA 0%"
      },
      "source": {
        "title": "EU TARIC / Access2Markets 8515801000 origin KR (2026-12-06)",
        "url": "https://ec.europa.eu/taxation_customs/dds2/taric/measures.jsp?Lang=en&SimDate=20261206&Area=KR&Taric=8515801000&LangDescr=en"
      }
    },
    "GB": {
      "mfn": 0,
      "pref": 0,
      "prefName": "UK\u2013Korea FTA",
      "note": {
        "en": "Line 8515801000. UK duty is 0% for all origins. No UK trade remedy on this line.",
        "ko": "\uC138\uBC88 8515801000. \uC601\uAD6D \uAD00\uC138\uB294 \uBAA8\uB4E0 \uB098\uB77C 0%. \uC774 \uC138\uBC88\uC5D0 \uC601\uAD6D \uBB34\uC5ED\uAD6C\uC81C \uC870\uCE58 \uC5C6\uC74C"
      },
      "source": {
        "title": "UK Trade Tariff 8515801000 (2026-12-06)",
        "url": "https://www.trade-tariff.service.gov.uk/commodities/8515801000"
      }
    },
    "TR": {
      "mfn": 2.7,
      "pref": 0,
      "prefName": "Korea\u2013T\xFCrkiye FTA",
      "alerts": [
        {
          "id": "tr-igv",
          "name": {
            "en": "Additional duty (\u0130GV): 0% with Korean origin proof, 10% without",
            "ko": "\uCD94\uAC00 \uAD00\uC138(\u0130GV): \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59 \uC2DC 0%, \uC5C6\uC73C\uBA74 10%"
          },
          "text": {
            "en": "Korean-origin goods pay no \u0130GV. Without Korean preferential origin proof (e.g. shipped via the EU on an A.TR) the non-preferential \u0130GV of 10% applies.",
            "ko": "\uD55C\uAD6D\uC0B0\uC740 \u0130GV\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59 \uC5C6\uC774 \uB4E4\uC5B4\uAC00\uBA74(EU\uB97C \uAC70\uCCD0 A.TR\uB85C \uB4E4\uC5B4\uAC00\uB294 \uACBD\uC6B0 \uB4F1) \uC77C\uBC18\uAD6D \u0130GV 10%\uAC00 \uBD99\uC2B5\uB2C8\uB2E4."
          },
          "source": {
            "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
            "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
          }
        }
      ],
      "note": {
        "en": "GT\u0130P 8515.80.10.80.00. Laser welders for metal: .10.80.00 'other' (not ultrasonic, not spraying).",
        "ko": "GT\u0130P 8515.80.10.80.00. \uAE08\uC18D\uC6A9 \uB808\uC774\uC800 \uC6A9\uC811\uAE30\uB294 .10.80.00(\uCD08\uC74C\uD30C\xB7\uC6A9\uC0AC \uC7A5\uCE58 \uC544\uB2CC \uAC83)"
      },
      "source": {
        "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
        "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
      }
    },
    "CA": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Canada\u2013Korea FTA",
      "note": {
        "en": "8515.80.00: MFN free, CKFTA free. Not listed in the steel-derivative surtax order SOR/2025-267.",
        "ko": "8515.80.00: MFN \uBB34\uC138, \uD55C-\uCE90\uB098\uB2E4 FTA \uBB34\uC138. \uCCA0\uAC15 \uD30C\uC0DD\uD488 \uCD94\uAC00\uC138(SOR/2025-267) \uB300\uC0C1 \uC138\uBC88 \uC544\uB2D8."
      },
      "source": {
        "title": "CBSA Customs Tariff T2026-3 (read 2026-12-06), Ch.85",
        "url": "https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/2026/html/03/ch85-eng.html"
      }
    },
    "JP": {
      "mfn": 0,
      "pref": 0,
      "prefName": "RCEP",
      "note": {
        "en": "8515.80.090 (not ultrasonic).",
        "ko": "8515.80.090 (\uCD08\uC74C\uD30C\uC2DD \uC544\uB2D8)"
      },
      "source": {
        "title": "Japan Customs: Tariff Schedule as of 2026-12-03, Ch.85",
        "url": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_85.htm"
      }
    },
    "TH": {
      "mfn": 0,
      "pref": 0,
      "prefName": "ASEAN\u2013Korea FTA",
      "note": {
        "en": "8515.80.90 (not metal-spraying machines): free.",
        "ko": "8515.80.90 (\uAE08\uC18D \uC6A9\uC0AC\uAE30 \uC544\uB2D8): \uBB34\uC138"
      },
      "source": {
        "title": "Thai Customs Integrated Tariff Database 8515.80.90 (2026-12-06; block 000 = MoF notice s.12, AK1 = ASEAN\u2013Korea)",
        "url": "http://itd.customs.go.th/igtf/viewerImportTariff.do"
      }
    },
    "MX": {
      "mfn": 0,
      "note": {
        "en": "8515.80.91: exempt. Mexico has no FTA with Korea, so the general LIGIE rate applies.",
        "ko": "8515.80.91: \uBA74\uC138. \uBA55\uC2DC\uCF54\uB294 \uD55C\uAD6D\uACFC FTA\uAC00 \uC5C6\uC5B4 \uC77C\uBC18 \uC138\uC728\uC774 \uBD99\uC2B5\uB2C8\uB2E4."
      },
      "source": {
        "title": "DOF 2022-06-07: LIGIE (Tarifa); all 17 later LIGIE decrees to DOF 2026-12-04 checked (none changes this fraction)",
        "url": "https://dof.gob.mx/2022/SEECO/SEECO_070622.pdf"
      },
      "pref": null,
      "prefName": null
    },
    "CN": {
      "mfn": 8,
      "pref": 0,
      "prefName": "China\u2013Korea FTA",
      "note": {
        "en": "China line 8515.8090. MFN 8%, China\u2013Korea FTA 0% (RCEP Korea 0%). Laser welding robots are 8515.8010, same rates. Import VAT 13%.",
        "ko": "\uC911\uAD6D \uC138\uBC88 8515.8090. \uC77C\uBC18 8%, \uD55C-\uC911 FTA 0% (RCEP \uD55C\uAD6D 0%). \uB808\uC774\uC800 \uC6A9\uC811 \uB85C\uBD07\uC740 8515.8010, \uC138\uC728 \uAC19\uC74C. \uC218\uC785 \uBD80\uAC00\uC138 13%"
      },
      "source": {
        "title": "\u4E2D\u56FD \u8D22\u653F\u90E8 \u8FDB\u51FA\u53E3\u7A0E\u5219(2026) \xB7 2026\u5E74\u5173\u7A0E\u8C03\u6574\u65B9\u6848 \u9644\u4EF61\xB76 (\u7A0E\u59D4\u4F1A\u516C\u544A2025\u5E74\u7B2C11\u53F7)",
        "url": "https://gss.mof.gov.cn/gzdt/zhengcefabu/202512/t20251231_3981044.htm"
      }
    },
    "TW": {
      "mfn": 3,
      "note": {
        "en": "CCC 8515.80.20.00-1, Column 1 3% (Korea has no FTA with Taiwan). Laser beam welding machines. No Taiwan anti-dumping duty on this Korean product. Trade promotion fee 0.04%, business tax 5%.",
        "ko": "CCC 8515.80.20.00-1, \uC81C1\uB780 3% (\uD55C\uAD6D-\uB300\uB9CC FTA \uC5C6\uC74C). \uB808\uC774\uC800 \uC6A9\uC811\uAE30. \uB300\uB9CC\uC758 \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uCD94\uC9C4\uBB34\uC5ED\uC11C\uBE44\uC2A4\uBE44 0.04%, \uC601\uC5C5\uC138 5%"
      },
      "source": {
        "title": "\u8CA1\u653F\u90E8\u95DC\u52D9\u7F72 \u6D77\u95DC\u9032\u53E3\u7A05\u5247 112\u5E74\u7248\u5408\u8A02\u672C + \u4FEE\u6B63 112.11.29\xB7113.8.14\xB7114.6.4\xB7115.1.28 (checked 2026-12-06)",
        "url": "https://law-out.mof.gov.tw/LawContent.aspx?id=FL006328"
      },
      "pref": null,
      "prefName": null
    },
    "IN": {
      "mfn": 10,
      "pref": 5,
      "prefName": "India\u2013Korea CEPA",
      "extra": [
        {
          "id": "sws",
          "ofDuty": 10,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Social Welfare Surcharge (10% of the duty paid)",
            "ko": "\uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138 (\uB0B8 \uAE30\uBCF8\uAD00\uC138\uC758 10%)"
          },
          "source": {
            "title": "CBIC Customs Tariff 8515 80 90 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
            "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
          }
        }
      ],
      "note": {
        "en": "8515 80 90: basic duty 10%. India\u2013Korea CEPA 5% with certificate of origin; Social Welfare Surcharge 10% of the duty paid. IGST 18% on value + duties (input credit for registered buyers).",
        "ko": "8515 80 90: \uAE30\uBCF8\uAD00\uC138 10%. \uD55C-\uC778\uB3C4 CEPA 5% (\uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C \uD544\uC694). \uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138\uB294 \uB0B8 \uAD00\uC138\uC758 10%. IGST 18%(\uACFC\uC138\uAC00\uACA9+\uAD00\uC138, \uB4F1\uB85D \uC0AC\uC5C5\uC790\uB294 \uACF5\uC81C)."
      },
      "source": {
        "title": "CBIC Customs Tariff 8515 80 90 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
        "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
      }
    },
    "VN": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Korea\u2013Vietnam FTA",
      "note": {
        "en": "Line 8515.80.90 (laser and other welding machines n.e.c.). 2026 rates for Korean origin: Korea\u2013Vietnam FTA 0% (ASEAN\u2013Korea FTA 0%, RCEP 0%). VAT 8% until 2026-12-31 (Decree 174/2025), 10% from 2027. No Vietnamese anti-dumping or safeguard measure on this product from Korea (trav.gov.vn case list, 2026-12-06).",
        "ko": "\uB808\uC774\uC800 \uC6A9\uC811\uAE30\uB294 8515.80.90. 2026\uB144 \uD55C\uAD6D\uC0B0: \uD55C-\uBCA0\uD2B8\uB0A8 FTA 0% (\uD55C-\uC544\uC138\uC548 0%, RCEP 0%). \uBD80\uAC00\uC138\uB294 2026-12-31\uAE4C\uC9C0 8%(\uC2DC\uD589\uB839 174/2025), 2027\uB144\uBD80\uD130 10%. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C"
      },
      "source": {
        "title": "Ngh\u1ECB \u0111\u1ECBnh 26/2023/N\u0110-CP Ph\u1EE5 l\u1EE5c II 8515.80.90 (amendments 144/2024, 73/2025, 108/2025, 199/2025 checked: line not amended) \xB7 VKFTA Ngh\u1ECB \u0111\u1ECBnh 125/2022/N\u0110-CP \xB7 AKFTA/RCEP-Korea 2026 via MOIT VNTR (2026-12-06)",
        "url": "https://vntr.moit.gov.vn/search?t=good&id=85158090&v=85158090&country%5B%5D=66"
      }
    },
    "ID": {
      "mfn": 5,
      "pref": 0,
      "prefName": "IK-CEPA",
      "note": {
        "en": "8515.80.90: MFN 5%. IK-CEPA 0%, AKFTA 0%, RCEP 2% (2026). VAT 12% on 11/12 of value = 11% effective. No anti-dumping or safeguard duty. No border import restriction listed.",
        "ko": "8515.80.90: \uC77C\uBC18 5%. IK-CEPA 0%, \uD55C-\uC544\uC138\uC548 0%, RCEP 2% (2026\uB144). \uBD80\uAC00\uC138 12% \xD7 11/12 = \uC2E4\uD6A8 11%. \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C. \uD1B5\uAD00 \uADDC\uC81C \uC5C6\uC74C."
      },
      "source": {
        "title": "INSW detail-komoditas 8515.80.90 (MFN PMK 50/2026; IK-CEPA PMK 227/2022; AKFTA PMK 45/2022 jo. 152/2023; RCEP-Korea PMK 223/2022 jo. 37/2023; checked 2026-12-06)",
        "url": "https://www.insw.go.id/intr"
      }
    },
    "SA": {
      "mfn": 5,
      "note": {
        "en": "851580000001: duty 5%. No FTA in force with Korea. VAT 15% on value + duty. ZATCA lists a SABER certificate of conformity for this line. No GCC or Saudi anti-dumping measure on this Korean product. Laser welding machines.",
        "ko": "851580000001: \uAD00\uC138 5%. \uD55C\uAD6D\uACFC \uBC1C\uD6A8\uB41C FTA \uC5C6\uC74C. \uBD80\uAC00\uC138 15% (\uACFC\uC138\uAC00\uACA9+\uAD00\uC138). SABER \uC801\uD569\uC131 \uC778\uC99D\uC11C \uD544\uC694. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC870\uCE58 \uC5C6\uC74C. \uB808\uC774\uC800 \uC6A9\uC811\uAE30"
      },
      "source": {
        "title": "ZATCA Integrated Customs Tariff 851580000001 (checked 2026-12-06)",
        "url": "https://eservices.zatca.gov.sa/sites/sc/en/tariff/Pages/TariffPages/TariffSearch.aspx"
      },
      "pref": null,
      "prefName": null
    }
  },
  "8458.11": {
    "US": {
      "mfn": 4.4,
      "pref": 0,
      "prefName": "KORUS",
      "extra": [
        {
          "id": "s301fl",
          "allIn": 12.5,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Section 301 forced labor (Korea, all-in 12.5%)",
            "ko": "301\uC870 \uAC15\uC81C\uB178\uB3D9 \uAD00\uC138 (\uD55C\uAD6D\uC0B0 \uD569\uACC4 12.5%)"
          },
          "source": {
            "title": "FR 2026-15181: Section 301 forced labor, Korea all-in 12.5% from 2026-07-24 (HTSUS 9903.05.71, note 52)",
            "url": "https://www.federalregister.gov/documents/2026/07/28/2026-15181/notice-of-actions-in-section-301-investigations-of-acts-policies-and-practices-of-various-economies"
          }
        }
      ],
      "note": {
        "en": "8458.11.00 (NC horizontal lathes). Not on any Section 232 list, so the forced-labor 301 duty makes Korean goods 12.5% all-in even with KORUS. No US AD/CVD order on this product from Korea (ITA review-opportunity notices Dec 2025\u2013Nov 2026 checked). Pending: USTR proposed a Section 301 excess-capacity duty on Korea on 2026-12-03 (comments to 2027-01-05). Not in force; 232 goods would be exempt.",
        "ko": "8458.11.00(\uC218\uCE58\uC81C\uC5B4 \uC218\uD3C9 \uC120\uBC18). 232\uC870 \uBAA9\uB85D\uC5D0 \uC5C6\uC5B4 \uAC15\uC81C\uB178\uB3D9 301\uC870\uB85C KORUS\uB97C \uBC1B\uC544\uB3C4 \uD55C\uAD6D\uC0B0 \uD569\uACC4 12.5%\uC785\uB2C8\uB2E4. \uD55C\uAD6D\uC0B0 \uC774 \uD488\uBAA9\uC5D0 \uBBF8\uAD6D \uBC18\uB364\uD551\xB7\uC0C1\uACC4\uAD00\uC138 \uBA85\uB839 \uC5C6\uC74C (2025-12~2026-11 ITA \uACF5\uACE0 \uB300\uC870) \uB300\uAE30 \uC911: 2026-12-03 \uBBF8\uAD6D\uC774 \uD55C\uAD6D\uC0B0\uC5D0 \uACFC\uC789\uC0DD\uC0B0 301\uC870 \uAD00\uC138\uB97C \uC81C\uC548\uD588\uC2B5\uB2C8\uB2E4(\uC758\uACAC 2027-01-05\uAE4C\uC9C0). \uC544\uC9C1 \uC2DC\uD589 \uC804\uC774\uBA70 232 \uB300\uC0C1\uC740 \uC81C\uC678\uC548\uC785\uB2C8\uB2E4."
      },
      "source": {
        "title": "USITC HTS 8458.11.00 (HTSUS 2026 Rev.23)",
        "url": "https://hts.usitc.gov/search?query=8458.11.00"
      }
    },
    "DE": {
      "mfn": 2.7,
      "pref": 0,
      "prefName": "EU\u2013Korea FTA",
      "note": {
        "en": "CNC turning centres 8458 11 20. FTA 0%.",
        "ko": "CNC \uD130\uB2DD\uC13C\uD130 8458 11 20. FTA 0%"
      },
      "source": {
        "title": "EU TARIC / Access2Markets 8458112000 origin KR (2026-12-06)",
        "url": "https://ec.europa.eu/taxation_customs/dds2/taric/measures.jsp?Lang=en&SimDate=20261206&Area=KR&Taric=8458112000&LangDescr=en"
      }
    },
    "GB": {
      "mfn": 2,
      "pref": 0,
      "prefName": "UK\u2013Korea FTA",
      "note": {
        "en": "Line 8458112000. UK\u2013Korea FTA 0% instead of 2%. No UK trade remedy on this line.",
        "ko": "\uC138\uBC88 8458112000. \uC601\uAD6D-\uD55C\uAD6D FTA\uB85C 2% \uB300\uC2E0 0%. \uC774 \uC138\uBC88\uC5D0 \uC601\uAD6D \uBB34\uC5ED\uAD6C\uC81C \uC870\uCE58 \uC5C6\uC74C"
      },
      "source": {
        "title": "UK Trade Tariff 8458112000 (2026-12-06)",
        "url": "https://www.trade-tariff.service.gov.uk/commodities/8458112000"
      }
    },
    "TR": {
      "mfn": 2.7,
      "pref": 0,
      "prefName": "Korea\u2013T\xFCrkiye FTA",
      "alerts": [
        {
          "id": "tr-igv",
          "name": {
            "en": "No additional duty (\u0130GV) on this line",
            "ko": "\uC774 \uC138\uBC88\uC740 \uCD94\uAC00 \uAD00\uC138(\u0130GV) \uC5C6\uC74C"
          },
          "text": {
            "en": "This GT\u0130P is not listed in \u0130GV Decree Annex 1, so no \u0130GV applies even without Korean origin proof.",
            "ko": "\uC774 GT\u0130P\uC740 \u0130GV \uACB0\uC815 \uBD80\uC18D\uC11C 1\uC5D0 \uC5C6\uC5B4 \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59\uC774 \uC5C6\uC5B4\uB3C4 \u0130GV\uAC00 \uBD99\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4."
          },
          "source": {
            "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
            "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
          }
        }
      ],
      "note": {
        "en": "GT\u0130P 8458.11.20.00.11. CNC turning centres: .20.00.11 (up to 4 axes) or .12 (5+ axes), both 2.7% and no \u0130GV.",
        "ko": "GT\u0130P 8458.11.20.00.11. CNC \uD130\uB2DD\uC13C\uD130\uB294 .20.00.11(4\uCD95 \uC774\uD558) \uB610\uB294 .12(5\uCD95 \uC774\uC0C1), \uB458 \uB2E4 2.7%\uC5D0 \u0130GV \uC5C6\uC74C"
      },
      "source": {
        "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
        "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
      }
    },
    "CA": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Canada\u2013Korea FTA",
      "note": {
        "en": "8458.11.00: MFN free, CKFTA free. Not listed in the steel-derivative surtax order SOR/2025-267.",
        "ko": "8458.11.00: MFN \uBB34\uC138, \uD55C-\uCE90\uB098\uB2E4 FTA \uBB34\uC138. \uCCA0\uAC15 \uD30C\uC0DD\uD488 \uCD94\uAC00\uC138(SOR/2025-267) \uB300\uC0C1 \uC138\uBC88 \uC544\uB2D8."
      },
      "source": {
        "title": "CBSA Customs Tariff T2026-3 (read 2026-12-06), Ch.84",
        "url": "https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/2026/html/03/ch84-eng.html"
      }
    },
    "JP": {
      "mfn": 0,
      "pref": 0,
      "prefName": "RCEP",
      "note": {
        "en": "8458.11.000: free (Korea RCEP column also free).",
        "ko": "8458.11.000: \uBB34\uC138 (RCEP \uD55C\uAD6D\uB3C4 \uBB34\uC138)"
      },
      "source": {
        "title": "Japan Customs: Tariff Schedule as of 2026-12-03, Ch.84",
        "url": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_84.htm"
      }
    },
    "TH": {
      "mfn": 0,
      "pref": 0,
      "prefName": "ASEAN\u2013Korea FTA",
      "note": {
        "en": "8458.11.90 (spindle power over 4 kW): free.",
        "ko": "8458.11.90 (\uC2A4\uD540\uB4E4 4kW \uCD08\uACFC): \uBB34\uC138"
      },
      "source": {
        "title": "Thai Customs Integrated Tariff Database 8458.11.90 (2026-12-06; block 000 = MoF notice s.12, AK1 = ASEAN\u2013Korea)",
        "url": "http://itd.customs.go.th/igtf/viewerImportTariff.do"
      }
    },
    "MX": {
      "mfn": 0,
      "note": {
        "en": "8458.11.99 (NC turning centre): exempt. Only universal engine lathes (between centres \u22644.5 m, swing \u2264750 mm) are 8458.11.01 at 15%. Mexico has no FTA with Korea, so the general LIGIE rate applies.",
        "ko": "8458.11.99 (NC \uD130\uB2DD\uC13C\uD130): \uBA74\uC138. \uBC94\uC6A9 \uBCF4\uD1B5\uC120\uBC18(\uC13C\uD130 \uAC04 4.5m\xB7\uC2A4\uC719 750mm \uC774\uD558)\uB9CC .01 15%. \uBA55\uC2DC\uCF54\uB294 \uD55C\uAD6D\uACFC FTA\uAC00 \uC5C6\uC5B4 \uC77C\uBC18 \uC138\uC728\uC774 \uBD99\uC2B5\uB2C8\uB2E4."
      },
      "source": {
        "title": "DOF 2022-06-07: LIGIE (Tarifa); all 17 later LIGIE decrees to DOF 2026-12-04 checked (none changes this fraction)",
        "url": "https://dof.gob.mx/2022/SEECO/SEECO_070622.pdf"
      },
      "pref": null,
      "prefName": null
    },
    "CN": {
      "mfn": 9,
      "note": {
        "en": "China line 8458.1100. MFN 9%. Neither the China\u2013Korea FTA nor RCEP gives Korea a cut on CNC horizontal lathes. Import VAT 13%.",
        "ko": "\uC911\uAD6D \uC138\uBC88 8458.1100. \uC77C\uBC18 9%. \uD55C-\uC911 FTA\xB7RCEP \uBAA8\uB450 CNC \uC218\uD3C9 \uC120\uBC18\uC740 \uD55C\uAD6D \uC591\uD5C8 \uC5C6\uC74C. \uC218\uC785 \uBD80\uAC00\uC138 13%"
      },
      "source": {
        "title": "\u4E2D\u56FD \u8D22\u653F\u90E8 \u8FDB\u51FA\u53E3\u7A0E\u5219(2026) \xB7 2026\u5E74\u5173\u7A0E\u8C03\u6574\u65B9\u6848 \u9644\u4EF61\xB76 (\u7A0E\u59D4\u4F1A\u516C\u544A2025\u5E74\u7B2C11\u53F7)",
        "url": "https://gss.mof.gov.cn/gzdt/zhengcefabu/202512/t20251231_3981044.htm"
      },
      "pref": null,
      "prefName": null
    },
    "TW": {
      "mfn": 6,
      "note": {
        "en": "CCC 8458.11.00.00-8, Column 1 6% (Korea has no FTA with Taiwan). No Taiwan anti-dumping duty on this Korean product. Trade promotion fee 0.04%, business tax 5%.",
        "ko": "CCC 8458.11.00.00-8, \uC81C1\uB780 6% (\uD55C\uAD6D-\uB300\uB9CC FTA \uC5C6\uC74C). \uB300\uB9CC\uC758 \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uCD94\uC9C4\uBB34\uC5ED\uC11C\uBE44\uC2A4\uBE44 0.04%, \uC601\uC5C5\uC138 5%"
      },
      "source": {
        "title": "\u8CA1\u653F\u90E8\u95DC\u52D9\u7F72 \u6D77\u95DC\u9032\u53E3\u7A05\u5247 112\u5E74\u7248\u5408\u8A02\u672C + \u4FEE\u6B63 112.11.29\xB7113.8.14\xB7114.6.4\xB7115.1.28 (checked 2026-12-06)",
        "url": "https://law-out.mof.gov.tw/LawContent.aspx?id=FL006328"
      },
      "pref": null,
      "prefName": null
    },
    "IN": {
      "mfn": 7.5,
      "pref": 0,
      "prefName": "India\u2013Korea CEPA",
      "extra": [
        {
          "id": "sws",
          "ofDuty": 10,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Social Welfare Surcharge (10% of the duty paid)",
            "ko": "\uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138 (\uB0B8 \uAE30\uBCF8\uAD00\uC138\uC758 10%)"
          },
          "source": {
            "title": "CBIC Customs Tariff 8458 11 00 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
            "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
          }
        }
      ],
      "note": {
        "en": "8458 11 00: basic duty 7.5%. India\u2013Korea CEPA 0% with an institution-issued certificate of origin, so the Social Welfare Surcharge is also 0. IGST 18% on value + duties (input credit for registered buyers).",
        "ko": "8458 11 00: \uAE30\uBCF8\uAD00\uC138 7.5%. \uD55C-\uC778\uB3C4 CEPA 0% (\uAE30\uAD00 \uBC1C\uAE09 \uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C \uD544\uC694)\uB77C \uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138\uB3C4 0. IGST 18%(\uACFC\uC138\uAC00\uACA9+\uAD00\uC138, \uB4F1\uB85D \uC0AC\uC5C5\uC790\uB294 \uACF5\uC81C)."
      },
      "source": {
        "title": "CBIC Customs Tariff 8458 11 00 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
        "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
      }
    },
    "VN": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Korea\u2013Vietnam FTA",
      "note": {
        "en": "Line 8458.11.90 (spindle power over 4 kW). Up to 4 kW: 8458.11.10, also 0%. 2026 rates for Korean origin: Korea\u2013Vietnam FTA 0% (ASEAN\u2013Korea FTA 0%, RCEP 0%). VAT 8% until 2026-12-31 (Decree 174/2025), 10% from 2027. No Vietnamese anti-dumping or safeguard measure on this product from Korea (trav.gov.vn case list, 2026-12-06).",
        "ko": "\uC8FC\uCD95 4kW \uCD08\uACFC\uB294 8458.11.90, 4kW \uC774\uD558 8458.11.10\uB3C4 0%. 2026\uB144 \uD55C\uAD6D\uC0B0: \uD55C-\uBCA0\uD2B8\uB0A8 FTA 0% (\uD55C-\uC544\uC138\uC548 0%, RCEP 0%). \uBD80\uAC00\uC138\uB294 2026-12-31\uAE4C\uC9C0 8%(\uC2DC\uD589\uB839 174/2025), 2027\uB144\uBD80\uD130 10%. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C"
      },
      "source": {
        "title": "Ngh\u1ECB \u0111\u1ECBnh 26/2023/N\u0110-CP Ph\u1EE5 l\u1EE5c II 8458.11.90 (amendments 144/2024, 73/2025, 108/2025, 199/2025 checked: line not amended) \xB7 VKFTA Ngh\u1ECB \u0111\u1ECBnh 125/2022/N\u0110-CP \xB7 AKFTA/RCEP-Korea 2026 via MOIT VNTR (2026-12-06)",
        "url": "https://vntr.moit.gov.vn/search?t=good&id=84581190&v=84581190&country%5B%5D=66"
      }
    },
    "ID": {
      "mfn": 10,
      "pref": 0,
      "prefName": "IK-CEPA",
      "note": {
        "en": "8458.11.90: MFN 10%. IK-CEPA 0%, AKFTA 0%, RCEP 2% (2026). VAT 12% on 11/12 of value = 11% effective. No anti-dumping or safeguard duty. Spindle power over 4 kW. Only used (non-new) units need a PI/LS under Permendag 16/2025; new units have no border restriction.",
        "ko": "8458.11.90: \uC77C\uBC18 10%. IK-CEPA 0%, \uD55C-\uC544\uC138\uC548 0%, RCEP 2% (2026\uB144). \uBD80\uAC00\uC138 12% \xD7 11/12 = \uC2E4\uD6A8 11%. \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C. \uC8FC\uCD95 \uCD9C\uB825 4kW \uCD08\uACFC. \uC911\uACE0(\uC2E0\uD488 \uC544\uB2D8)\uB9CC \uC218\uC785 \uC2B9\uC778(PI)\xB7\uAC80\uC0AC(LS) \uB300\uC0C1\uC774\uACE0 \uC2E0\uD488\uC740 \uD1B5\uAD00 \uC81C\uD55C\uC774 \uC5C6\uC2B5\uB2C8\uB2E4."
      },
      "source": {
        "title": "INSW detail-komoditas 8458.11.90 (MFN PMK 50/2026; IK-CEPA PMK 227/2022; AKFTA PMK 45/2022 jo. 152/2023; RCEP-Korea PMK 223/2022 jo. 37/2023; checked 2026-12-06)",
        "url": "https://www.insw.go.id/intr"
      }
    },
    "SA": {
      "mfn": 5,
      "note": {
        "en": "845811009999: duty 5%. No FTA in force with Korea. VAT 15% on value + duty. ZATCA lists a SABER certificate of conformity for this line. No GCC or Saudi anti-dumping measure on this Korean product. Ultra-precision lathes (positioning better than 6 \xB5m) are 845811000001 and fall under nuclear export-control rules.",
        "ko": "845811009999: \uAD00\uC138 5%. \uD55C\uAD6D\uACFC \uBC1C\uD6A8\uB41C FTA \uC5C6\uC74C. \uBD80\uAC00\uC138 15% (\uACFC\uC138\uAC00\uACA9+\uAD00\uC138). SABER \uC801\uD569\uC131 \uC778\uC99D\uC11C \uD544\uC694. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC870\uCE58 \uC5C6\uC74C. \uC704\uCE58 \uC815\uBC00\uB3C4 6\xB5m\uBCF4\uB2E4 \uC88B\uC740 \uCD08\uC815\uBC00 \uC120\uBC18\uC740 845811000001\uB85C \uC6D0\uC790\uB825 \uD1B5\uC81C \uB300\uC0C1"
      },
      "source": {
        "title": "ZATCA Integrated Customs Tariff 845811009999 (checked 2026-12-06)",
        "url": "https://eservices.zatca.gov.sa/sites/sc/en/tariff/Pages/TariffPages/TariffSearch.aspx"
      },
      "pref": null,
      "prefName": null
    }
  },
  "8457.10": {
    "US": {
      "mfn": 4.2,
      "pref": 0,
      "prefName": "KORUS",
      "extra": [
        {
          "id": "s232iii",
          "allIn": 15,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Section 232 Annex III (9903.82.10): all-in 15% until 2027-12-31, only if steel is \u226515% of weight",
            "ko": "232\uC870 Annex III (9903.82.10): 2027-12-31\uAE4C\uC9C0 \uD569\uACC4 15%, \uCCA0\uAC15 \uBB34\uAC8C\uAC00 15% \uC774\uC0C1\uC77C \uB54C\uB9CC"
          },
          "source": {
            "title": "Proclamation 11021 (FR 2026-06960), Annex I-A/I-B/III",
            "url": "https://www.govinfo.gov/content/pkg/FR-2026-04-09/pdf/2026-06960.pdf"
          }
        }
      ],
      "note": {
        "en": "8457.10.00 is on Annex III: a steel-framed machining centre pays 15% all-in until 2027-12-31 (no 301 on top). No Korean AD/CVD order. Pending: USTR proposed a Section 301 excess-capacity duty on Korea on 2026-12-03 (comments to 2027-01-05). Not in force; 232 goods would be exempt.",
        "ko": "8457.10.00\uC740 Annex III \uB300\uC0C1\uC774\uB77C \uCCA0\uAC15 \uBE44\uC911\uC774 \uD070 \uBA38\uC2DC\uB2DD\uC13C\uD130\uB294 2027-12-31\uAE4C\uC9C0 \uD569\uACC4 15%(301\uC870\uB294 \uC548 \uBD99\uC74C). \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uB300\uAE30 \uC911: 2026-12-03 \uBBF8\uAD6D\uC774 \uD55C\uAD6D\uC0B0\uC5D0 \uACFC\uC789\uC0DD\uC0B0 301\uC870 \uAD00\uC138\uB97C \uC81C\uC548\uD588\uC2B5\uB2C8\uB2E4(\uC758\uACAC 2027-01-05\uAE4C\uC9C0). \uC544\uC9C1 \uC2DC\uD589 \uC804\uC774\uBA70 232 \uB300\uC0C1\uC740 \uC81C\uC678\uC548\uC785\uB2C8\uB2E4."
      },
      "source": {
        "title": "USITC HTS 8457.10.00 (HTSUS 2026 Rev.23)",
        "url": "https://hts.usitc.gov/search?query=8457.10.00"
      }
    },
    "DE": {
      "mfn": 2.7,
      "pref": 0,
      "prefName": "EU\u2013Korea FTA",
      "note": {
        "en": "Vertical machining centres fall under 'other' 8457 10 90. FTA 0%.",
        "ko": "\uC218\uC9C1 \uBA38\uC2DC\uB2DD\uC13C\uD130\uB294 \uAE30\uD0C0(8457 10 90). FTA 0%"
      },
      "source": {
        "title": "EU TARIC / Access2Markets 8457109000 origin KR (2026-12-06)",
        "url": "https://ec.europa.eu/taxation_customs/dds2/taric/measures.jsp?Lang=en&SimDate=20261206&Area=KR&Taric=8457109000&LangDescr=en"
      }
    },
    "GB": {
      "mfn": 2,
      "pref": 0,
      "prefName": "UK\u2013Korea FTA",
      "note": {
        "en": "Line 8457109000. UK\u2013Korea FTA 0% instead of 2%. No UK trade remedy on this line.",
        "ko": "\uC138\uBC88 8457109000. \uC601\uAD6D-\uD55C\uAD6D FTA\uB85C 2% \uB300\uC2E0 0%. \uC774 \uC138\uBC88\uC5D0 \uC601\uAD6D \uBB34\uC5ED\uAD6C\uC81C \uC870\uCE58 \uC5C6\uC74C"
      },
      "source": {
        "title": "UK Trade Tariff 8457109000 (2026-12-06)",
        "url": "https://www.trade-tariff.service.gov.uk/commodities/8457109000"
      }
    },
    "TR": {
      "mfn": 2.7,
      "pref": 0,
      "prefName": "Korea\u2013T\xFCrkiye FTA",
      "alerts": [
        {
          "id": "tr-igv",
          "name": {
            "en": "Additional duty (\u0130GV): 0% with Korean origin proof, 10% without",
            "ko": "\uCD94\uAC00 \uAD00\uC138(\u0130GV): \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59 \uC2DC 0%, \uC5C6\uC73C\uBA74 10%"
          },
          "text": {
            "en": "Korean-origin goods pay no \u0130GV. Without Korean preferential origin proof (e.g. shipped via the EU on an A.TR) the non-preferential \u0130GV of 10% applies.",
            "ko": "\uD55C\uAD6D\uC0B0\uC740 \u0130GV\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59 \uC5C6\uC774 \uB4E4\uC5B4\uAC00\uBA74(EU\uB97C \uAC70\uCCD0 A.TR\uB85C \uB4E4\uC5B4\uAC00\uB294 \uACBD\uC6B0 \uB4F1) \uC77C\uBC18\uAD6D \u0130GV 10%\uAC00 \uBD99\uC2B5\uB2C8\uB2E4."
          },
          "source": {
            "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
            "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
          }
        }
      ],
      "note": {
        "en": "GT\u0130P 8457.10.90.00.11. Vertical machining centre (not bridge type, up to 4 axes) .90.00.11; 5-axis .12; bridge type .14/.15; all same rates.",
        "ko": "GT\u0130P 8457.10.90.00.11. \uC218\uC9C1 \uBA38\uC2DC\uB2DD\uC13C\uD130(\uBE0C\uB9AC\uC9C0\uD615 \uC544\uB2D8, 4\uCD95 \uC774\uD558)\uB294 .90.00.11. 5\uCD95 .12, \uBE0C\uB9AC\uC9C0\uD615 .14\xB7.15\uB3C4 \uC138\uC728 \uAC19\uC74C"
      },
      "source": {
        "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
        "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
      }
    },
    "CA": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Canada\u2013Korea FTA",
      "note": {
        "en": "8457.10.00: MFN free, CKFTA free. Not listed in the steel-derivative surtax order SOR/2025-267.",
        "ko": "8457.10.00: MFN \uBB34\uC138, \uD55C-\uCE90\uB098\uB2E4 FTA \uBB34\uC138. \uCCA0\uAC15 \uD30C\uC0DD\uD488 \uCD94\uAC00\uC138(SOR/2025-267) \uB300\uC0C1 \uC138\uBC88 \uC544\uB2D8."
      },
      "source": {
        "title": "CBSA Customs Tariff T2026-3 (read 2026-12-06), Ch.84",
        "url": "https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/2026/html/03/ch84-eng.html"
      }
    },
    "JP": {
      "mfn": 0,
      "pref": 0,
      "prefName": "RCEP",
      "note": {
        "en": "8457.10.000: free (Korea RCEP column also free).",
        "ko": "8457.10.000: \uBB34\uC138 (RCEP \uD55C\uAD6D\uB3C4 \uBB34\uC138)"
      },
      "source": {
        "title": "Japan Customs: Tariff Schedule as of 2026-12-03, Ch.84",
        "url": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_84.htm"
      }
    },
    "TH": {
      "mfn": 0,
      "pref": 0,
      "prefName": "ASEAN\u2013Korea FTA",
      "note": {
        "en": "8457.10.90 (spindle power over 4 kW): free.",
        "ko": "8457.10.90 (\uC2A4\uD540\uB4E4 4kW \uCD08\uACFC): \uBB34\uC138"
      },
      "source": {
        "title": "Thai Customs Integrated Tariff Database 8457.10.90 (2026-12-06; block 000 = MoF notice s.12, AK1 = ASEAN\u2013Korea)",
        "url": "http://itd.customs.go.th/igtf/viewerImportTariff.do"
      }
    },
    "MX": {
      "mfn": 0,
      "note": {
        "en": "8457.10.01: exempt. Mexico has no FTA with Korea, so the general LIGIE rate applies.",
        "ko": "8457.10.01: \uBA74\uC138. \uBA55\uC2DC\uCF54\uB294 \uD55C\uAD6D\uACFC FTA\uAC00 \uC5C6\uC5B4 \uC77C\uBC18 \uC138\uC728\uC774 \uBD99\uC2B5\uB2C8\uB2E4."
      },
      "source": {
        "title": "DOF 2022-06-07: LIGIE (Tarifa); all 17 later LIGIE decrees to DOF 2026-12-04 checked (none changes this fraction)",
        "url": "https://dof.gob.mx/2022/SEECO/SEECO_070622.pdf"
      },
      "pref": null,
      "prefName": null
    },
    "CN": {
      "mfn": 9,
      "pref": 6.7,
      "prefName": "China\u2013Korea FTA",
      "note": {
        "en": "China line 8457.1010. MFN 9%, China\u2013Korea FTA 6.7% (no RCEP cut for Korea). Vertical machining centre line; horizontal 8457.1020 and gantry 8457.1030 also 9%/FTA 6.7%. Import VAT 13%.",
        "ko": "\uC911\uAD6D \uC138\uBC88 8457.1010. \uC77C\uBC18 9%, \uD55C-\uC911 FTA 6.7% (RCEP \uD55C\uAD6D \uC591\uD5C8 \uC5C6\uC74C). \uC218\uC9C1\uD615 \uC138\uBC88. \uC218\uD3C9\uD615 8457.1020\xB7\uBB38\uD615 8457.1030\uB3C4 9%, FTA 6.7%. \uC218\uC785 \uBD80\uAC00\uC138 13%"
      },
      "source": {
        "title": "\u4E2D\u56FD \u8D22\u653F\u90E8 \u8FDB\u51FA\u53E3\u7A0E\u5219(2026) \xB7 2026\u5E74\u5173\u7A0E\u8C03\u6574\u65B9\u6848 \u9644\u4EF61\xB76 (\u7A0E\u59D4\u4F1A\u516C\u544A2025\u5E74\u7B2C11\u53F7)",
        "url": "https://gss.mof.gov.cn/gzdt/zhengcefabu/202512/t20251231_3981044.htm"
      }
    },
    "TW": {
      "mfn": 6,
      "note": {
        "en": "CCC 8457.10.00.00-0, Column 1 6% (Korea has no FTA with Taiwan). No Taiwan anti-dumping duty on this Korean product. Trade promotion fee 0.04%, business tax 5%.",
        "ko": "CCC 8457.10.00.00-0, \uC81C1\uB780 6% (\uD55C\uAD6D-\uB300\uB9CC FTA \uC5C6\uC74C). \uB300\uB9CC\uC758 \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uCD94\uC9C4\uBB34\uC5ED\uC11C\uBE44\uC2A4\uBE44 0.04%, \uC601\uC5C5\uC138 5%"
      },
      "source": {
        "title": "\u8CA1\u653F\u90E8\u95DC\u52D9\u7F72 \u6D77\u95DC\u9032\u53E3\u7A05\u5247 112\u5E74\u7248\u5408\u8A02\u672C + \u4FEE\u6B63 112.11.29\xB7113.8.14\xB7114.6.4\xB7115.1.28 (checked 2026-12-06)",
        "url": "https://law-out.mof.gov.tw/LawContent.aspx?id=FL006328"
      },
      "pref": null,
      "prefName": null
    },
    "IN": {
      "mfn": 7.5,
      "pref": 0,
      "prefName": "India\u2013Korea CEPA",
      "extra": [
        {
          "id": "sws",
          "ofDuty": 10,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Social Welfare Surcharge (10% of the duty paid)",
            "ko": "\uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138 (\uB0B8 \uAE30\uBCF8\uAD00\uC138\uC758 10%)"
          },
          "source": {
            "title": "CBIC Customs Tariff 8457 10 20 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
            "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
          }
        }
      ],
      "note": {
        "en": "8457 10 20 (vertical; horizontal 8457 10 10): basic duty 7.5%. India\u2013Korea CEPA 0% with an institution-issued certificate of origin, so the Social Welfare Surcharge is also 0. IGST 18% on value + duties (input credit for registered buyers).",
        "ko": "8457 10 20 (vertical; horizontal 8457 10 10): \uAE30\uBCF8\uAD00\uC138 7.5%. \uD55C-\uC778\uB3C4 CEPA 0% (\uAE30\uAD00 \uBC1C\uAE09 \uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C \uD544\uC694)\uB77C \uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138\uB3C4 0. IGST 18%(\uACFC\uC138\uAC00\uACA9+\uAD00\uC138, \uB4F1\uB85D \uC0AC\uC5C5\uC790\uB294 \uACF5\uC81C)."
      },
      "source": {
        "title": "CBIC Customs Tariff 8457 10 20 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
        "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
      }
    },
    "VN": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Korea\u2013Vietnam FTA",
      "note": {
        "en": "Line 8457.10.90 (spindle power over 4 kW). Up to 4 kW: 8457.10.10, also 0%. 2026 rates for Korean origin: Korea\u2013Vietnam FTA 0% (ASEAN\u2013Korea FTA 0%, RCEP 0%). VAT 8% until 2026-12-31 (Decree 174/2025), 10% from 2027. No Vietnamese anti-dumping or safeguard measure on this product from Korea (trav.gov.vn case list, 2026-12-06).",
        "ko": "\uC8FC\uCD95 4kW \uCD08\uACFC\uB294 8457.10.90, 4kW \uC774\uD558\uB3C4 0%. 2026\uB144 \uD55C\uAD6D\uC0B0: \uD55C-\uBCA0\uD2B8\uB0A8 FTA 0% (\uD55C-\uC544\uC138\uC548 0%, RCEP 0%). \uBD80\uAC00\uC138\uB294 2026-12-31\uAE4C\uC9C0 8%(\uC2DC\uD589\uB839 174/2025), 2027\uB144\uBD80\uD130 10%. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C"
      },
      "source": {
        "title": "Ngh\u1ECB \u0111\u1ECBnh 26/2023/N\u0110-CP Ph\u1EE5 l\u1EE5c II 8457.10.90 (amendments 144/2024, 73/2025, 108/2025, 199/2025 checked: line not amended) \xB7 VKFTA Ngh\u1ECB \u0111\u1ECBnh 125/2022/N\u0110-CP \xB7 AKFTA/RCEP-Korea 2026 via MOIT VNTR (2026-12-06)",
        "url": "https://vntr.moit.gov.vn/search?t=good&id=84571090&v=84571090&country%5B%5D=66"
      }
    },
    "ID": {
      "mfn": 10,
      "pref": 0,
      "prefName": "IK-CEPA",
      "note": {
        "en": "8457.10.90: MFN 10%. IK-CEPA 0%, AKFTA 0%, RCEP 0% (2026). VAT 12% on 11/12 of value = 11% effective. No anti-dumping or safeguard duty. Spindle power over 4 kW. Only used (non-new) units need a PI/LS under Permendag 16/2025; new units have no border restriction.",
        "ko": "8457.10.90: \uC77C\uBC18 10%. IK-CEPA 0%, \uD55C-\uC544\uC138\uC548 0%, RCEP 0% (2026\uB144). \uBD80\uAC00\uC138 12% \xD7 11/12 = \uC2E4\uD6A8 11%. \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C. \uC8FC\uCD95 \uCD9C\uB825 4kW \uCD08\uACFC. \uC911\uACE0(\uC2E0\uD488 \uC544\uB2D8)\uB9CC \uC218\uC785 \uC2B9\uC778(PI)\xB7\uAC80\uC0AC(LS) \uB300\uC0C1\uC774\uACE0 \uC2E0\uD488\uC740 \uD1B5\uAD00 \uC81C\uD55C\uC774 \uC5C6\uC2B5\uB2C8\uB2E4."
      },
      "source": {
        "title": "INSW detail-komoditas 8457.10.90 (MFN PMK 50/2026; IK-CEPA PMK 227/2022; AKFTA PMK 45/2022 jo. 152/2023; RCEP-Korea PMK 223/2022 jo. 37/2023; checked 2026-12-06)",
        "url": "https://www.insw.go.id/intr"
      }
    },
    "SA": {
      "mfn": 5,
      "note": {
        "en": "845710000000: duty 5%. No FTA in force with Korea. VAT 15% on value + duty. ZATCA lists a SABER certificate of conformity for this line. No GCC or Saudi anti-dumping measure on this Korean product.",
        "ko": "845710000000: \uAD00\uC138 5%. \uD55C\uAD6D\uACFC \uBC1C\uD6A8\uB41C FTA \uC5C6\uC74C. \uBD80\uAC00\uC138 15% (\uACFC\uC138\uAC00\uACA9+\uAD00\uC138). SABER \uC801\uD569\uC131 \uC778\uC99D\uC11C \uD544\uC694. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC870\uCE58 \uC5C6\uC74C."
      },
      "source": {
        "title": "ZATCA Integrated Customs Tariff 845710000000 (checked 2026-12-06)",
        "url": "https://eservices.zatca.gov.sa/sites/sc/en/tariff/Pages/TariffPages/TariffSearch.aspx"
      },
      "pref": null,
      "prefName": null
    }
  },
  "8462.62": {
    "US": {
      "mfn": 4.4,
      "pref": 0,
      "prefName": "KORUS",
      "extra": [
        {
          "id": "s301fl",
          "allIn": 12.5,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Section 301 forced labor (Korea, all-in 12.5%)",
            "ko": "301\uC870 \uAC15\uC81C\uB178\uB3D9 \uAD00\uC138 (\uD55C\uAD6D\uC0B0 \uD569\uACC4 12.5%)"
          },
          "source": {
            "title": "FR 2026-15181: Section 301 forced labor, Korea all-in 12.5% from 2026-07-24 (HTSUS 9903.05.71, note 52)",
            "url": "https://www.federalregister.gov/documents/2026/07/28/2026-15181/notice-of-actions-in-section-301-investigations-of-acts-policies-and-practices-of-various-economies"
          }
        }
      ],
      "note": {
        "en": "8462.62.50 (mechanical presses, not NC; NC ones are 8462.62.40, same 4.4%). Not on any Section 232 list, so the forced-labor 301 duty makes Korean goods 12.5% all-in even with KORUS. No US AD/CVD order on this product from Korea (ITA review-opportunity notices Dec 2025\u2013Nov 2026 checked). Pending: USTR proposed a Section 301 excess-capacity duty on Korea on 2026-12-03 (comments to 2027-01-05). Not in force; 232 goods would be exempt.",
        "ko": "8462.62.50(\uC218\uCE58\uC81C\uC5B4\uAC00 \uC544\uB2CC \uAE30\uACC4\uC2DD \uD504\uB808\uC2A4, \uC218\uCE58\uC81C\uC5B4\uB294 8462.62.40 \uAC19\uC740 4.4%). 232\uC870 \uBAA9\uB85D\uC5D0 \uC5C6\uC5B4 \uAC15\uC81C\uB178\uB3D9 301\uC870\uB85C KORUS\uB97C \uBC1B\uC544\uB3C4 \uD55C\uAD6D\uC0B0 \uD569\uACC4 12.5%\uC785\uB2C8\uB2E4. \uD55C\uAD6D\uC0B0 \uC774 \uD488\uBAA9\uC5D0 \uBBF8\uAD6D \uBC18\uB364\uD551\xB7\uC0C1\uACC4\uAD00\uC138 \uBA85\uB839 \uC5C6\uC74C (2025-12~2026-11 ITA \uACF5\uACE0 \uB300\uC870) \uB300\uAE30 \uC911: 2026-12-03 \uBBF8\uAD6D\uC774 \uD55C\uAD6D\uC0B0\uC5D0 \uACFC\uC789\uC0DD\uC0B0 301\uC870 \uAD00\uC138\uB97C \uC81C\uC548\uD588\uC2B5\uB2C8\uB2E4(\uC758\uACAC 2027-01-05\uAE4C\uC9C0). \uC544\uC9C1 \uC2DC\uD589 \uC804\uC774\uBA70 232 \uB300\uC0C1\uC740 \uC81C\uC678\uC548\uC785\uB2C8\uB2E4."
      },
      "source": {
        "title": "USITC HTS 8462.62.50 (HTSUS 2026 Rev.23)",
        "url": "https://hts.usitc.gov/search?query=8462.62.50"
      }
    },
    "DE": {
      "mfn": 1.7,
      "pref": 0,
      "prefName": "EU\u2013Korea FTA",
      "note": {
        "en": "Non-NC mechanical presses 8462 62 90 (1.7%); NC presses 8462 62 10 are 2.7%. FTA 0%.",
        "ko": "\uC218\uCE58\uC81C\uC5B4 \uC544\uB2CC \uD504\uB808\uC2A4 8462 62 90(1.7%), \uC218\uCE58\uC81C\uC5B4 8462 62 10\uC740 2.7%. FTA 0%"
      },
      "source": {
        "title": "EU TARIC / Access2Markets 8462629000 origin KR (2026-12-06)",
        "url": "https://ec.europa.eu/taxation_customs/dds2/taric/measures.jsp?Lang=en&SimDate=20261206&Area=KR&Taric=8462629000&LangDescr=en"
      }
    },
    "GB": {
      "mfn": 0,
      "pref": 0,
      "prefName": "UK\u2013Korea FTA",
      "note": {
        "en": "Line 8462629000. UK duty is 0% for all origins. No UK trade remedy on this line.",
        "ko": "\uC138\uBC88 8462629000. \uC601\uAD6D \uAD00\uC138\uB294 \uBAA8\uB4E0 \uB098\uB77C 0%. \uC774 \uC138\uBC88\uC5D0 \uC601\uAD6D \uBB34\uC5ED\uAD6C\uC81C \uC870\uCE58 \uC5C6\uC74C"
      },
      "source": {
        "title": "UK Trade Tariff 8462629000 (2026-12-06)",
        "url": "https://www.trade-tariff.service.gov.uk/commodities/8462629000"
      }
    },
    "TR": {
      "mfn": 1.7,
      "pref": 0,
      "prefName": "Korea\u2013T\xFCrkiye FTA",
      "alerts": [
        {
          "id": "tr-igv",
          "name": {
            "en": "Additional duty (\u0130GV): 0% with Korean origin proof, 7% without",
            "ko": "\uCD94\uAC00 \uAD00\uC138(\u0130GV): \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59 \uC2DC 0%, \uC5C6\uC73C\uBA74 7%"
          },
          "text": {
            "en": "Korean-origin goods pay no \u0130GV. Without Korean preferential origin proof (e.g. shipped via the EU on an A.TR) the non-preferential \u0130GV of 7% applies.",
            "ko": "\uD55C\uAD6D\uC0B0\uC740 \u0130GV\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59 \uC5C6\uC774 \uB4E4\uC5B4\uAC00\uBA74(EU\uB97C \uAC70\uCCD0 A.TR\uB85C \uB4E4\uC5B4\uAC00\uB294 \uACBD\uC6B0 \uB4F1) \uC77C\uBC18\uAD6D \u0130GV 7%\uAC00 \uBD99\uC2B5\uB2C8\uB2E4."
          },
          "source": {
            "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
            "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
          }
        }
      ],
      "note": {
        "en": "GT\u0130P 8462.62.90.00.00. Non-NC mechanical presses .90.00 (1.7%); NC presses .10.00 are 2.7%, \u0130GV also 7%.",
        "ko": "GT\u0130P 8462.62.90.00.00. \uC218\uCE58\uC81C\uC5B4 \uC544\uB2CC \uAE30\uACC4\uC2DD \uD504\uB808\uC2A4\uB294 .90.00(1.7%). \uC218\uCE58\uC81C\uC5B4(.10.00)\uB294 2.7%, \u0130GV\uB294 \uAC19\uC740 7%"
      },
      "source": {
        "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
        "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
      }
    },
    "CA": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Canada\u2013Korea FTA",
      "note": {
        "en": "8462.62.90 (not numerically controlled); 8462.62.10 (NC) is also free. Not listed in the steel-derivative surtax order SOR/2025-267.",
        "ko": "8462.62.90 (NC \uC544\uB2D8). NC\uD615 .10\uB3C4 \uBB34\uC138. \uCCA0\uAC15 \uD30C\uC0DD\uD488 \uCD94\uAC00\uC138(SOR/2025-267) \uB300\uC0C1 \uC138\uBC88 \uC544\uB2D8."
      },
      "source": {
        "title": "CBSA Customs Tariff T2026-3 (read 2026-12-06), Ch.84",
        "url": "https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/2026/html/03/ch84-eng.html"
      }
    },
    "JP": {
      "mfn": 0,
      "pref": 0,
      "prefName": "RCEP",
      "note": {
        "en": "8462.62.000: free (Korea RCEP column also free).",
        "ko": "8462.62.000: \uBB34\uC138 (RCEP \uD55C\uAD6D\uB3C4 \uBB34\uC138)"
      },
      "source": {
        "title": "Japan Customs: Tariff Schedule as of 2026-12-03, Ch.84",
        "url": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_84.htm"
      }
    },
    "TH": {
      "mfn": 5,
      "pref": 0,
      "prefName": "ASEAN\u2013Korea FTA",
      "note": {
        "en": "8462.62.99 (not NC, not forging/die-stamping): 5%; 8462.62.91 forging/die-stamping is also 5%.",
        "ko": "8462.62.99 (NC \uC544\uB2D8): 5%. \uB2E8\uC870\xB7\uD615\uB2E8\uC870\uC6A9 .91\uB3C4 5%"
      },
      "source": {
        "title": "Thai Customs Integrated Tariff Database 8462.62.99 (2026-12-06; block 000 = MoF notice s.12, AK1 = ASEAN\u2013Korea)",
        "url": "http://itd.customs.go.th/igtf/viewerImportTariff.do"
      }
    },
    "MX": {
      "mfn": 0,
      "note": {
        "en": "8462.62.99 (other): exempt. Mechanical presses \u2264200 t not for punching are 8462.62.01 at 15%. Mexico has no FTA with Korea, so the general LIGIE rate applies.",
        "ko": "8462.62.99 (\uADF8 \uBC16): \uBA74\uC138. 200t \uC774\uD558(\uD380\uCE6D\uC6A9 \uC81C\uC678)\uB294 .01 15%. \uBA55\uC2DC\uCF54\uB294 \uD55C\uAD6D\uACFC FTA\uAC00 \uC5C6\uC5B4 \uC77C\uBC18 \uC138\uC728\uC774 \uBD99\uC2B5\uB2C8\uB2E4."
      },
      "source": {
        "title": "DOF 2022-06-07: LIGIE (Tarifa); all 17 later LIGIE decrees to DOF 2026-12-04 checked (none changes this fraction)",
        "url": "https://dof.gob.mx/2022/SEECO/SEECO_070622.pdf"
      },
      "pref": null,
      "prefName": null
    },
    "CN": {
      "mfn": 9,
      "pref": 8.8,
      "prefName": "China\u2013Korea FTA",
      "note": {
        "en": "China line 8462.6290. MFN 9%, China\u2013Korea FTA 8.8% (no RCEP cut for Korea). Non-CNC mechanical presses. CNC mechanical presses 8462.6210: FTA 8%. Import VAT 13%.",
        "ko": "\uC911\uAD6D \uC138\uBC88 8462.6290. \uC77C\uBC18 9%, \uD55C-\uC911 FTA 8.8% (RCEP \uD55C\uAD6D \uC591\uD5C8 \uC5C6\uC74C). CNC \uC544\uB2CC \uAE30\uACC4\uC2DD \uD504\uB808\uC2A4. CNC\uB294 8462.6210, FTA 8%. \uC218\uC785 \uBD80\uAC00\uC138 13%"
      },
      "source": {
        "title": "\u4E2D\u56FD \u8D22\u653F\u90E8 \u8FDB\u51FA\u53E3\u7A0E\u5219(2026) \xB7 2026\u5E74\u5173\u7A0E\u8C03\u6574\u65B9\u6848 \u9644\u4EF61\xB76 (\u7A0E\u59D4\u4F1A\u516C\u544A2025\u5E74\u7B2C11\u53F7)",
        "url": "https://gss.mof.gov.cn/gzdt/zhengcefabu/202512/t20251231_3981044.htm"
      }
    },
    "TW": {
      "mfn": 4,
      "note": {
        "en": "CCC 8462.62.90.00-1, Column 1 4% (Korea has no FTA with Taiwan). Non-CNC mechanical presses; CNC ones (8462.62.10.00-8) 5%. No Taiwan anti-dumping duty on this Korean product. Trade promotion fee 0.04%, business tax 5%.",
        "ko": "CCC 8462.62.90.00-1, \uC81C1\uB780 4% (\uD55C\uAD6D-\uB300\uB9CC FTA \uC5C6\uC74C). CNC \uC544\uB2CC \uAE30\uACC4\uC2DD \uD504\uB808\uC2A4. CNC(8462.62.10.00-8)\uB294 5%. \uB300\uB9CC\uC758 \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uCD94\uC9C4\uBB34\uC5ED\uC11C\uBE44\uC2A4\uBE44 0.04%, \uC601\uC5C5\uC138 5%"
      },
      "source": {
        "title": "\u8CA1\u653F\u90E8\u95DC\u52D9\u7F72 \u6D77\u95DC\u9032\u53E3\u7A05\u5247 112\u5E74\u7248\u5408\u8A02\u672C + \u4FEE\u6B63 112.11.29\xB7113.8.14\xB7114.6.4\xB7115.1.28 (checked 2026-12-06)",
        "url": "https://law-out.mof.gov.tw/LawContent.aspx?id=FL006328"
      },
      "pref": null,
      "prefName": null
    },
    "IN": {
      "mfn": 7.5,
      "pref": 0,
      "prefName": "India\u2013Korea CEPA",
      "extra": [
        {
          "id": "sws",
          "ofDuty": 10,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Social Welfare Surcharge (10% of the duty paid)",
            "ko": "\uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138 (\uB0B8 \uAE30\uBCF8\uAD00\uC138\uC758 10%)"
          },
          "source": {
            "title": "CBIC Customs Tariff 8462 62 00 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
            "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
          }
        }
      ],
      "note": {
        "en": "8462 62 00: basic duty 7.5%. India\u2013Korea CEPA 0% with an institution-issued certificate of origin, so the Social Welfare Surcharge is also 0. IGST 18% on value + duties (input credit for registered buyers). CEPA table is in HS2012 codes; 846262 falls inside its range 846229 to 846291 (0%).",
        "ko": "8462 62 00: \uAE30\uBCF8\uAD00\uC138 7.5%. \uD55C-\uC778\uB3C4 CEPA 0% (\uAE30\uAD00 \uBC1C\uAE09 \uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C \uD544\uC694)\uB77C \uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138\uB3C4 0. IGST 18%(\uACFC\uC138\uAC00\uACA9+\uAD00\uC138, \uB4F1\uB85D \uC0AC\uC5C5\uC790\uB294 \uACF5\uC81C). CEPA \uC591\uD5C8\uD45C\uB294 HS2012 \uCF54\uB4DC\uB77C 846262\uAC00 '846229~846291' \uBC94\uC704(0%)\uC5D0 \uB4E4\uC5B4\uAC10"
      },
      "source": {
        "title": "CBIC Customs Tariff 8462 62 00 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
        "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
      }
    },
    "VN": {
      "mfn": 2,
      "pref": 0,
      "prefName": "Korea\u2013Vietnam FTA",
      "note": {
        "en": "Line 8462.62.91 = mechanical die-forging/stamping press, not numerically controlled. CNC stamping press \u2192 8462.62.11 (same 2%); mechanical presses that are not forging/stamping machines \u2192 8462.62.19/.99 (MFN 0%). 2026 rates for Korean origin: Korea\u2013Vietnam FTA 0% (ASEAN\u2013Korea FTA 0%, RCEP 0%). VAT 8% until 2026-12-31 (Decree 174/2025), 10% from 2027. No Vietnamese anti-dumping or safeguard measure on this product from Korea (trav.gov.vn case list, 2026-12-06).",
        "ko": "\uC77C\uBC18(\uBE44CNC) \uAE30\uACC4\uC2DD \uD504\uB808\uC2A4(\uB2E8\uC870\xB7\uD504\uB808\uC2A4 \uAC00\uACF5\uC6A9)\uB294 8462.62.91, CNC\uBA74 8462.62.11(\uC138\uC728 \uAC19\uC74C). \uB2E8\uC870\xB7\uD504\uB808\uC2A4\uC6A9\uC774 \uC544\uB2CC \uAE30\uACC4\uC2DD \uD504\uB808\uC2A4\uB294 8462.62.99(\uC77C\uBC18 0%). 2026\uB144 \uD55C\uAD6D\uC0B0: \uD55C-\uBCA0\uD2B8\uB0A8 FTA 0% (\uD55C-\uC544\uC138\uC548 0%, RCEP 0%). \uBD80\uAC00\uC138\uB294 2026-12-31\uAE4C\uC9C0 8%(\uC2DC\uD589\uB839 174/2025), 2027\uB144\uBD80\uD130 10%. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C"
      },
      "source": {
        "title": "Ngh\u1ECB \u0111\u1ECBnh 26/2023/N\u0110-CP Ph\u1EE5 l\u1EE5c II 8462.62.91 (amendments 144/2024, 73/2025, 108/2025, 199/2025 checked: line not amended) \xB7 VKFTA Ngh\u1ECB \u0111\u1ECBnh 125/2022/N\u0110-CP \xB7 AKFTA/RCEP-Korea 2026 via MOIT VNTR (2026-12-06)",
        "url": "https://vntr.moit.gov.vn/search?t=good&id=84626291&v=84626291&country%5B%5D=66"
      }
    },
    "ID": {
      "mfn": 15,
      "pref": 0,
      "prefName": "IK-CEPA",
      "note": {
        "en": "8462.62.99: MFN 15%. IK-CEPA 0%, AKFTA 0%, RCEP 2% (2026). VAT 12% on 11/12 of value = 11% effective. No anti-dumping or safeguard duty. Non-NC mechanical press, not a die-forging/stamping machine (NC presses: 8462.62.11/.19). Only used (non-new) units need a PI/LS under Permendag 16/2025; new units have no border restriction.",
        "ko": "8462.62.99: \uC77C\uBC18 15%. IK-CEPA 0%, \uD55C-\uC544\uC138\uC548 0%, RCEP 2% (2026\uB144). \uBD80\uAC00\uC138 12% \xD7 11/12 = \uC2E4\uD6A8 11%. \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C. \uBE44\uC218\uCE58\uC81C\uC5B4\xB7\uB2E4\uC774 \uB2E8\uC870/\uC2A4\uD0EC\uD551\uAE30 \uC544\uB2CC \uAE30\uACC4\uC2DD \uD504\uB808\uC2A4 (\uC218\uCE58\uC81C\uC5B4\uB294 8462.62.11/.19). \uC911\uACE0(\uC2E0\uD488 \uC544\uB2D8)\uB9CC \uC218\uC785 \uC2B9\uC778(PI)\xB7\uAC80\uC0AC(LS) \uB300\uC0C1\uC774\uACE0 \uC2E0\uD488\uC740 \uD1B5\uAD00 \uC81C\uD55C\uC774 \uC5C6\uC2B5\uB2C8\uB2E4."
      },
      "source": {
        "title": "INSW detail-komoditas 8462.62.99 (MFN PMK 50/2026; IK-CEPA PMK 227/2022; AKFTA PMK 45/2022 jo. 152/2023; RCEP-Korea PMK 223/2022 jo. 37/2023; checked 2026-12-06)",
        "url": "https://www.insw.go.id/intr"
      }
    },
    "SA": {
      "mfn": 5,
      "note": {
        "en": "846262000000: duty 5%. No FTA in force with Korea. VAT 15% on value + duty. ZATCA lists a SABER certificate of conformity for this line. No GCC or Saudi anti-dumping measure on this Korean product.",
        "ko": "846262000000: \uAD00\uC138 5%. \uD55C\uAD6D\uACFC \uBC1C\uD6A8\uB41C FTA \uC5C6\uC74C. \uBD80\uAC00\uC138 15% (\uACFC\uC138\uAC00\uACA9+\uAD00\uC138). SABER \uC801\uD569\uC131 \uC778\uC99D\uC11C \uD544\uC694. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC870\uCE58 \uC5C6\uC74C."
      },
      "source": {
        "title": "ZATCA Integrated Customs Tariff 846262000000 (checked 2026-12-06)",
        "url": "https://eservices.zatca.gov.sa/sites/sc/en/tariff/Pages/TariffPages/TariffSearch.aspx"
      },
      "pref": null,
      "prefName": null
    }
  },
  "8413.40": {
    "US": {
      "mfn": 0,
      "extra": [
        {
          "id": "s301fl",
          "allIn": 12.5,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Section 301 forced labor (Korea, all-in 12.5%)",
            "ko": "301\uC870 \uAC15\uC81C\uB178\uB3D9 \uAD00\uC138 (\uD55C\uAD6D\uC0B0 \uD569\uACC4 12.5%)"
          },
          "source": {
            "title": "FR 2026-15181: Section 301 forced labor, Korea all-in 12.5% from 2026-07-24 (HTSUS 9903.05.71, note 52)",
            "url": "https://www.federalregister.gov/documents/2026/07/28/2026-15181/notice-of-actions-in-section-301-investigations-of-acts-policies-and-practices-of-various-economies"
          }
        }
      ],
      "note": {
        "en": "8413.40.00 (MFN free). Not on any Section 232 list, so the forced-labor 301 duty makes Korean goods 12.5% all-in even with KORUS. No US AD/CVD order on this product from Korea (ITA review-opportunity notices Dec 2025\u2013Nov 2026 checked). Pending: USTR proposed a Section 301 excess-capacity duty on Korea on 2026-12-03 (comments to 2027-01-05). Not in force; 232 goods would be exempt.",
        "ko": "8413.40.00(\uC77C\uBC18 \uBB34\uC138). 232\uC870 \uBAA9\uB85D\uC5D0 \uC5C6\uC5B4 \uAC15\uC81C\uB178\uB3D9 301\uC870\uB85C KORUS\uB97C \uBC1B\uC544\uB3C4 \uD55C\uAD6D\uC0B0 \uD569\uACC4 12.5%\uC785\uB2C8\uB2E4. \uD55C\uAD6D\uC0B0 \uC774 \uD488\uBAA9\uC5D0 \uBBF8\uAD6D \uBC18\uB364\uD551\xB7\uC0C1\uACC4\uAD00\uC138 \uBA85\uB839 \uC5C6\uC74C (2025-12~2026-11 ITA \uACF5\uACE0 \uB300\uC870) \uB300\uAE30 \uC911: 2026-12-03 \uBBF8\uAD6D\uC774 \uD55C\uAD6D\uC0B0\uC5D0 \uACFC\uC789\uC0DD\uC0B0 301\uC870 \uAD00\uC138\uB97C \uC81C\uC548\uD588\uC2B5\uB2C8\uB2E4(\uC758\uACAC 2027-01-05\uAE4C\uC9C0). \uC544\uC9C1 \uC2DC\uD589 \uC804\uC774\uBA70 232 \uB300\uC0C1\uC740 \uC81C\uC678\uC548\uC785\uB2C8\uB2E4."
      },
      "source": {
        "title": "USITC HTS 8413.40.00 (HTSUS 2026 Rev.23)",
        "url": "https://hts.usitc.gov/search?query=8413.40.00"
      },
      "pref": null,
      "prefName": null
    },
    "DE": {
      "mfn": 1.7,
      "pref": 0,
      "prefName": "EU\u2013Korea FTA",
      "note": {
        "en": "Line 8413400000. FTA 0% instead of 1.7%.",
        "ko": "\uC138\uBC88 8413400000. 1.7% \uB300\uC2E0 FTA 0%"
      },
      "source": {
        "title": "EU TARIC / Access2Markets 8413400000 origin KR (2026-12-06)",
        "url": "https://ec.europa.eu/taxation_customs/dds2/taric/measures.jsp?Lang=en&SimDate=20261206&Area=KR&Taric=8413400000&LangDescr=en"
      }
    },
    "GB": {
      "mfn": 0,
      "pref": 0,
      "prefName": "UK\u2013Korea FTA",
      "note": {
        "en": "Line 8413400000. UK duty is 0% for all origins. No UK trade remedy on this line.",
        "ko": "\uC138\uBC88 8413400000. \uC601\uAD6D \uAD00\uC138\uB294 \uBAA8\uB4E0 \uB098\uB77C 0%. \uC774 \uC138\uBC88\uC5D0 \uC601\uAD6D \uBB34\uC5ED\uAD6C\uC81C \uC870\uCE58 \uC5C6\uC74C"
      },
      "source": {
        "title": "UK Trade Tariff 8413400000 (2026-12-06)",
        "url": "https://www.trade-tariff.service.gov.uk/commodities/8413400000"
      }
    },
    "TR": {
      "mfn": 1.7,
      "pref": 0,
      "prefName": "Korea\u2013T\xFCrkiye FTA",
      "alerts": [
        {
          "id": "tr-igv",
          "name": {
            "en": "Additional duty (\u0130GV): 0% with Korean origin proof, 14.9% without",
            "ko": "\uCD94\uAC00 \uAD00\uC138(\u0130GV): \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59 \uC2DC 0%, \uC5C6\uC73C\uBA74 14.9%"
          },
          "text": {
            "en": "Korean-origin goods pay no \u0130GV. Without Korean preferential origin proof (e.g. shipped via the EU on an A.TR) the non-preferential \u0130GV of 14.9% applies.",
            "ko": "\uD55C\uAD6D\uC0B0\uC740 \u0130GV\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59 \uC5C6\uC774 \uB4E4\uC5B4\uAC00\uBA74(EU\uB97C \uAC70\uCCD0 A.TR\uB85C \uB4E4\uC5B4\uAC00\uB294 \uACBD\uC6B0 \uB4F1) \uC77C\uBC18\uAD6D \u0130GV 14.9%\uAC00 \uBD99\uC2B5\uB2C8\uB2E4."
          },
          "source": {
            "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
            "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
          }
        }
      ],
      "note": {
        "en": "GT\u0130P 8413.40.00.00.00. One national line for concrete pumps.",
        "ko": "GT\u0130P 8413.40.00.00.00. \uCF58\uD06C\uB9AC\uD2B8 \uD38C\uD504\uB294 \uC138\uBC88 \uD558\uB098"
      },
      "source": {
        "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
        "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
      }
    },
    "CA": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Canada\u2013Korea FTA",
      "note": {
        "en": "8413.40.00: MFN free, CKFTA free. Not listed in the steel-derivative surtax order SOR/2025-267.",
        "ko": "8413.40.00: MFN \uBB34\uC138, \uD55C-\uCE90\uB098\uB2E4 FTA \uBB34\uC138. \uCCA0\uAC15 \uD30C\uC0DD\uD488 \uCD94\uAC00\uC138(SOR/2025-267) \uB300\uC0C1 \uC138\uBC88 \uC544\uB2D8."
      },
      "source": {
        "title": "CBSA Customs Tariff T2026-3 (read 2026-12-06), Ch.84",
        "url": "https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/2026/html/03/ch84-eng.html"
      }
    },
    "JP": {
      "mfn": 0,
      "pref": 0,
      "prefName": "RCEP",
      "note": {
        "en": "8413.40.000: free (Korea RCEP column also free).",
        "ko": "8413.40.000: \uBB34\uC138 (RCEP \uD55C\uAD6D\uB3C4 \uBB34\uC138)"
      },
      "source": {
        "title": "Japan Customs: Tariff Schedule as of 2026-12-03, Ch.84",
        "url": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_84.htm"
      }
    },
    "TH": {
      "mfn": 0,
      "pref": 0,
      "prefName": "ASEAN\u2013Korea FTA",
      "note": {
        "en": "8413.40.00: free.",
        "ko": "8413.40.00: \uBB34\uC138"
      },
      "source": {
        "title": "Thai Customs Integrated Tariff Database 8413.40.00 (2026-12-06; block 000 = MoF notice s.12, AK1 = ASEAN\u2013Korea)",
        "url": "http://itd.customs.go.th/igtf/viewerImportTariff.do"
      }
    },
    "MX": {
      "mfn": 0,
      "note": {
        "en": "8413.40.02: exempt. Mexico has no FTA with Korea, so the general LIGIE rate applies.",
        "ko": "8413.40.02: \uBA74\uC138. \uBA55\uC2DC\uCF54\uB294 \uD55C\uAD6D\uACFC FTA\uAC00 \uC5C6\uC5B4 \uC77C\uBC18 \uC138\uC728\uC774 \uBD99\uC2B5\uB2C8\uB2E4."
      },
      "source": {
        "title": "DOF 2022-06-07: LIGIE (Tarifa); all 17 later LIGIE decrees to DOF 2026-12-04 checked (none changes this fraction)",
        "url": "https://dof.gob.mx/2022/SEECO/SEECO_070622.pdf"
      },
      "pref": null,
      "prefName": null
    },
    "CN": {
      "mfn": 8,
      "pref": 0,
      "prefName": "China\u2013Korea FTA",
      "note": {
        "en": "China line 8413.4000. MFN 8%, China\u2013Korea FTA 0% (RCEP Korea 4%). Import VAT 13%.",
        "ko": "\uC911\uAD6D \uC138\uBC88 8413.4000. \uC77C\uBC18 8%, \uD55C-\uC911 FTA 0% (RCEP \uD55C\uAD6D 4%). \uC218\uC785 \uBD80\uAC00\uC138 13%"
      },
      "source": {
        "title": "\u4E2D\u56FD \u8D22\u653F\u90E8 \u8FDB\u51FA\u53E3\u7A0E\u5219(2026) \xB7 2026\u5E74\u5173\u7A0E\u8C03\u6574\u65B9\u6848 \u9644\u4EF61\xB76 (\u7A0E\u59D4\u4F1A\u516C\u544A2025\u5E74\u7B2C11\u53F7)",
        "url": "https://gss.mof.gov.cn/gzdt/zhengcefabu/202512/t20251231_3981044.htm"
      }
    },
    "TW": {
      "mfn": 3,
      "note": {
        "en": "CCC 8413.40.00.00-7, Column 1 3% (Korea has no FTA with Taiwan). No Taiwan anti-dumping duty on this Korean product. Trade promotion fee 0.04%, business tax 5%.",
        "ko": "CCC 8413.40.00.00-7, \uC81C1\uB780 3% (\uD55C\uAD6D-\uB300\uB9CC FTA \uC5C6\uC74C). \uB300\uB9CC\uC758 \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uCD94\uC9C4\uBB34\uC5ED\uC11C\uBE44\uC2A4\uBE44 0.04%, \uC601\uC5C5\uC138 5%"
      },
      "source": {
        "title": "\u8CA1\u653F\u90E8\u95DC\u52D9\u7F72 \u6D77\u95DC\u9032\u53E3\u7A05\u5247 112\u5E74\u7248\u5408\u8A02\u672C + \u4FEE\u6B63 112.11.29\xB7113.8.14\xB7114.6.4\xB7115.1.28 (checked 2026-12-06)",
        "url": "https://law-out.mof.gov.tw/LawContent.aspx?id=FL006328"
      },
      "pref": null,
      "prefName": null
    },
    "IN": {
      "mfn": 7.5,
      "pref": 0,
      "prefName": "India\u2013Korea CEPA",
      "extra": [
        {
          "id": "sws",
          "ofDuty": 10,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Social Welfare Surcharge (10% of the duty paid)",
            "ko": "\uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138 (\uB0B8 \uAE30\uBCF8\uAD00\uC138\uC758 10%)"
          },
          "source": {
            "title": "CBIC Customs Tariff 8413 40 00 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
            "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
          }
        }
      ],
      "note": {
        "en": "8413 40 00: basic duty 7.5%. India\u2013Korea CEPA 0% with an institution-issued certificate of origin, so the Social Welfare Surcharge is also 0. IGST 18% on value + duties (input credit for registered buyers).",
        "ko": "8413 40 00: \uAE30\uBCF8\uAD00\uC138 7.5%. \uD55C-\uC778\uB3C4 CEPA 0% (\uAE30\uAD00 \uBC1C\uAE09 \uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C \uD544\uC694)\uB77C \uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138\uB3C4 0. IGST 18%(\uACFC\uC138\uAC00\uACA9+\uAD00\uC138, \uB4F1\uB85D \uC0AC\uC5C5\uC790\uB294 \uACF5\uC81C)."
      },
      "source": {
        "title": "CBIC Customs Tariff 8413 40 00 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
        "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
      }
    },
    "VN": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Korea\u2013Vietnam FTA",
      "note": {
        "en": "Line 8413.40.00 (concrete pumps; a complete truck-mounted pump vehicle is classified as a special-purpose vehicle under 8705.90 instead). 2026 rates for Korean origin: Korea\u2013Vietnam FTA 0% (ASEAN\u2013Korea FTA 0%, RCEP 0%). VAT 8% until 2026-12-31 (Decree 174/2025), 10% from 2027. No Vietnamese anti-dumping or safeguard measure on this product from Korea (trav.gov.vn case list, 2026-12-06).",
        "ko": "\uD38C\uD504 \uBCF8\uCCB4\uB294 8413.40.00. \uD2B8\uB7ED\uC9F8 \uC644\uC131\uCC28\uB85C \uB4E4\uC5B4\uC624\uBA74 8705.90. 2026\uB144 \uD55C\uAD6D\uC0B0: \uD55C-\uBCA0\uD2B8\uB0A8 FTA 0% (\uD55C-\uC544\uC138\uC548 0%, RCEP 0%). \uBD80\uAC00\uC138\uB294 2026-12-31\uAE4C\uC9C0 8%(\uC2DC\uD589\uB839 174/2025), 2027\uB144\uBD80\uD130 10%. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C"
      },
      "source": {
        "title": "Ngh\u1ECB \u0111\u1ECBnh 26/2023/N\u0110-CP Ph\u1EE5 l\u1EE5c II 8413.40.00 (amendments 144/2024, 73/2025, 108/2025, 199/2025 checked: line not amended) \xB7 VKFTA Ngh\u1ECB \u0111\u1ECBnh 125/2022/N\u0110-CP \xB7 AKFTA/RCEP-Korea 2026 via MOIT VNTR (2026-12-06)",
        "url": "https://vntr.moit.gov.vn/search?t=good&id=84134000&v=84134000&country%5B%5D=66"
      }
    },
    "ID": {
      "mfn": 5,
      "pref": 0,
      "prefName": "IK-CEPA",
      "note": {
        "en": "8413.40.00: MFN 5%. IK-CEPA 0%, AKFTA 0%, RCEP 0% (2026). VAT 12% on 11/12 of value = 11% effective. No anti-dumping or safeguard duty. No border import restriction listed.",
        "ko": "8413.40.00: \uC77C\uBC18 5%. IK-CEPA 0%, \uD55C-\uC544\uC138\uC548 0%, RCEP 0% (2026\uB144). \uBD80\uAC00\uC138 12% \xD7 11/12 = \uC2E4\uD6A8 11%. \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C. \uD1B5\uAD00 \uADDC\uC81C \uC5C6\uC74C."
      },
      "source": {
        "title": "INSW detail-komoditas 8413.40.00 (MFN PMK 50/2026; IK-CEPA PMK 227/2022; AKFTA PMK 45/2022 jo. 152/2023; RCEP-Korea PMK 223/2022 jo. 37/2023; checked 2026-12-06)",
        "url": "https://www.insw.go.id/intr"
      }
    },
    "SA": {
      "mfn": 15,
      "note": {
        "en": "841340000000: duty 15%. No FTA in force with Korea. VAT 15% on value + duty. ZATCA lists a SABER certificate of conformity for this line. No GCC or Saudi anti-dumping measure on this Korean product.",
        "ko": "841340000000: \uAD00\uC138 15%. \uD55C\uAD6D\uACFC \uBC1C\uD6A8\uB41C FTA \uC5C6\uC74C. \uBD80\uAC00\uC138 15% (\uACFC\uC138\uAC00\uACA9+\uAD00\uC138). SABER \uC801\uD569\uC131 \uC778\uC99D\uC11C \uD544\uC694. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC870\uCE58 \uC5C6\uC74C."
      },
      "source": {
        "title": "ZATCA Integrated Customs Tariff 841340000000 (checked 2026-12-06)",
        "url": "https://eservices.zatca.gov.sa/sites/sc/en/tariff/Pages/TariffPages/TariffSearch.aspx"
      },
      "pref": null,
      "prefName": null
    }
  },
  "8426.91": {
    "US": {
      "mfn": 0,
      "extra": [
        {
          "id": "s232mhdv",
          "rate": 25,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Section 232 medium/heavy-duty vehicle parts (9903.74.08): +25% if a part of a medium/heavy truck",
            "ko": "232\uC870 \uC911\xB7\uB300\uD615 \uD2B8\uB7ED \uBD80\uD488 (9903.74.08): \uC911\xB7\uB300\uD615 \uD2B8\uB7ED \uBD80\uD488\uC774\uBA74 25% \uCD94\uAC00"
          },
          "source": {
            "title": "HTSUS ch.99 U.S. note 38(i),(j) + 9903.74.08/.09 (Section 232 medium/heavy-duty vehicle parts)",
            "url": "https://hts.usitc.gov/reststop/file?release=currentRelease&filename=Chapter%2099"
          }
        },
        {
          "id": "s232auto",
          "allIn": 15,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Section 232 auto parts, Korea (9903.94.63): all-in 15% for parts of cars/light trucks",
            "ko": "232\uC870 \uC790\uB3D9\uCC28 \uBD80\uD488 \uD55C\uAD6D (9903.94.63): \uC2B9\uC6A9\uCC28\xB7\uACBD\uD2B8\uB7ED \uBD80\uD488\uC774\uBA74 \uD569\uACC4 15%"
          },
          "source": {
            "title": "HTSUS ch.99 U.S. note 33(g),(r),(t) + 9903.94.62-.65 (Section 232 auto parts, Korea)",
            "url": "https://hts.usitc.gov/reststop/file?release=currentRelease&filename=Chapter%2099"
          },
          "applies": false
        }
      ],
      "note": {
        "en": "8426.91.00 is on both the truck-parts and auto-parts 232 lists: a loader crane for a medium/heavy truck pays +25% (9903.74.08), one for a light truck pays 15% all-in (9903.94.63); 301 does not apply. No Korean AD/CVD order. Pending: USTR proposed a Section 301 excess-capacity duty on Korea on 2026-12-03 (comments to 2027-01-05). Not in force; 232 goods would be exempt.",
        "ko": "8426.91.00\uC740 \uD2B8\uB7ED \uBD80\uD488\xB7\uC790\uB3D9\uCC28 \uBD80\uD488 232\uC870 \uBAA9\uB85D \uB458 \uB2E4\uC5D0 \uC788\uC5B4, \uC911\xB7\uB300\uD615 \uD2B8\uB7ED\uC6A9 \uD06C\uB808\uC778\uC740 25% \uCD94\uAC00, \uACBD\uD2B8\uB7ED\uC6A9\uC740 \uD569\uACC4 15%\uC785\uB2C8\uB2E4(301\uC870 \uC5C6\uC74C). \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uB300\uAE30 \uC911: 2026-12-03 \uBBF8\uAD6D\uC774 \uD55C\uAD6D\uC0B0\uC5D0 \uACFC\uC789\uC0DD\uC0B0 301\uC870 \uAD00\uC138\uB97C \uC81C\uC548\uD588\uC2B5\uB2C8\uB2E4(\uC758\uACAC 2027-01-05\uAE4C\uC9C0). \uC544\uC9C1 \uC2DC\uD589 \uC804\uC774\uBA70 232 \uB300\uC0C1\uC740 \uC81C\uC678\uC548\uC785\uB2C8\uB2E4."
      },
      "source": {
        "title": "USITC HTS 8426.91.00 (HTSUS 2026 Rev.23)",
        "url": "https://hts.usitc.gov/search?query=8426.91.00"
      },
      "pref": null,
      "prefName": null
    },
    "DE": {
      "mfn": 0,
      "pref": 0,
      "prefName": "EU\u2013Korea FTA",
      "note": {
        "en": "Loader cranes 8426 91 10: EU duty 0% for all origins.",
        "ko": "\uB85C\uB354 \uD06C\uB808\uC778 8426 91 10: EU \uAD00\uC138\uB294 \uBAA8\uB4E0 \uB098\uB77C 0%"
      },
      "source": {
        "title": "EU TARIC / Access2Markets 8426911000 origin KR (2026-12-06)",
        "url": "https://ec.europa.eu/taxation_customs/dds2/taric/measures.jsp?Lang=en&SimDate=20261206&Area=KR&Taric=8426911000&LangDescr=en"
      }
    },
    "GB": {
      "mfn": 0,
      "pref": 0,
      "prefName": "UK\u2013Korea FTA",
      "note": {
        "en": "Line 8426911000. UK duty is 0% for all origins. No UK trade remedy on this line.",
        "ko": "\uC138\uBC88 8426911000. \uC601\uAD6D \uAD00\uC138\uB294 \uBAA8\uB4E0 \uB098\uB77C 0%. \uC774 \uC138\uBC88\uC5D0 \uC601\uAD6D \uBB34\uC5ED\uAD6C\uC81C \uC870\uCE58 \uC5C6\uC74C"
      },
      "source": {
        "title": "UK Trade Tariff 8426911000 (2026-12-06)",
        "url": "https://www.trade-tariff.service.gov.uk/commodities/8426911000"
      }
    },
    "TR": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Korea\u2013T\xFCrkiye FTA",
      "alerts": [
        {
          "id": "tr-igv",
          "name": {
            "en": "Additional duty (\u0130GV): 0% with Korean origin proof, 6% without",
            "ko": "\uCD94\uAC00 \uAD00\uC138(\u0130GV): \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59 \uC2DC 0%, \uC5C6\uC73C\uBA74 6%"
          },
          "text": {
            "en": "Korean-origin goods pay no \u0130GV. Without Korean preferential origin proof (e.g. shipped via the EU on an A.TR) the non-preferential \u0130GV of 6% applies.",
            "ko": "\uD55C\uAD6D\uC0B0\uC740 \u0130GV\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59 \uC5C6\uC774 \uB4E4\uC5B4\uAC00\uBA74(EU\uB97C \uAC70\uCCD0 A.TR\uB85C \uB4E4\uC5B4\uAC00\uB294 \uACBD\uC6B0 \uB4F1) \uC77C\uBC18\uAD6D \u0130GV 6%\uAC00 \uBD99\uC2B5\uB2C8\uB2E4."
          },
          "source": {
            "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
            "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
          }
        }
      ],
      "note": {
        "en": "GT\u0130P 8426.91.10.00.00. Hydraulic loader cranes for vehicles: .10.00; customs duty is 0% for all origins.",
        "ko": "GT\u0130P 8426.91.10.00.00. \uCC28\uB7C9\uC6A9 \uC720\uC555 \uB85C\uB354 \uD06C\uB808\uC778\uC740 .10.00, \uAD00\uC138\uB294 \uBAA8\uB4E0 \uB098\uB77C 0%"
      },
      "source": {
        "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
        "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
      }
    },
    "CA": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Canada\u2013Korea FTA",
      "note": {
        "en": "8426.91.00: MFN free, CKFTA free. Not listed in the steel-derivative surtax order SOR/2025-267.",
        "ko": "8426.91.00: MFN \uBB34\uC138, \uD55C-\uCE90\uB098\uB2E4 FTA \uBB34\uC138. \uCCA0\uAC15 \uD30C\uC0DD\uD488 \uCD94\uAC00\uC138(SOR/2025-267) \uB300\uC0C1 \uC138\uBC88 \uC544\uB2D8."
      },
      "source": {
        "title": "CBSA Customs Tariff T2026-3 (read 2026-12-06), Ch.84",
        "url": "https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/2026/html/03/ch84-eng.html"
      }
    },
    "JP": {
      "mfn": 0,
      "pref": 0,
      "prefName": "RCEP",
      "note": {
        "en": "8426.91.000: free (Korea RCEP column also free).",
        "ko": "8426.91.000: \uBB34\uC138 (RCEP \uD55C\uAD6D\uB3C4 \uBB34\uC138)"
      },
      "source": {
        "title": "Japan Customs: Tariff Schedule as of 2026-12-03, Ch.84",
        "url": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_84.htm"
      }
    },
    "TH": {
      "mfn": 5,
      "pref": 0,
      "prefName": "ASEAN\u2013Korea FTA",
      "note": {
        "en": "8426.91.00: 5%.",
        "ko": "8426.91.00: 5%"
      },
      "source": {
        "title": "Thai Customs Integrated Tariff Database 8426.91.00 (2026-12-06; block 000 = MoF notice s.12, AK1 = ASEAN\u2013Korea)",
        "url": "http://itd.customs.go.th/igtf/viewerImportTariff.do"
      }
    },
    "MX": {
      "mfn": 0,
      "note": {
        "en": "8426.91.99 (not insulated basket cranes \u22641 t): exempt. Mexico has no FTA with Korea, so the general LIGIE rate applies.",
        "ko": "8426.91.99: \uBA74\uC138 (\uC808\uC5F0 \uBC84\uD0B7 \uD06C\uB808\uC778 .03 \uC544\uB2D8). \uBA55\uC2DC\uCF54\uB294 \uD55C\uAD6D\uACFC FTA\uAC00 \uC5C6\uC5B4 \uC77C\uBC18 \uC138\uC728\uC774 \uBD99\uC2B5\uB2C8\uB2E4."
      },
      "source": {
        "title": "DOF 2022-06-07: LIGIE (Tarifa); all 17 later LIGIE decrees to DOF 2026-12-04 checked (none changes this fraction)",
        "url": "https://dof.gob.mx/2022/SEECO/SEECO_070622.pdf"
      },
      "pref": null,
      "prefName": null
    },
    "CN": {
      "mfn": 8,
      "pref": 4,
      "prefName": "China\u2013Korea FTA",
      "note": {
        "en": "China line 8426.9100. MFN 8%, China\u2013Korea FTA 4% (RCEP Korea 10%). Import VAT 13%.",
        "ko": "\uC911\uAD6D \uC138\uBC88 8426.9100. \uC77C\uBC18 8%, \uD55C-\uC911 FTA 4% (RCEP \uD55C\uAD6D 10%). \uC218\uC785 \uBD80\uAC00\uC138 13%"
      },
      "source": {
        "title": "\u4E2D\u56FD \u8D22\u653F\u90E8 \u8FDB\u51FA\u53E3\u7A0E\u5219(2026) \xB7 2026\u5E74\u5173\u7A0E\u8C03\u6574\u65B9\u6848 \u9644\u4EF61\xB76 (\u7A0E\u59D4\u4F1A\u516C\u544A2025\u5E74\u7B2C11\u53F7)",
        "url": "https://gss.mof.gov.cn/gzdt/zhengcefabu/202512/t20251231_3981044.htm"
      }
    },
    "TW": {
      "mfn": 0,
      "note": {
        "en": "CCC 8426.91.00.00-0, Column 1 free (0%) (Korea has no FTA with Taiwan). No Taiwan anti-dumping duty on this Korean product. Trade promotion fee 0.04%, business tax 5%.",
        "ko": "CCC 8426.91.00.00-0, \uC81C1\uB780 \uBA74\uC138(0%) (\uD55C\uAD6D-\uB300\uB9CC FTA \uC5C6\uC74C). \uB300\uB9CC\uC758 \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uCD94\uC9C4\uBB34\uC5ED\uC11C\uBE44\uC2A4\uBE44 0.04%, \uC601\uC5C5\uC138 5%"
      },
      "source": {
        "title": "\u8CA1\u653F\u90E8\u95DC\u52D9\u7F72 \u6D77\u95DC\u9032\u53E3\u7A05\u5247 112\u5E74\u7248\u5408\u8A02\u672C + \u4FEE\u6B63 112.11.29\xB7113.8.14\xB7114.6.4\xB7115.1.28 (checked 2026-12-06)",
        "url": "https://law-out.mof.gov.tw/LawContent.aspx?id=FL006328"
      },
      "pref": null,
      "prefName": null
    },
    "IN": {
      "mfn": 7.5,
      "pref": 0,
      "prefName": "India\u2013Korea CEPA",
      "extra": [
        {
          "id": "sws",
          "ofDuty": 10,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Social Welfare Surcharge (10% of the duty paid)",
            "ko": "\uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138 (\uB0B8 \uAE30\uBCF8\uAD00\uC138\uC758 10%)"
          },
          "source": {
            "title": "CBIC Customs Tariff 8426 91 00 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
            "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
          }
        }
      ],
      "note": {
        "en": "8426 91 00: basic duty 7.5%. India\u2013Korea CEPA 0% with an institution-issued certificate of origin, so the Social Welfare Surcharge is also 0. IGST 18% on value + duties (input credit for registered buyers).",
        "ko": "8426 91 00: \uAE30\uBCF8\uAD00\uC138 7.5%. \uD55C-\uC778\uB3C4 CEPA 0% (\uAE30\uAD00 \uBC1C\uAE09 \uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C \uD544\uC694)\uB77C \uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138\uB3C4 0. IGST 18%(\uACFC\uC138\uAC00\uACA9+\uAD00\uC138, \uB4F1\uB85D \uC0AC\uC5C5\uC790\uB294 \uACF5\uC81C)."
      },
      "source": {
        "title": "CBIC Customs Tariff 8426 91 00 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
        "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
      }
    },
    "VN": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Korea\u2013Vietnam FTA",
      "note": {
        "en": "Line 8426.91.00 (cranes designed for mounting on road vehicles). 2026 rates for Korean origin: Korea\u2013Vietnam FTA 0% (ASEAN\u2013Korea FTA 0%, RCEP 0%). VAT 8% until 2026-12-31 (Decree 174/2025), 10% from 2027. No Vietnamese anti-dumping or safeguard measure on this product from Korea (trav.gov.vn case list, 2026-12-06).",
        "ko": "\uCC28\uB7C9 \uD0D1\uC7AC\uC6A9 \uD06C\uB808\uC778\uC740 8426.91.00. 2026\uB144 \uD55C\uAD6D\uC0B0: \uD55C-\uBCA0\uD2B8\uB0A8 FTA 0% (\uD55C-\uC544\uC138\uC548 0%, RCEP 0%). \uBD80\uAC00\uC138\uB294 2026-12-31\uAE4C\uC9C0 8%(\uC2DC\uD589\uB839 174/2025), 2027\uB144\uBD80\uD130 10%. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C"
      },
      "source": {
        "title": "Ngh\u1ECB \u0111\u1ECBnh 26/2023/N\u0110-CP Ph\u1EE5 l\u1EE5c II 8426.91.00 (amendments 144/2024, 73/2025, 108/2025, 199/2025 checked: line not amended) \xB7 VKFTA Ngh\u1ECB \u0111\u1ECBnh 125/2022/N\u0110-CP \xB7 AKFTA/RCEP-Korea 2026 via MOIT VNTR (2026-12-06)",
        "url": "https://vntr.moit.gov.vn/search?t=good&id=84269100&v=84269100&country%5B%5D=66"
      }
    },
    "ID": {
      "mfn": 5,
      "pref": 0,
      "prefName": "IK-CEPA",
      "note": {
        "en": "8426.91.00: MFN 5%. IK-CEPA 0%, AKFTA 0%, RCEP 2% (2026). VAT 12% on 11/12 of value = 11% effective. No anti-dumping or safeguard duty. Only used (non-new) units need a PI/LS under Permendag 16/2025; new units have no border restriction.",
        "ko": "8426.91.00: \uC77C\uBC18 5%. IK-CEPA 0%, \uD55C-\uC544\uC138\uC548 0%, RCEP 2% (2026\uB144). \uBD80\uAC00\uC138 12% \xD7 11/12 = \uC2E4\uD6A8 11%. \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C. \uC911\uACE0(\uC2E0\uD488 \uC544\uB2D8)\uB9CC \uC218\uC785 \uC2B9\uC778(PI)\xB7\uAC80\uC0AC(LS) \uB300\uC0C1\uC774\uACE0 \uC2E0\uD488\uC740 \uD1B5\uAD00 \uC81C\uD55C\uC774 \uC5C6\uC2B5\uB2C8\uB2E4."
      },
      "source": {
        "title": "INSW detail-komoditas 8426.91.00 (MFN PMK 50/2026; IK-CEPA PMK 227/2022; AKFTA PMK 45/2022 jo. 152/2023; RCEP-Korea PMK 223/2022 jo. 37/2023; checked 2026-12-06)",
        "url": "https://www.insw.go.id/intr"
      }
    },
    "SA": {
      "mfn": 8,
      "note": {
        "en": "842691000000: duty 8%. No FTA in force with Korea. VAT 15% on value + duty. ZATCA lists a SABER certificate of conformity for this line. No GCC or Saudi anti-dumping measure on this Korean product.",
        "ko": "842691000000: \uAD00\uC138 8%. \uD55C\uAD6D\uACFC \uBC1C\uD6A8\uB41C FTA \uC5C6\uC74C. \uBD80\uAC00\uC138 15% (\uACFC\uC138\uAC00\uACA9+\uAD00\uC138). SABER \uC801\uD569\uC131 \uC778\uC99D\uC11C \uD544\uC694. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC870\uCE58 \uC5C6\uC74C."
      },
      "source": {
        "title": "ZATCA Integrated Customs Tariff 842691000000 (checked 2026-12-06)",
        "url": "https://eservices.zatca.gov.sa/sites/sc/en/tariff/Pages/TariffPages/TariffSearch.aspx"
      },
      "pref": null,
      "prefName": null
    }
  },
  "8430.69": {
    "US": {
      "mfn": 0,
      "extra": [
        {
          "id": "s301fl",
          "allIn": 12.5,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Section 301 forced labor (Korea, all-in 12.5%)",
            "ko": "301\uC870 \uAC15\uC81C\uB178\uB3D9 \uAD00\uC138 (\uD55C\uAD6D\uC0B0 \uD569\uACC4 12.5%)"
          },
          "source": {
            "title": "FR 2026-15181: Section 301 forced labor, Korea all-in 12.5% from 2026-07-24 (HTSUS 9903.05.71, note 52)",
            "url": "https://www.federalregister.gov/documents/2026/07/28/2026-15181/notice-of-actions-in-section-301-investigations-of-acts-policies-and-practices-of-various-economies"
          }
        }
      ],
      "note": {
        "en": "8430.69.01 (MFN free). Not on any Section 232 list, so the forced-labor 301 duty makes Korean goods 12.5% all-in even with KORUS. No US AD/CVD order on this product from Korea (ITA review-opportunity notices Dec 2025\u2013Nov 2026 checked). Pending: USTR proposed a Section 301 excess-capacity duty on Korea on 2026-12-03 (comments to 2027-01-05). Not in force; 232 goods would be exempt.",
        "ko": "8430.69.01(\uC77C\uBC18 \uBB34\uC138). 232\uC870 \uBAA9\uB85D\uC5D0 \uC5C6\uC5B4 \uAC15\uC81C\uB178\uB3D9 301\uC870\uB85C KORUS\uB97C \uBC1B\uC544\uB3C4 \uD55C\uAD6D\uC0B0 \uD569\uACC4 12.5%\uC785\uB2C8\uB2E4. \uD55C\uAD6D\uC0B0 \uC774 \uD488\uBAA9\uC5D0 \uBBF8\uAD6D \uBC18\uB364\uD551\xB7\uC0C1\uACC4\uAD00\uC138 \uBA85\uB839 \uC5C6\uC74C (2025-12~2026-11 ITA \uACF5\uACE0 \uB300\uC870) \uB300\uAE30 \uC911: 2026-12-03 \uBBF8\uAD6D\uC774 \uD55C\uAD6D\uC0B0\uC5D0 \uACFC\uC789\uC0DD\uC0B0 301\uC870 \uAD00\uC138\uB97C \uC81C\uC548\uD588\uC2B5\uB2C8\uB2E4(\uC758\uACAC 2027-01-05\uAE4C\uC9C0). \uC544\uC9C1 \uC2DC\uD589 \uC804\uC774\uBA70 232 \uB300\uC0C1\uC740 \uC81C\uC678\uC548\uC785\uB2C8\uB2E4."
      },
      "source": {
        "title": "USITC HTS 8430.69.01 (HTSUS 2026 Rev.23)",
        "url": "https://hts.usitc.gov/search?query=8430.69.01"
      },
      "pref": null,
      "prefName": null
    },
    "DE": {
      "mfn": 0,
      "pref": 0,
      "prefName": "EU\u2013Korea FTA",
      "note": {
        "en": "Line 8430690000. EU duty 0% for all origins.",
        "ko": "\uC138\uBC88 8430690000. EU \uAD00\uC138\uB294 \uBAA8\uB4E0 \uB098\uB77C 0%"
      },
      "source": {
        "title": "EU TARIC / Access2Markets 8430690000 origin KR (2026-12-06)",
        "url": "https://ec.europa.eu/taxation_customs/dds2/taric/measures.jsp?Lang=en&SimDate=20261206&Area=KR&Taric=8430690000&LangDescr=en"
      }
    },
    "GB": {
      "mfn": 0,
      "pref": 0,
      "prefName": "UK\u2013Korea FTA",
      "note": {
        "en": "Line 8430690000. UK duty is 0% for all origins. No UK trade remedy on this line.",
        "ko": "\uC138\uBC88 8430690000. \uC601\uAD6D \uAD00\uC138\uB294 \uBAA8\uB4E0 \uB098\uB77C 0%. \uC774 \uC138\uBC88\uC5D0 \uC601\uAD6D \uBB34\uC5ED\uAD6C\uC81C \uC870\uCE58 \uC5C6\uC74C"
      },
      "source": {
        "title": "UK Trade Tariff 8430690000 (2026-12-06)",
        "url": "https://www.trade-tariff.service.gov.uk/commodities/8430690000"
      }
    },
    "TR": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Korea\u2013T\xFCrkiye FTA",
      "alerts": [
        {
          "id": "tr-igv",
          "name": {
            "en": "Additional duty (\u0130GV): 0% with Korean origin proof, 4% without",
            "ko": "\uCD94\uAC00 \uAD00\uC138(\u0130GV): \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59 \uC2DC 0%, \uC5C6\uC73C\uBA74 4%"
          },
          "text": {
            "en": "Korean-origin goods pay no \u0130GV. Without Korean preferential origin proof (e.g. shipped via the EU on an A.TR) the non-preferential \u0130GV of 4% applies.",
            "ko": "\uD55C\uAD6D\uC0B0\uC740 \u0130GV\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59 \uC5C6\uC774 \uB4E4\uC5B4\uAC00\uBA74(EU\uB97C \uAC70\uCCD0 A.TR\uB85C \uB4E4\uC5B4\uAC00\uB294 \uACBD\uC6B0 \uB4F1) \uC77C\uBC18\uAD6D \u0130GV 4%\uAC00 \uBD99\uC2B5\uB2C8\uB2E4."
          },
          "source": {
            "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
            "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
          }
        }
      ],
      "note": {
        "en": "GT\u0130P 8430.69.00.00.00. Customs duty 0% for all origins; only \u0130GV differs.",
        "ko": "GT\u0130P 8430.69.00.00.00. \uAD00\uC138\uB294 \uBAA8\uB4E0 \uB098\uB77C 0%, \u0130GV\uB9CC \uCC28\uC774"
      },
      "source": {
        "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
        "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
      }
    },
    "CA": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Canada\u2013Korea FTA",
      "note": {
        "en": "8430.69.00: MFN free, CKFTA free. Not listed in the steel-derivative surtax order SOR/2025-267.",
        "ko": "8430.69.00: MFN \uBB34\uC138, \uD55C-\uCE90\uB098\uB2E4 FTA \uBB34\uC138. \uCCA0\uAC15 \uD30C\uC0DD\uD488 \uCD94\uAC00\uC138(SOR/2025-267) \uB300\uC0C1 \uC138\uBC88 \uC544\uB2D8."
      },
      "source": {
        "title": "CBSA Customs Tariff T2026-3 (read 2026-12-06), Ch.84",
        "url": "https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/2026/html/03/ch84-eng.html"
      }
    },
    "JP": {
      "mfn": 0,
      "pref": 0,
      "prefName": "RCEP",
      "note": {
        "en": "8430.69.000: free (Korea RCEP column also free).",
        "ko": "8430.69.000: \uBB34\uC138 (RCEP \uD55C\uAD6D\uB3C4 \uBB34\uC138)"
      },
      "source": {
        "title": "Japan Customs: Tariff Schedule as of 2026-12-03, Ch.84",
        "url": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_84.htm"
      }
    },
    "TH": {
      "mfn": 5,
      "pref": 0,
      "prefName": "ASEAN\u2013Korea FTA",
      "note": {
        "en": "8430.69.00: 5%.",
        "ko": "8430.69.00: 5%"
      },
      "source": {
        "title": "Thai Customs Integrated Tariff Database 8430.69.00 (2026-12-06; block 000 = MoF notice s.12, AK1 = ASEAN\u2013Korea)",
        "url": "http://itd.customs.go.th/igtf/viewerImportTariff.do"
      }
    },
    "MX": {
      "mfn": 10,
      "note": {
        "en": "8430.69.99 (other): 10%. Mexico has no FTA with Korea, so the general LIGIE rate applies.",
        "ko": "8430.69.99: 10%. \uBA55\uC2DC\uCF54\uB294 \uD55C\uAD6D\uACFC FTA\uAC00 \uC5C6\uC5B4 \uC77C\uBC18 \uC138\uC728\uC774 \uBD99\uC2B5\uB2C8\uB2E4."
      },
      "source": {
        "title": "DOF 2022-06-07: LIGIE (Tarifa); all 17 later LIGIE decrees to DOF 2026-12-04 checked (none changes this fraction)",
        "url": "https://dof.gob.mx/2022/SEECO/SEECO_070622.pdf"
      },
      "pref": null,
      "prefName": null
    },
    "CN": {
      "mfn": 6,
      "pref": 0,
      "prefName": "China\u2013Korea FTA",
      "note": {
        "en": "China line 8430.6990. MFN 6%, China\u2013Korea FTA 0% (RCEP Korea 0%). Import VAT 13%.",
        "ko": "\uC911\uAD6D \uC138\uBC88 8430.6990. \uC77C\uBC18 6%, \uD55C-\uC911 FTA 0% (RCEP \uD55C\uAD6D 0%). \uC218\uC785 \uBD80\uAC00\uC138 13%"
      },
      "source": {
        "title": "\u4E2D\u56FD \u8D22\u653F\u90E8 \u8FDB\u51FA\u53E3\u7A0E\u5219(2026) \xB7 2026\u5E74\u5173\u7A0E\u8C03\u6574\u65B9\u6848 \u9644\u4EF61\xB76 (\u7A0E\u59D4\u4F1A\u516C\u544A2025\u5E74\u7B2C11\u53F7)",
        "url": "https://gss.mof.gov.cn/gzdt/zhengcefabu/202512/t20251231_3981044.htm"
      }
    },
    "TW": {
      "mfn": 0,
      "note": {
        "en": "CCC 8430.69.00.00-2, Column 1 free (0%) (Korea has no FTA with Taiwan). No Taiwan anti-dumping duty on this Korean product. Trade promotion fee 0.04%, business tax 5%.",
        "ko": "CCC 8430.69.00.00-2, \uC81C1\uB780 \uBA74\uC138(0%) (\uD55C\uAD6D-\uB300\uB9CC FTA \uC5C6\uC74C). \uB300\uB9CC\uC758 \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uCD94\uC9C4\uBB34\uC5ED\uC11C\uBE44\uC2A4\uBE44 0.04%, \uC601\uC5C5\uC138 5%"
      },
      "source": {
        "title": "\u8CA1\u653F\u90E8\u95DC\u52D9\u7F72 \u6D77\u95DC\u9032\u53E3\u7A05\u5247 112\u5E74\u7248\u5408\u8A02\u672C + \u4FEE\u6B63 112.11.29\xB7113.8.14\xB7114.6.4\xB7115.1.28 (checked 2026-12-06)",
        "url": "https://law-out.mof.gov.tw/LawContent.aspx?id=FL006328"
      },
      "pref": null,
      "prefName": null
    },
    "IN": {
      "mfn": 7.5,
      "pref": 0,
      "prefName": "India\u2013Korea CEPA",
      "extra": [
        {
          "id": "sws",
          "ofDuty": 10,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Social Welfare Surcharge (10% of the duty paid)",
            "ko": "\uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138 (\uB0B8 \uAE30\uBCF8\uAD00\uC138\uC758 10%)"
          },
          "source": {
            "title": "CBIC Customs Tariff 8430 69 00 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
            "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
          }
        },
        {
          "id": "in-add",
          "rate": 52.77,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "India anti-dumping duty on Korean hydraulic breakers (other Korean makers 52.77%)",
            "ko": "\uC778\uB3C4 \uBC18\uB364\uD551 \uAD00\uC138 (\uD55C\uAD6D\uC0B0 \uC720\uC555 \uBE0C\uB808\uC774\uCEE4, \uADF8 \uBC16\uC758 \uD55C\uAD6D \uC5C5\uCCB4 52.77%)"
          },
          "source": {
            "title": "Notification No. 11/2024-Customs (ADD), G.S.R. 349(E), 27 Jun 2024 (Gazette of India)",
            "url": "https://egazette.gov.in/WriteReadData/2024/254980.pdf"
          }
        }
      ],
      "note": {
        "en": "8430 69 00: basic duty 7.5%. India\u2013Korea CEPA 0% with an institution-issued certificate of origin, so the Social Welfare Surcharge is also 0. IGST 18% on value + duties (input credit for registered buyers).",
        "ko": "8430 69 00: \uAE30\uBCF8\uAD00\uC138 7.5%. \uD55C-\uC778\uB3C4 CEPA 0% (\uAE30\uAD00 \uBC1C\uAE09 \uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C \uD544\uC694)\uB77C \uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138\uB3C4 0. IGST 18%(\uACFC\uC138\uAC00\uACA9+\uAD00\uC138, \uB4F1\uB85D \uC0AC\uC5C5\uC790\uB294 \uACF5\uC81C)."
      },
      "source": {
        "title": "CBIC Customs Tariff 8430 69 00 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
        "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
      },
      "alerts": [
        {
          "id": "in-add-note",
          "name": {
            "en": "Maker-specific anti-dumping rates",
            "ko": "\uC5C5\uCCB4\uBCC4 \uBC18\uB364\uD551 \uC138\uC728"
          },
          "text": {
            "en": "Anti-dumping duty on hydraulic rock breakers (fully assembled, plus these sub-assemblies only: front head, back head, piston, cylinder body/hydraulic unit, bracket, frame, cylinder) and alloy steel chisels from Korea RP and China PR, % of CIF value, valid 5 years from 27 Jun 2024. Korea, breaker/chisel: Soosan Heavy Industries Nil/Nil; DAEMO Engineering 9.43%/12.47%; D and A Heavy Industries Nil/12.47%; Hyundai Everdigm 11.91%/12.47%; FEEL Industrial Engineering 8.16%/12.47%; Hansung Special Machinery 52.77%/Nil; any other Korean producer 52.77%/12.47%. The notification names tariff lines 8431 49 30/8431 49 90, but DGTR states classification is indicative, so the goods are caught whatever code they are declared under. DGTR opened an anti-circumvention case on routing via Malaysia on 28 Sep 2026. Expires 26 Jun 2029. Notification 27/2026-Customs (ADD) of 5 Nov 2026 (anti-circumvention probe via Malaysia, opened 28 Sep 2026) puts only goods exported from Malaysia under provisional assessment; the Korean rates above continue unchanged.",
            "ko": "\uD55C\uAD6D\xB7\uC911\uAD6D\uC0B0 \uC720\uC555 \uBE0C\uB808\uC774\uCEE4(\uC644\uC131\uD488, \uADF8\uB9AC\uACE0 \uD504\uB860\uD2B8\uD5E4\uB4DC\xB7\uBC31\uD5E4\uB4DC\xB7\uD53C\uC2A4\uD1A4\xB7\uC2E4\uB9B0\uB354 \uBC14\uB514\xB7\uBE0C\uB798\uD0B7\xB7\uD504\uB808\uC784\xB7\uC2E4\uB9B0\uB354 \uBD80\uBD84\uC870\uB9BD\uD488\uB9CC \uD574\uB2F9)\uC640 \uD569\uAE08\uAC15 \uCE58\uC990\uC5D0 \uBC18\uB364\uD551\uAD00\uC138, CIF \uAC00\uACA9 \uAE30\uC900 %, 2024\uB144 6\uC6D4 27\uC77C\uBD80\uD130 5\uB144. \uD55C\uAD6D\uC0B0 \uBE0C\uB808\uC774\uCEE4/\uCE58\uC990: \uC218\uC0B0\uC911\uACF5\uC5C5 0/0, \uB300\uBAA8\uC5D4\uC9C0\uB2C8\uC5B4\uB9C1 9.43%/12.47%, \uB514\uC5D4\uC5D0\uC774\uC911\uACF5\uC5C5 0/12.47%, \uD604\uB300\uC5D0\uBC84\uB2E4\uC784 11.91%/12.47%, \uD544\uC778\uB354\uC2A4\uD2B8\uB9AC\uC5BC\uC5D4\uC9C0\uB2C8\uC5B4\uB9C1 8.16%/12.47%, \uD55C\uC131\uD2B9\uC218\uAE30\uACC4 52.77%/0, \uADF8 \uBC16\uC758 \uD55C\uAD6D \uC5C5\uCCB4 52.77%/12.47%. \uACE0\uC2DC\uB294 8431 49 30/90\uC744 \uC801\uC5C8\uC9C0\uB9CC \uBB34\uC5ED\uAD6C\uC81C\uCD1D\uAD6D(DGTR)\uC774 \uC138\uBC88\uC740 \uCC38\uACE0\uC6A9\uC774\uB77C \uBC1D\uD600, \uC5B4\uB290 \uC138\uBC88\uC73C\uB85C \uC2E0\uACE0\uD574\uB3C4 \uB300\uC0C1\uC784. 2026\uB144 9\uC6D4 28\uC77C \uB9D0\uB808\uC774\uC2DC\uC544 \uACBD\uC720 \uC6B0\uD68C\uC218\uCD9C \uC870\uC0AC \uC2DC\uC791 2029-06-26 \uB9CC\uB8CC. 2026-11-05 \uACE0\uC2DC 27/2026-Customs(ADD)(2026-09-28 \uC2DC\uC791\uD55C \uB9D0\uB808\uC774\uC2DC\uC544 \uACBD\uC720 \uC6B0\uD68C \uC870\uC0AC)\uB294 \uB9D0\uB808\uC774\uC2DC\uC544\uC5D0\uC11C \uC218\uCD9C\uB418\uB294 \uBB3C\uD488\uB9CC \uC7A0\uC815 \uD3C9\uAC00\uD558\uACE0, \uC704 \uD55C\uAD6D\uC0B0 \uC138\uC728\uC740 \uADF8\uB300\uB85C \uACC4\uC18D \uBD80\uACFC."
          },
          "source": {
            "title": "Notification No. 11/2024-Customs (ADD), G.S.R. 349(E), 27 Jun 2024 (Gazette of India)",
            "url": "https://egazette.gov.in/WriteReadData/2024/254980.pdf"
          }
        }
      ]
    },
    "VN": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Korea\u2013Vietnam FTA",
      "note": {
        "en": "Line 8430.69.00 (other non-self-propelled earth-moving machinery). 2026 rates for Korean origin: Korea\u2013Vietnam FTA 0% (ASEAN\u2013Korea FTA 0%, RCEP 0%). VAT 8% until 2026-12-31 (Decree 174/2025), 10% from 2027. No Vietnamese anti-dumping or safeguard measure on this product from Korea (trav.gov.vn case list, 2026-12-06).",
        "ko": "\uC790\uC8FC\uC2DD\uC774 \uC544\uB2CC \uAC74\uC124\uAE30\uACC4\uB294 8430.69.00. 2026\uB144 \uD55C\uAD6D\uC0B0: \uD55C-\uBCA0\uD2B8\uB0A8 FTA 0% (\uD55C-\uC544\uC138\uC548 0%, RCEP 0%). \uBD80\uAC00\uC138\uB294 2026-12-31\uAE4C\uC9C0 8%(\uC2DC\uD589\uB839 174/2025), 2027\uB144\uBD80\uD130 10%. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C"
      },
      "source": {
        "title": "Ngh\u1ECB \u0111\u1ECBnh 26/2023/N\u0110-CP Ph\u1EE5 l\u1EE5c II 8430.69.00 (amendments 144/2024, 73/2025, 108/2025, 199/2025 checked: line not amended) \xB7 VKFTA Ngh\u1ECB \u0111\u1ECBnh 125/2022/N\u0110-CP \xB7 AKFTA/RCEP-Korea 2026 via MOIT VNTR (2026-12-06)",
        "url": "https://vntr.moit.gov.vn/search?t=good&id=84306900&v=84306900&country%5B%5D=66"
      }
    },
    "ID": {
      "mfn": 5,
      "pref": 0,
      "prefName": "IK-CEPA",
      "note": {
        "en": "8430.69.00: MFN 5%. IK-CEPA 0%, AKFTA 0%, RCEP 0% (2026). VAT 12% on 11/12 of value = 11% effective. No anti-dumping or safeguard duty. No border import restriction listed.",
        "ko": "8430.69.00: \uC77C\uBC18 5%. IK-CEPA 0%, \uD55C-\uC544\uC138\uC548 0%, RCEP 0% (2026\uB144). \uBD80\uAC00\uC138 12% \xD7 11/12 = \uC2E4\uD6A8 11%. \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C. \uD1B5\uAD00 \uADDC\uC81C \uC5C6\uC74C."
      },
      "source": {
        "title": "INSW detail-komoditas 8430.69.00 (MFN PMK 50/2026; IK-CEPA PMK 227/2022; AKFTA PMK 45/2022 jo. 152/2023; RCEP-Korea PMK 223/2022 jo. 37/2023; checked 2026-12-06)",
        "url": "https://www.insw.go.id/intr"
      }
    },
    "SA": {
      "mfn": 5,
      "note": {
        "en": "843069900000: duty 5%. No FTA in force with Korea. VAT 15% on value + duty. ZATCA lists a SABER certificate of conformity for this line. No GCC or Saudi anti-dumping measure on this Korean product. Other non-self-propelled machinery.",
        "ko": "843069900000: \uAD00\uC138 5%. \uD55C\uAD6D\uACFC \uBC1C\uD6A8\uB41C FTA \uC5C6\uC74C. \uBD80\uAC00\uC138 15% (\uACFC\uC138\uAC00\uACA9+\uAD00\uC138). SABER \uC801\uD569\uC131 \uC778\uC99D\uC11C \uD544\uC694. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC870\uCE58 \uC5C6\uC74C. \uC790\uC8FC\uC2DD \uC544\uB2CC \uAE30\uD0C0 \uAE30\uACC4"
      },
      "source": {
        "title": "ZATCA Integrated Customs Tariff 843069900000 (checked 2026-12-06)",
        "url": "https://eservices.zatca.gov.sa/sites/sc/en/tariff/Pages/TariffPages/TariffSearch.aspx"
      },
      "pref": null,
      "prefName": null
    }
  },
  "8431.49": {
    "US": {
      "mfn": 0,
      "extra": [
        {
          "id": "s232ic",
          "allIn": 15,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Section 232 Annex I-C, Korea (9903.82.22): all-in 15% until 2027-12-31, only if steel is \u226515% of weight",
            "ko": "232\uC870 Annex I-C \uD55C\uAD6D (9903.82.22): 2027-12-31\uAE4C\uC9C0 \uD569\uACC4 15%, \uCCA0\uAC15 \uBB34\uAC8C\uAC00 15% \uC774\uC0C1\uC77C \uB54C\uB9CC"
          },
          "source": {
            "title": "Proclamation 11032 (FR 2026-11314), Annex I-C",
            "url": "https://www.govinfo.gov/content/pkg/FR-2026-06-04/pdf/2026-11314.pdf"
          }
        }
      ],
      "note": {
        "en": "Excavator buckets are 8431.49.90 (parts of 8429/8430 machinery, e.g. .9005 backhoe attachments), which is on Annex I-C: Korean goods pay 15% all-in until 2027-12-31 (no 301 on top). No Korean AD/CVD order. Pending: USTR proposed a Section 301 excess-capacity duty on Korea on 2026-12-03 (comments to 2027-01-05). Not in force; 232 goods would be exempt.",
        "ko": "\uAD74\uCC29\uAE30 \uBC84\uD0B7\uC740 8431.49.90(8429\xB78430 \uAE30\uACC4 \uBD80\uD488, \uC608: .9005 \uBC31\uD638 \uBD80\uCC29\uBB3C)\uC774\uACE0 Annex I-C \uB300\uC0C1\uC774\uB77C \uD55C\uAD6D\uC0B0\uC740 2027-12-31\uAE4C\uC9C0 \uD569\uACC4 15%(301\uC870\uB294 \uC548 \uBD99\uC74C). \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uB300\uAE30 \uC911: 2026-12-03 \uBBF8\uAD6D\uC774 \uD55C\uAD6D\uC0B0\uC5D0 \uACFC\uC789\uC0DD\uC0B0 301\uC870 \uAD00\uC138\uB97C \uC81C\uC548\uD588\uC2B5\uB2C8\uB2E4(\uC758\uACAC 2027-01-05\uAE4C\uC9C0). \uC544\uC9C1 \uC2DC\uD589 \uC804\uC774\uBA70 232 \uB300\uC0C1\uC740 \uC81C\uC678\uC548\uC785\uB2C8\uB2E4."
      },
      "source": {
        "title": "USITC HTS 8431.49.90 (HTSUS 2026 Rev.23)",
        "url": "https://hts.usitc.gov/search?query=8431.49.90"
      },
      "pref": null,
      "prefName": null
    },
    "DE": {
      "mfn": 0,
      "pref": 0,
      "prefName": "EU\u2013Korea FTA",
      "note": {
        "en": "Fabricated buckets 8431 49 80 90: EU duty 0% for all origins.",
        "ko": "\uC6A9\uC811 \uC81C\uC791 \uBC84\uD0B7 8431 49 80 90: \uBAA8\uB4E0 \uB098\uB77C 0%"
      },
      "source": {
        "title": "EU TARIC / Access2Markets 8431498090 origin KR (2026-12-06)",
        "url": "https://ec.europa.eu/taxation_customs/dds2/taric/measures.jsp?Lang=en&SimDate=20261206&Area=KR&Taric=8431498090&LangDescr=en"
      }
    },
    "GB": {
      "mfn": 0,
      "pref": 0,
      "prefName": "UK\u2013Korea FTA",
      "note": {
        "en": "Line 8431498090. UK duty is 0% for all origins. No UK trade remedy on this line.",
        "ko": "\uC138\uBC88 8431498090. \uC601\uAD6D \uAD00\uC138\uB294 \uBAA8\uB4E0 \uB098\uB77C 0%. \uC774 \uC138\uBC88\uC5D0 \uC601\uAD6D \uBB34\uC5ED\uAD6C\uC81C \uC870\uCE58 \uC5C6\uC74C"
      },
      "source": {
        "title": "UK Trade Tariff 8431498090 (2026-12-06)",
        "url": "https://www.trade-tariff.service.gov.uk/commodities/8431498090"
      }
    },
    "TR": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Korea\u2013T\xFCrkiye FTA",
      "alerts": [
        {
          "id": "tr-igv",
          "name": {
            "en": "Additional duty (\u0130GV): 0% with Korean origin proof, 5% without",
            "ko": "\uCD94\uAC00 \uAD00\uC138(\u0130GV): \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59 \uC2DC 0%, \uC5C6\uC73C\uBA74 5%"
          },
          "text": {
            "en": "Korean-origin goods pay no \u0130GV. Without Korean preferential origin proof (e.g. shipped via the EU on an A.TR) the non-preferential \u0130GV of 5% applies. Cast iron/cast steel parts (8431.49.20) carry no \u0130GV.",
            "ko": "\uD55C\uAD6D\uC0B0\uC740 \u0130GV\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59 \uC5C6\uC774 \uB4E4\uC5B4\uAC00\uBA74(EU\uB97C \uAC70\uCCD0 A.TR\uB85C \uB4E4\uC5B4\uAC00\uB294 \uACBD\uC6B0 \uB4F1) \uC77C\uBC18\uAD6D \u0130GV 5%\uAC00 \uBD99\uC2B5\uB2C8\uB2E4. \uC8FC\uCCA0\xB7\uC8FC\uAC15 \uBD80\uD488(8431.49.20)\uC740 \u0130GV \uC5C6\uC74C."
          },
          "source": {
            "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
            "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
          }
        }
      ],
      "note": {
        "en": "GT\u0130P 8431.49.80.00.00. Fabricated (not cast) buckets and parts: .80.00; customs duty 0% for all origins.",
        "ko": "GT\u0130P 8431.49.80.00.00. \uC6A9\uC811 \uC81C\uC791 \uBC84\uD0B7\xB7\uBD80\uD488(\uC8FC\uC870 \uC544\uB2D8)\uC740 .80.00, \uAD00\uC138\uB294 \uBAA8\uB4E0 \uB098\uB77C 0%"
      },
      "source": {
        "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
        "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
      }
    },
    "CA": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Canada\u2013Korea FTA",
      "note": {
        "en": "8431.49.00: MFN free, CKFTA free. Not listed in the steel-derivative surtax order SOR/2025-267.",
        "ko": "8431.49.00: MFN \uBB34\uC138, \uD55C-\uCE90\uB098\uB2E4 FTA \uBB34\uC138. \uCCA0\uAC15 \uD30C\uC0DD\uD488 \uCD94\uAC00\uC138(SOR/2025-267) \uB300\uC0C1 \uC138\uBC88 \uC544\uB2D8."
      },
      "source": {
        "title": "CBSA Customs Tariff T2026-3 (read 2026-12-06), Ch.84",
        "url": "https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/2026/html/03/ch84-eng.html"
      }
    },
    "JP": {
      "mfn": 0,
      "pref": 0,
      "prefName": "RCEP",
      "note": {
        "en": "8431.49.020 (not for 84.26 cranes).",
        "ko": "8431.49.020 (84.26 \uD06C\uB808\uC778\uC6A9 \uC544\uB2D8)"
      },
      "source": {
        "title": "Japan Customs: Tariff Schedule as of 2026-12-03, Ch.84",
        "url": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_84.htm"
      }
    },
    "TH": {
      "mfn": 3,
      "pref": 0,
      "prefName": "ASEAN\u2013Korea FTA",
      "note": {
        "en": "8431.49.90 (parts of 84.29/84.30 machinery other than blades/road-roller parts): 3%.",
        "ko": "8431.49.90 (\uAD74\uCC29\uAE30 \uBC84\uD0B7 \uB4F1 \uADF8 \uBC16 \uBD80\uBD84\uD488): 3%"
      },
      "source": {
        "title": "Thai Customs Integrated Tariff Database 8431.49.90 (2026-12-06; block 000 = MoF notice s.12, AK1 = ASEAN\u2013Korea)",
        "url": "http://itd.customs.go.th/igtf/viewerImportTariff.do"
      }
    },
    "MX": {
      "mfn": 25,
      "note": {
        "en": "8431.49.99: exempt in LIGIE 2022, 25% since DOF 2023-08-15; kept at 25% by DOF 2024-04-22 and 2026-04-23. Mexico has no FTA with Korea, so the general LIGIE rate applies.",
        "ko": "8431.49.99: \uBA74\uC138 \u2192 25% (2023-08-15) \u2192 2024\xB72026-04-23 \uACE0\uC2DC\uB85C 25% \uC720\uC9C0. \uBA55\uC2DC\uCF54\uB294 \uD55C\uAD6D\uACFC FTA\uAC00 \uC5C6\uC5B4 \uC77C\uBC18 \uC138\uC728\uC774 \uBD99\uC2B5\uB2C8\uB2E4."
      },
      "source": {
        "title": "DOF 2026-04-23 decree (5785818) amending the LIGIE Tarifa",
        "url": "https://dof.gob.mx/nota_detalle.php?codigo=5785818&fecha=23/04/2026"
      },
      "pref": null,
      "prefName": null
    },
    "CN": {
      "mfn": 5,
      "pref": 1,
      "prefName": "China\u2013Korea FTA",
      "note": {
        "en": "China line 8431.4999. MFN 5%, China\u2013Korea FTA 1% (RCEP Korea 2.5%). Import VAT 13%.",
        "ko": "\uC911\uAD6D \uC138\uBC88 8431.4999. \uC77C\uBC18 5%, \uD55C-\uC911 FTA 1% (RCEP \uD55C\uAD6D 2.5%). \uC218\uC785 \uBD80\uAC00\uC138 13%"
      },
      "source": {
        "title": "\u4E2D\u56FD \u8D22\u653F\u90E8 \u8FDB\u51FA\u53E3\u7A0E\u5219(2026) \xB7 2026\u5E74\u5173\u7A0E\u8C03\u6574\u65B9\u6848 \u9644\u4EF61\xB76 (\u7A0E\u59D4\u4F1A\u516C\u544A2025\u5E74\u7B2C11\u53F7)",
        "url": "https://gss.mof.gov.cn/gzdt/zhengcefabu/202512/t20251231_3981044.htm"
      }
    },
    "TW": {
      "mfn": 0,
      "note": {
        "en": "CCC 8431.49.00.00-6, Column 1 free (0%) (Korea has no FTA with Taiwan). No Taiwan anti-dumping duty on this Korean product. Trade promotion fee 0.04%, business tax 5%.",
        "ko": "CCC 8431.49.00.00-6, \uC81C1\uB780 \uBA74\uC138(0%) (\uD55C\uAD6D-\uB300\uB9CC FTA \uC5C6\uC74C). \uB300\uB9CC\uC758 \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uCD94\uC9C4\uBB34\uC5ED\uC11C\uBE44\uC2A4\uBE44 0.04%, \uC601\uC5C5\uC138 5%"
      },
      "source": {
        "title": "\u8CA1\u653F\u90E8\u95DC\u52D9\u7F72 \u6D77\u95DC\u9032\u53E3\u7A05\u5247 112\u5E74\u7248\u5408\u8A02\u672C + \u4FEE\u6B63 112.11.29\xB7113.8.14\xB7114.6.4\xB7115.1.28 (checked 2026-12-06)",
        "url": "https://law-out.mof.gov.tw/LawContent.aspx?id=FL006328"
      },
      "pref": null,
      "prefName": null
    },
    "IN": {
      "mfn": 7.5,
      "pref": 0,
      "prefName": "India\u2013Korea CEPA",
      "extra": [
        {
          "id": "sws",
          "ofDuty": 10,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Social Welfare Surcharge (10% of the duty paid)",
            "ko": "\uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138 (\uB0B8 \uAE30\uBCF8\uAD00\uC138\uC758 10%)"
          },
          "source": {
            "title": "CBIC Customs Tariff 8431 49 30 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
            "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
          }
        }
      ],
      "note": {
        "en": "8431 49 30 (parts of excavating machinery): basic duty 7.5%. India\u2013Korea CEPA 0% with an institution-issued certificate of origin, so the Social Welfare Surcharge is also 0. IGST 18% on value + duties (input credit for registered buyers).",
        "ko": "8431 49 30 (parts of excavating machinery): \uAE30\uBCF8\uAD00\uC138 7.5%. \uD55C-\uC778\uB3C4 CEPA 0% (\uAE30\uAD00 \uBC1C\uAE09 \uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C \uD544\uC694)\uB77C \uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138\uB3C4 0. IGST 18%(\uACFC\uC138\uAC00\uACA9+\uAD00\uC138, \uB4F1\uB85D \uC0AC\uC5C5\uC790\uB294 \uACF5\uC81C)."
      },
      "source": {
        "title": "CBIC Customs Tariff 8431 49 30 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
        "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
      },
      "alerts": [
        {
          "id": "in-add-note",
          "name": {
            "en": "India anti-dumping on breaker parts and chisels",
            "ko": "\uC778\uB3C4 \uBC18\uB364\uD551: \uBE0C\uB808\uC774\uCEE4 \uBD80\uBD84\uD488\xB7\uCE58\uC990"
          },
          "text": {
            "en": "Anti-dumping duty on hydraulic rock breakers (fully assembled, plus these sub-assemblies only: front head, back head, piston, cylinder body/hydraulic unit, bracket, frame, cylinder) and alloy steel chisels from Korea RP and China PR, % of CIF value, valid 5 years from 27 Jun 2024. Korea, breaker/chisel: Soosan Heavy Industries Nil/Nil; DAEMO Engineering 9.43%/12.47%; D and A Heavy Industries Nil/12.47%; Hyundai Everdigm 11.91%/12.47%; FEEL Industrial Engineering 8.16%/12.47%; Hansung Special Machinery 52.77%/Nil; any other Korean producer 52.77%/12.47%. The notification names tariff lines 8431 49 30/8431 49 90, but DGTR states classification is indicative, so the goods are caught whatever code they are declared under. DGTR opened an anti-circumvention case on routing via Malaysia on 28 Sep 2026. Excavator buckets and other attachment parts not in the list above are not covered. Expires 26 Jun 2029. Notification 27/2026-Customs (ADD) of 5 Nov 2026 (anti-circumvention probe via Malaysia, opened 28 Sep 2026) puts only goods exported from Malaysia under provisional assessment; the Korean rates above continue unchanged.",
            "ko": "\uD55C\uAD6D\xB7\uC911\uAD6D\uC0B0 \uC720\uC555 \uBE0C\uB808\uC774\uCEE4(\uC644\uC131\uD488, \uADF8\uB9AC\uACE0 \uD504\uB860\uD2B8\uD5E4\uB4DC\xB7\uBC31\uD5E4\uB4DC\xB7\uD53C\uC2A4\uD1A4\xB7\uC2E4\uB9B0\uB354 \uBC14\uB514\xB7\uBE0C\uB798\uD0B7\xB7\uD504\uB808\uC784\xB7\uC2E4\uB9B0\uB354 \uBD80\uBD84\uC870\uB9BD\uD488\uB9CC \uD574\uB2F9)\uC640 \uD569\uAE08\uAC15 \uCE58\uC990\uC5D0 \uBC18\uB364\uD551\uAD00\uC138, CIF \uAC00\uACA9 \uAE30\uC900 %, 2024\uB144 6\uC6D4 27\uC77C\uBD80\uD130 5\uB144. \uD55C\uAD6D\uC0B0 \uBE0C\uB808\uC774\uCEE4/\uCE58\uC990: \uC218\uC0B0\uC911\uACF5\uC5C5 0/0, \uB300\uBAA8\uC5D4\uC9C0\uB2C8\uC5B4\uB9C1 9.43%/12.47%, \uB514\uC5D4\uC5D0\uC774\uC911\uACF5\uC5C5 0/12.47%, \uD604\uB300\uC5D0\uBC84\uB2E4\uC784 11.91%/12.47%, \uD544\uC778\uB354\uC2A4\uD2B8\uB9AC\uC5BC\uC5D4\uC9C0\uB2C8\uC5B4\uB9C1 8.16%/12.47%, \uD55C\uC131\uD2B9\uC218\uAE30\uACC4 52.77%/0, \uADF8 \uBC16\uC758 \uD55C\uAD6D \uC5C5\uCCB4 52.77%/12.47%. \uACE0\uC2DC\uB294 8431 49 30/90\uC744 \uC801\uC5C8\uC9C0\uB9CC \uBB34\uC5ED\uAD6C\uC81C\uCD1D\uAD6D(DGTR)\uC774 \uC138\uBC88\uC740 \uCC38\uACE0\uC6A9\uC774\uB77C \uBC1D\uD600, \uC5B4\uB290 \uC138\uBC88\uC73C\uB85C \uC2E0\uACE0\uD574\uB3C4 \uB300\uC0C1\uC784. 2026\uB144 9\uC6D4 28\uC77C \uB9D0\uB808\uC774\uC2DC\uC544 \uACBD\uC720 \uC6B0\uD68C\uC218\uCD9C \uC870\uC0AC \uC2DC\uC791. \uAD74\uC0AD\uAE30 \uBC84\uD0B7 \uB4F1 \uC704 \uBAA9\uB85D\uC5D0 \uC5C6\uB294 \uBD80\uD488\uC740 \uB300\uC0C1 \uC544\uB2D8 2029-06-26 \uB9CC\uB8CC. 2026-11-05 \uACE0\uC2DC 27/2026-Customs(ADD)(2026-09-28 \uC2DC\uC791\uD55C \uB9D0\uB808\uC774\uC2DC\uC544 \uACBD\uC720 \uC6B0\uD68C \uC870\uC0AC)\uB294 \uB9D0\uB808\uC774\uC2DC\uC544\uC5D0\uC11C \uC218\uCD9C\uB418\uB294 \uBB3C\uD488\uB9CC \uC7A0\uC815 \uD3C9\uAC00\uD558\uACE0, \uC704 \uD55C\uAD6D\uC0B0 \uC138\uC728\uC740 \uADF8\uB300\uB85C \uACC4\uC18D \uBD80\uACFC."
          },
          "source": {
            "title": "Notification No. 11/2024-Customs (ADD), G.S.R. 349(E), 27 Jun 2024 (Gazette of India)",
            "url": "https://egazette.gov.in/WriteReadData/2024/254980.pdf"
          }
        }
      ]
    },
    "VN": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Korea\u2013Vietnam FTA",
      "note": {
        "en": "Line 8431.49.90 (other parts of 84.26/84.29/84.30 machinery). Note: excavator buckets themselves are 8431.41.90 (MFN 5%, Korea\u2013Vietnam FTA 0%). 2026 rates for Korean origin: Korea\u2013Vietnam FTA 0% (ASEAN\u2013Korea FTA 0%, RCEP 0%). VAT 8% until 2026-12-31 (Decree 174/2025), 10% from 2027. No Vietnamese anti-dumping or safeguard measure on this product from Korea (trav.gov.vn case list, 2026-12-06).",
        "ko": "\uAC74\uC124\uAE30\uACC4 \uBD80\uD488\uC740 8431.49.90. \uB2E8, \uAD74\uCC29\uAE30 \uBC84\uD0B7 \uC790\uCCB4\uB294 8431.41.90(\uC77C\uBC18 5%, \uD55C-\uBCA0\uD2B8\uB0A8 FTA 0%). 2026\uB144 \uD55C\uAD6D\uC0B0: \uD55C-\uBCA0\uD2B8\uB0A8 FTA 0% (\uD55C-\uC544\uC138\uC548 0%, RCEP 0%). \uBD80\uAC00\uC138\uB294 2026-12-31\uAE4C\uC9C0 8%(\uC2DC\uD589\uB839 174/2025), 2027\uB144\uBD80\uD130 10%. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C"
      },
      "source": {
        "title": "Ngh\u1ECB \u0111\u1ECBnh 26/2023/N\u0110-CP Ph\u1EE5 l\u1EE5c II 8431.49.90 (amendments 144/2024, 73/2025, 108/2025, 199/2025 checked: line not amended) \xB7 VKFTA Ngh\u1ECB \u0111\u1ECBnh 125/2022/N\u0110-CP \xB7 AKFTA/RCEP-Korea 2026 via MOIT VNTR (2026-12-06)",
        "url": "https://vntr.moit.gov.vn/search?t=good&id=84314990&v=84314990&country%5B%5D=66"
      }
    },
    "ID": {
      "mfn": 5,
      "pref": 0,
      "prefName": "IK-CEPA",
      "note": {
        "en": "8431.49.90: MFN 5%. IK-CEPA 0%, AKFTA 0%, RCEP 0% (2026). VAT 12% on 11/12 of value = 11% effective. No anti-dumping or safeguard duty. Used hydraulic cylinders (320\u2013350 bar) need PI/LS; new buckets do not.",
        "ko": "8431.49.90: \uC77C\uBC18 5%. IK-CEPA 0%, \uD55C-\uC544\uC138\uC548 0%, RCEP 0% (2026\uB144). \uBD80\uAC00\uC138 12% \xD7 11/12 = \uC2E4\uD6A8 11%. \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C. \uC911\uACE0 \uC720\uC555 \uC2E4\uB9B0\uB354(320~350bar)\uB9CC PI\xB7LS \uB300\uC0C1, \uC2E0\uD488 \uBC84\uD0B7\uC740 \uD574\uB2F9 \uC5C6\uC74C"
      },
      "source": {
        "title": "INSW detail-komoditas 8431.49.90 (MFN PMK 50/2026; IK-CEPA PMK 227/2022; AKFTA PMK 45/2022 jo. 152/2023; RCEP-Korea PMK 223/2022 jo. 37/2023; checked 2026-12-06)",
        "url": "https://www.insw.go.id/intr"
      }
    },
    "SA": {
      "mfn": 6,
      "note": {
        "en": "843149000000: duty 6%. No FTA in force with Korea. VAT 15% on value + duty. ZATCA lists a SABER certificate of conformity for this line. No GCC or Saudi anti-dumping measure on this Korean product.",
        "ko": "843149000000: \uAD00\uC138 6%. \uD55C\uAD6D\uACFC \uBC1C\uD6A8\uB41C FTA \uC5C6\uC74C. \uBD80\uAC00\uC138 15% (\uACFC\uC138\uAC00\uACA9+\uAD00\uC138). SABER \uC801\uD569\uC131 \uC778\uC99D\uC11C \uD544\uC694. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC870\uCE58 \uC5C6\uC74C."
      },
      "source": {
        "title": "ZATCA Integrated Customs Tariff 843149000000 (checked 2026-12-06)",
        "url": "https://eservices.zatca.gov.sa/sites/sc/en/tariff/Pages/TariffPages/TariffSearch.aspx"
      },
      "pref": null,
      "prefName": null
    }
  },
  "8419.50": {
    "US": {
      "mfn": 0,
      "extra": [
        {
          "id": "s301fl",
          "allIn": 12.5,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Section 301 forced labor (Korea, all-in 12.5%) \u2013 steel/stainless units (aluminum under 15% of weight)",
            "ko": "301\uC870 \uAC15\uC81C\uB178\uB3D9 \uAD00\uC138 (\uD55C\uAD6D\uC0B0 \uD569\uACC4 12.5%) \u2013 \uCCA0\xB7\uC2A4\uD14C\uC778\uB9AC\uC2A4 \uC81C\uD488(\uC54C\uB8E8\uBBF8\uB284 \uBB34\uAC8C 15% \uBBF8\uB9CC)"
          },
          "source": {
            "title": "FR 2026-15181: Section 301 forced labor, Korea all-in 12.5% from 2026-07-24 (HTSUS 9903.05.71, note 52)",
            "url": "https://www.federalregister.gov/documents/2026/07/28/2026-15181/notice-of-actions-in-section-301-investigations-of-acts-policies-and-practices-of-various-economies"
          }
        },
        {
          "id": "s232ib",
          "rate": 25,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Section 232 Annex I-B (9903.82.09): +25% of full value, only if aluminum is \u226515% of weight",
            "ko": "232\uC870 Annex I-B (9903.82.09): \uBB3C\uD488 \uC804\uCCB4 \uAC00\uACA9\uC758 25% \uCD94\uAC00, \uC54C\uB8E8\uBBF8\uB284 \uBB34\uAC8C\uAC00 15% \uC774\uC0C1\uC77C \uB54C\uB9CC"
          },
          "source": {
            "title": "Proclamation 11021 (FR 2026-06960), Annex I-A/I-B/III",
            "url": "https://www.govinfo.gov/content/pkg/FR-2026-04-09/pdf/2026-06960.pdf"
          },
          "applies": false
        }
      ],
      "note": {
        "en": "8419.50.50 (other heat exchange units; .10 is brazed aluminum plate-fin) is on Annex I-B only as an aluminum derivative: stainless plate or shell-and-tube units are not 232 goods and pay 12.5% all-in via 301, aluminum-heavy units (\u226515% Al) pay 25% of full value. No Korean AD/CVD order. Pending: USTR proposed a Section 301 excess-capacity duty on Korea on 2026-12-03 (comments to 2027-01-05). Not in force; 232 goods would be exempt.",
        "ko": "8419.50.50(\uAE30\uD0C0 \uC5F4\uAD50\uD658\uAE30, .10\uC740 \uC54C\uB8E8\uBBF8\uB284 \uD310\uD540\uD615)\uC740 \uC54C\uB8E8\uBBF8\uB284 \uD30C\uC0DD\uD488\uC73C\uB85C\uB9CC Annex I-B\uC5D0 \uC788\uC5B4, \uC2A4\uD14C\uC778\uB9AC\uC2A4 \uD310\uD615\xB7\uC178\uC564\uD29C\uBE0C\uD615\uC740 232\uC870 \uB300\uC0C1\uC774 \uC544\uB2C8\uB77C 301\uC870\uB85C \uD569\uACC4 12.5%, \uC54C\uB8E8\uBBF8\uB284\uC774 \uBB34\uAC8C 15% \uC774\uC0C1\uC774\uBA74 \uBB3C\uD488 \uAC00\uACA9\uC758 25%. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uB300\uAE30 \uC911: 2026-12-03 \uBBF8\uAD6D\uC774 \uD55C\uAD6D\uC0B0\uC5D0 \uACFC\uC789\uC0DD\uC0B0 301\uC870 \uAD00\uC138\uB97C \uC81C\uC548\uD588\uC2B5\uB2C8\uB2E4(\uC758\uACAC 2027-01-05\uAE4C\uC9C0). \uC544\uC9C1 \uC2DC\uD589 \uC804\uC774\uBA70 232 \uB300\uC0C1\uC740 \uC81C\uC678\uC548\uC785\uB2C8\uB2E4."
      },
      "source": {
        "title": "USITC HTS 8419.50.50 (HTSUS 2026 Rev.23)",
        "url": "https://hts.usitc.gov/search?query=8419.50.50"
      },
      "pref": null,
      "prefName": null
    },
    "DE": {
      "mfn": 1.7,
      "pref": 0,
      "prefName": "EU\u2013Korea FTA",
      "note": {
        "en": "Industrial heat exchangers 8419 50 80 90. FTA 0%.",
        "ko": "\uC0B0\uC5C5\uC6A9 \uC5F4\uAD50\uD658\uAE30 8419 50 80 90. FTA 0%"
      },
      "source": {
        "title": "EU TARIC / Access2Markets 8419508090 origin KR (2026-12-06)",
        "url": "https://ec.europa.eu/taxation_customs/dds2/taric/measures.jsp?Lang=en&SimDate=20261206&Area=KR&Taric=8419508090&LangDescr=en"
      }
    },
    "GB": {
      "mfn": 0,
      "pref": 0,
      "prefName": "UK\u2013Korea FTA",
      "note": {
        "en": "Line 8419508090. UK duty is 0% for all origins. No UK trade remedy on this line.",
        "ko": "\uC138\uBC88 8419508090. \uC601\uAD6D \uAD00\uC138\uB294 \uBAA8\uB4E0 \uB098\uB77C 0%. \uC774 \uC138\uBC88\uC5D0 \uC601\uAD6D \uBB34\uC5ED\uAD6C\uC81C \uC870\uCE58 \uC5C6\uC74C"
      },
      "source": {
        "title": "UK Trade Tariff 8419508090 (2026-12-06)",
        "url": "https://www.trade-tariff.service.gov.uk/commodities/8419508090"
      }
    },
    "TR": {
      "mfn": 1.7,
      "pref": 0,
      "prefName": "Korea\u2013T\xFCrkiye FTA",
      "alerts": [
        {
          "id": "tr-igv",
          "name": {
            "en": "Additional duty (\u0130GV): 0% with Korean origin proof, 5% without",
            "ko": "\uCD94\uAC00 \uAD00\uC138(\u0130GV): \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59 \uC2DC 0%, \uC5C6\uC73C\uBA74 5%"
          },
          "text": {
            "en": "Korean-origin goods pay no \u0130GV. Without Korean preferential origin proof (e.g. shipped via the EU on an A.TR) the non-preferential \u0130GV of 5% applies.",
            "ko": "\uD55C\uAD6D\uC0B0\uC740 \u0130GV\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59 \uC5C6\uC774 \uB4E4\uC5B4\uAC00\uBA74(EU\uB97C \uAC70\uCCD0 A.TR\uB85C \uB4E4\uC5B4\uAC00\uB294 \uACBD\uC6B0 \uB4F1) \uC77C\uBC18\uAD6D \u0130GV 5%\uAC00 \uBD99\uC2B5\uB2C8\uB2E4."
          },
          "source": {
            "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
            "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
          }
        }
      ],
      "note": {
        "en": "GT\u0130P 8419.50.80.00.00. Industrial plate/shell-and-tube exchangers: .80.00.",
        "ko": "GT\u0130P 8419.50.80.00.00. \uC0B0\uC5C5\uC6A9 \uD310\uD615\xB7\uC6D0\uD1B5\uB2E4\uAD00\uD615 \uC5F4\uAD50\uD658\uAE30\uB294 .80.00"
      },
      "source": {
        "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
        "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
      }
    },
    "CA": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Canada\u2013Korea FTA",
      "note": {
        "en": "8419.50.00: MFN free, CKFTA free. Not listed in the steel-derivative surtax order SOR/2025-267.",
        "ko": "8419.50.00: MFN \uBB34\uC138, \uD55C-\uCE90\uB098\uB2E4 FTA \uBB34\uC138. \uCCA0\uAC15 \uD30C\uC0DD\uD488 \uCD94\uAC00\uC138(SOR/2025-267) \uB300\uC0C1 \uC138\uBC88 \uC544\uB2D8."
      },
      "source": {
        "title": "CBSA Customs Tariff T2026-3 (read 2026-12-06), Ch.84",
        "url": "https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/2026/html/03/ch84-eng.html"
      }
    },
    "JP": {
      "mfn": 0,
      "pref": 0,
      "prefName": "RCEP",
      "note": {
        "en": "8419.50.000: free (Korea RCEP column also free).",
        "ko": "8419.50.000: \uBB34\uC138 (RCEP \uD55C\uAD6D\uB3C4 \uBB34\uC138)"
      },
      "source": {
        "title": "Japan Customs: Tariff Schedule as of 2026-12-03, Ch.84",
        "url": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_84.htm"
      }
    },
    "TH": {
      "mfn": 0,
      "pref": 0,
      "prefName": "ASEAN\u2013Korea FTA",
      "note": {
        "en": "8419.50.92 (non-electric, not cooling tower or fluoropolymer type): free.",
        "ko": "8419.50.92 (\uBE44\uC804\uAE30\uC2DD): \uBB34\uC138"
      },
      "source": {
        "title": "Thai Customs Integrated Tariff Database 8419.50.92 (2026-12-06; block 000 = MoF notice s.12, AK1 = ASEAN\u2013Korea)",
        "url": "http://itd.customs.go.th/igtf/viewerImportTariff.do"
      }
    },
    "MX": {
      "mfn": 0,
      "note": {
        "en": "8419.50.99 (plate / non-coil exchangers): exempt. Tubular-coil exchangers 8419.50.03 are 35% (DOF 2026-04-23). Mexico has no FTA with Korea, so the general LIGIE rate applies.",
        "ko": "8419.50.99 (\uD310\uD615 \uB4F1): \uBA74\uC138. \uCF54\uC77C\uAD00\uC2DD .03\uC740 35%. \uBA55\uC2DC\uCF54\uB294 \uD55C\uAD6D\uACFC FTA\uAC00 \uC5C6\uC5B4 \uC77C\uBC18 \uC138\uC728\uC774 \uBD99\uC2B5\uB2C8\uB2E4."
      },
      "source": {
        "title": "DOF 2022-06-07: LIGIE (Tarifa); all 17 later LIGIE decrees to DOF 2026-12-04 checked (none changes this fraction)",
        "url": "https://dof.gob.mx/2022/SEECO/SEECO_070622.pdf"
      },
      "pref": null,
      "prefName": null
    },
    "CN": {
      "mfn": 10,
      "pref": 0,
      "prefName": "China\u2013Korea FTA",
      "note": {
        "en": "China line 8419.5000. MFN 10%, China\u2013Korea FTA 0% (RCEP Korea 0%). Import VAT 13%.",
        "ko": "\uC911\uAD6D \uC138\uBC88 8419.5000. \uC77C\uBC18 10%, \uD55C-\uC911 FTA 0% (RCEP \uD55C\uAD6D 0%). \uC218\uC785 \uBD80\uAC00\uC138 13%"
      },
      "source": {
        "title": "\u4E2D\u56FD \u8D22\u653F\u90E8 \u8FDB\u51FA\u53E3\u7A0E\u5219(2026) \xB7 2026\u5E74\u5173\u7A0E\u8C03\u6574\u65B9\u6848 \u9644\u4EF61\xB76 (\u7A0E\u59D4\u4F1A\u516C\u544A2025\u5E74\u7B2C11\u53F7)",
        "url": "https://gss.mof.gov.cn/gzdt/zhengcefabu/202512/t20251231_3981044.htm"
      }
    },
    "TW": {
      "mfn": 3,
      "note": {
        "en": "CCC 8419.50.90.00-9, Column 1 3% (Korea has no FTA with Taiwan). No Taiwan anti-dumping duty on this Korean product. Trade promotion fee 0.04%, business tax 5%.",
        "ko": "CCC 8419.50.90.00-9, \uC81C1\uB780 3% (\uD55C\uAD6D-\uB300\uB9CC FTA \uC5C6\uC74C). \uB300\uB9CC\uC758 \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uCD94\uC9C4\uBB34\uC5ED\uC11C\uBE44\uC2A4\uBE44 0.04%, \uC601\uC5C5\uC138 5%"
      },
      "source": {
        "title": "\u8CA1\u653F\u90E8\u95DC\u52D9\u7F72 \u6D77\u95DC\u9032\u53E3\u7A05\u5247 112\u5E74\u7248\u5408\u8A02\u672C + \u4FEE\u6B63 112.11.29\xB7113.8.14\xB7114.6.4\xB7115.1.28 (checked 2026-12-06)",
        "url": "https://law-out.mof.gov.tw/LawContent.aspx?id=FL006328"
      },
      "pref": null,
      "prefName": null
    },
    "IN": {
      "mfn": 7.5,
      "pref": 7.5,
      "prefName": "India\u2013Korea CEPA",
      "extra": [
        {
          "id": "sws",
          "ofDuty": 10,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Social Welfare Surcharge (10% of the duty paid)",
            "ko": "\uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138 (\uB0B8 \uAE30\uBCF8\uAD00\uC138\uC758 10%)"
          },
          "source": {
            "title": "CBIC Customs Tariff 8419 50 11 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
            "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
          }
        }
      ],
      "note": {
        "en": "8419 50 11 (shell and tube) / 8419 50 12 (plate), 0.15-20 m\xB2; larger units 8419 50 9x: basic duty 7.5%. India\u2013Korea CEPA 7.5% with certificate of origin; Social Welfare Surcharge 10% of the duty paid. IGST 18% on value + duties (input credit for registered buyers). CEPA rate 7.5% equals the MFN rate, so no saving.",
        "ko": "8419 50 11 (shell and tube) / 8419 50 12 (plate), 0.15-20 m\xB2; larger units 8419 50 9x: \uAE30\uBCF8\uAD00\uC138 7.5%. \uD55C-\uC778\uB3C4 CEPA 7.5% (\uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C \uD544\uC694). \uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138\uB294 \uB0B8 \uAD00\uC138\uC758 10%. IGST 18%(\uACFC\uC138\uAC00\uACA9+\uAD00\uC138, \uB4F1\uB85D \uC0AC\uC5C5\uC790\uB294 \uACF5\uC81C). CEPA \uC138\uC728 7.5%\uAC00 \uC77C\uBC18 \uC138\uC728\uACFC \uAC19\uC544 \uC808\uAC10 \uC5C6\uC74C"
      },
      "source": {
        "title": "CBIC Customs Tariff 8419 50 11 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
        "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
      }
    },
    "VN": {
      "mfn": 3,
      "pref": 0,
      "prefName": "Korea\u2013Vietnam FTA",
      "note": {
        "en": "Line 8419.50.92 (plate / shell-and-tube heat exchangers, not electrically operated). Electrically operated units 8419.50.91 have the same rates; cooling towers 8419.50.10 MFN 3%. 2026 rates for Korean origin: Korea\u2013Vietnam FTA 0% (ASEAN\u2013Korea FTA 0%, RCEP 0%). VAT 8% until 2026-12-31 (Decree 174/2025), 10% from 2027. No Vietnamese anti-dumping or safeguard measure on this product from Korea (trav.gov.vn case list, 2026-12-06).",
        "ko": "\uD310\uD615\xB7\uC178\uC564\uD29C\uBE0C \uC5F4\uAD50\uD658\uAE30\uB294 8419.50.92(\uC804\uAE30\uC2DD .91\uB3C4 \uC138\uC728 \uAC19\uC74C). 2026\uB144 \uD55C\uAD6D\uC0B0: \uD55C-\uBCA0\uD2B8\uB0A8 FTA 0% (\uD55C-\uC544\uC138\uC548 0%, RCEP 0%). \uBD80\uAC00\uC138\uB294 2026-12-31\uAE4C\uC9C0 8%(\uC2DC\uD589\uB839 174/2025), 2027\uB144\uBD80\uD130 10%. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C"
      },
      "source": {
        "title": "Ngh\u1ECB \u0111\u1ECBnh 26/2023/N\u0110-CP Ph\u1EE5 l\u1EE5c II 8419.50.92 (amendments 144/2024, 73/2025, 108/2025, 199/2025 checked: line not amended) \xB7 VKFTA Ngh\u1ECB \u0111\u1ECBnh 125/2022/N\u0110-CP \xB7 AKFTA/RCEP-Korea 2026 via MOIT VNTR (2026-12-06)",
        "url": "https://vntr.moit.gov.vn/search?t=good&id=84195092&v=84195092&country%5B%5D=66"
      }
    },
    "ID": {
      "mfn": 5,
      "pref": 0,
      "prefName": "IK-CEPA",
      "note": {
        "en": "8419.50.92: MFN 5%. IK-CEPA 0%, AKFTA 0%, RCEP 2% (2026). VAT 12% on 11/12 of value = 11% effective. No anti-dumping or safeguard duty. No border import restriction listed. Not electrically operated (electric: .91).",
        "ko": "8419.50.92: \uC77C\uBC18 5%. IK-CEPA 0%, \uD55C-\uC544\uC138\uC548 0%, RCEP 2% (2026\uB144). \uBD80\uAC00\uC138 12% \xD7 11/12 = \uC2E4\uD6A8 11%. \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C. \uD1B5\uAD00 \uADDC\uC81C \uC5C6\uC74C. \uC804\uAE30\uB85C \uC791\uB3D9\uD558\uC9C0 \uC54A\uB294 \uAC83 (\uC804\uAE30\uC2DD\uC740 .91)"
      },
      "source": {
        "title": "INSW detail-komoditas 8419.50.92 (MFN PMK 50/2026; IK-CEPA PMK 227/2022; AKFTA PMK 45/2022 jo. 152/2023; RCEP-Korea PMK 223/2022 jo. 37/2023; checked 2026-12-06)",
        "url": "https://www.insw.go.id/intr"
      }
    },
    "SA": {
      "mfn": 15,
      "note": {
        "en": "841950009999: duty 15%. No FTA in force with Korea. VAT 15% on value + duty. ZATCA lists a SABER certificate of conformity for this line. No GCC or Saudi anti-dumping measure on this Korean product. Nuclear-reactor heat exchangers (841950000001\u20134) need Nuclear and Radiological Regulatory Commission approval.",
        "ko": "841950009999: \uAD00\uC138 15%. \uD55C\uAD6D\uACFC \uBC1C\uD6A8\uB41C FTA \uC5C6\uC74C. \uBD80\uAC00\uC138 15% (\uACFC\uC138\uAC00\uACA9+\uAD00\uC138). SABER \uC801\uD569\uC131 \uC778\uC99D\uC11C \uD544\uC694. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC870\uCE58 \uC5C6\uC74C. \uC6D0\uC790\uB85C\uC6A9 \uC5F4\uAD50\uD658\uAE30(841950000001~4)\uB294 \uC6D0\uC790\uB825\uADDC\uC81C\uC704\uC6D0\uD68C \uC2B9\uC778 \uD544\uC694"
      },
      "source": {
        "title": "ZATCA Integrated Customs Tariff 841950009999 (checked 2026-12-06)",
        "url": "https://eservices.zatca.gov.sa/sites/sc/en/tariff/Pages/TariffPages/TariffSearch.aspx"
      },
      "pref": null,
      "prefName": null
    }
  },
  "8414.10": {
    "US": {
      "mfn": 2.5,
      "pref": 0,
      "prefName": "KORUS",
      "extra": [
        {
          "id": "s301fl",
          "allIn": 12.5,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Section 301 forced labor (Korea, all-in 12.5%)",
            "ko": "301\uC870 \uAC15\uC81C\uB178\uB3D9 \uAD00\uC138 (\uD55C\uAD6D\uC0B0 \uD569\uACC4 12.5%)"
          },
          "source": {
            "title": "FR 2026-15181: Section 301 forced labor, Korea all-in 12.5% from 2026-07-24 (HTSUS 9903.05.71, note 52)",
            "url": "https://www.federalregister.gov/documents/2026/07/28/2026-15181/notice-of-actions-in-section-301-investigations-of-acts-policies-and-practices-of-various-economies"
          }
        }
      ],
      "note": {
        "en": "8414.10.00 (single line). Not on any Section 232 list, so the forced-labor 301 duty makes Korean goods 12.5% all-in even with KORUS. No US AD/CVD order on this product from Korea (ITA review-opportunity notices Dec 2025\u2013Nov 2026 checked). Pending: USTR proposed a Section 301 excess-capacity duty on Korea on 2026-12-03 (comments to 2027-01-05). Not in force; 232 goods would be exempt.",
        "ko": "8414.10.00(\uB2E8\uC77C \uC138\uBC88). 232\uC870 \uBAA9\uB85D\uC5D0 \uC5C6\uC5B4 \uAC15\uC81C\uB178\uB3D9 301\uC870\uB85C KORUS\uB97C \uBC1B\uC544\uB3C4 \uD55C\uAD6D\uC0B0 \uD569\uACC4 12.5%\uC785\uB2C8\uB2E4. \uD55C\uAD6D\uC0B0 \uC774 \uD488\uBAA9\uC5D0 \uBBF8\uAD6D \uBC18\uB364\uD551\xB7\uC0C1\uACC4\uAD00\uC138 \uBA85\uB839 \uC5C6\uC74C (2025-12~2026-11 ITA \uACF5\uACE0 \uB300\uC870) \uB300\uAE30 \uC911: 2026-12-03 \uBBF8\uAD6D\uC774 \uD55C\uAD6D\uC0B0\uC5D0 \uACFC\uC789\uC0DD\uC0B0 301\uC870 \uAD00\uC138\uB97C \uC81C\uC548\uD588\uC2B5\uB2C8\uB2E4(\uC758\uACAC 2027-01-05\uAE4C\uC9C0). \uC544\uC9C1 \uC2DC\uD589 \uC804\uC774\uBA70 232 \uB300\uC0C1\uC740 \uC81C\uC678\uC548\uC785\uB2C8\uB2E4."
      },
      "source": {
        "title": "USITC HTS 8414.10.00 (HTSUS 2026 Rev.23)",
        "url": "https://hts.usitc.gov/search?query=8414.10.00"
      }
    },
    "DE": {
      "mfn": 1.7,
      "pref": 0,
      "prefName": "EU\u2013Korea FTA",
      "note": {
        "en": "Rotary vane/roots pumps 8414 10 25 90; other dry pumps 8414 10 89 90 are also 1.7%. FTA 0%.",
        "ko": "\uD68C\uC804 \uBCA0\uC778\xB7\uB8E8\uCE20 \uD38C\uD504 8414 10 25 90, \uADF8 \uBC16\uC758 \uAC74\uC2DD \uD38C\uD504 8414 10 89 90\uB3C4 1.7%. FTA 0%"
      },
      "source": {
        "title": "EU TARIC / Access2Markets 8414102590 origin KR (2026-12-06)",
        "url": "https://ec.europa.eu/taxation_customs/dds2/taric/measures.jsp?Lang=en&SimDate=20261206&Area=KR&Taric=8414102590&LangDescr=en"
      }
    },
    "GB": {
      "mfn": 0,
      "pref": 0,
      "prefName": "UK\u2013Korea FTA",
      "note": {
        "en": "Line 8414102590. UK duty is 0% for all origins. No UK trade remedy on this line.",
        "ko": "\uC138\uBC88 8414102590. \uC601\uAD6D \uAD00\uC138\uB294 \uBAA8\uB4E0 \uB098\uB77C 0%. \uC774 \uC138\uBC88\uC5D0 \uC601\uAD6D \uBB34\uC5ED\uAD6C\uC81C \uC870\uCE58 \uC5C6\uC74C"
      },
      "source": {
        "title": "UK Trade Tariff 8414102590 (2026-12-06)",
        "url": "https://www.trade-tariff.service.gov.uk/commodities/8414102590"
      }
    },
    "TR": {
      "mfn": 1.7,
      "pref": 0,
      "prefName": "Korea\u2013T\xFCrkiye FTA",
      "alerts": [
        {
          "id": "tr-igv",
          "name": {
            "en": "No additional duty (\u0130GV) on this line",
            "ko": "\uC774 \uC138\uBC88\uC740 \uCD94\uAC00 \uAD00\uC138(\u0130GV) \uC5C6\uC74C"
          },
          "text": {
            "en": "This GT\u0130P is not listed in \u0130GV Decree Annex 1, so no \u0130GV applies even without Korean origin proof.",
            "ko": "\uC774 GT\u0130P\uC740 \u0130GV \uACB0\uC815 \uBD80\uC18D\uC11C 1\uC5D0 \uC5C6\uC5B4 \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59\uC774 \uC5C6\uC5B4\uB3C4 \u0130GV\uAC00 \uBD99\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4."
          },
          "source": {
            "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
            "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
          }
        }
      ],
      "note": {
        "en": "GT\u0130P 8414.10.25.90.00. Rotary vane/roots pumps .25.90.00; dry screw pumps (.89.90.xx) are also 1.7% but carry 7% \u0130GV without Korean origin proof.",
        "ko": "GT\u0130P 8414.10.25.90.00. \uD68C\uC804 \uBCA0\uC778\xB7\uB8E8\uCE20 \uD38C\uD504\uB294 .25.90.00. \uAC74\uC2DD \uC2A4\uD06C\uB8E8 \uD38C\uD504(.89.90.xx)\uB3C4 1.7%\uC774\uB098 \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59\uC774 \uC5C6\uC73C\uBA74 \u0130GV 7%"
      },
      "source": {
        "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
        "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
      }
    },
    "CA": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Canada\u2013Korea FTA",
      "note": {
        "en": "8414.10.00: MFN free, CKFTA free. Not listed in the steel-derivative surtax order SOR/2025-267.",
        "ko": "8414.10.00: MFN \uBB34\uC138, \uD55C-\uCE90\uB098\uB2E4 FTA \uBB34\uC138. \uCCA0\uAC15 \uD30C\uC0DD\uD488 \uCD94\uAC00\uC138(SOR/2025-267) \uB300\uC0C1 \uC138\uBC88 \uC544\uB2D8."
      },
      "source": {
        "title": "CBSA Customs Tariff T2026-3 (read 2026-12-06), Ch.84",
        "url": "https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/2026/html/03/ch84-eng.html"
      }
    },
    "JP": {
      "mfn": 0,
      "pref": 0,
      "prefName": "RCEP",
      "note": {
        "en": "8414.10.000: free (Korea RCEP column also free).",
        "ko": "8414.10.000: \uBB34\uC138 (RCEP \uD55C\uAD6D\uB3C4 \uBB34\uC138)"
      },
      "source": {
        "title": "Japan Customs: Tariff Schedule as of 2026-12-03, Ch.84",
        "url": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_84.htm"
      }
    },
    "TH": {
      "mfn": 0,
      "pref": 0,
      "prefName": "ASEAN\u2013Korea FTA",
      "note": {
        "en": "8414.10.00: free.",
        "ko": "8414.10.00: \uBB34\uC138"
      },
      "source": {
        "title": "Thai Customs Integrated Tariff Database 8414.10.00 (2026-12-06; block 000 = MoF notice s.12, AK1 = ASEAN\u2013Korea)",
        "url": "http://itd.customs.go.th/igtf/viewerImportTariff.do"
      }
    },
    "MX": {
      "mfn": 0,
      "note": {
        "en": "8414.10.06: exempt. Mexico has no FTA with Korea, so the general LIGIE rate applies.",
        "ko": "8414.10.06: \uBA74\uC138. \uBA55\uC2DC\uCF54\uB294 \uD55C\uAD6D\uACFC FTA\uAC00 \uC5C6\uC5B4 \uC77C\uBC18 \uC138\uC728\uC774 \uBD99\uC2B5\uB2C8\uB2E4."
      },
      "source": {
        "title": "DOF 2022-06-07: LIGIE (Tarifa); all 17 later LIGIE decrees to DOF 2026-12-04 checked (none changes this fraction)",
        "url": "https://dof.gob.mx/2022/SEECO/SEECO_070622.pdf"
      },
      "pref": null,
      "prefName": null
    },
    "CN": {
      "mfn": 8,
      "pref": 0,
      "prefName": "China\u2013Korea FTA",
      "note": {
        "en": "China line 8414.1000. MFN 8%, China\u2013Korea FTA 0% (RCEP Korea 4%). Vacuum pumps mainly for semiconductor or flat-panel manufacture have a 0% provisional rate. Import VAT 13%.",
        "ko": "\uC911\uAD6D \uC138\uBC88 8414.1000. \uC77C\uBC18 8%, \uD55C-\uC911 FTA 0% (RCEP \uD55C\uAD6D 4%). \uBC18\uB3C4\uCCB4\xB7\uD3C9\uD310 \uB514\uC2A4\uD50C\uB808\uC774 \uC81C\uC870\uC6A9 \uC9C4\uACF5 \uD38C\uD504\uB294 \uC7A0\uC815\uC138\uC728 0%. \uC218\uC785 \uBD80\uAC00\uC138 13%"
      },
      "source": {
        "title": "\u4E2D\u56FD \u8D22\u653F\u90E8 \u8FDB\u51FA\u53E3\u7A0E\u5219(2026) \xB7 2026\u5E74\u5173\u7A0E\u8C03\u6574\u65B9\u6848 \u9644\u4EF61\xB76 (\u7A0E\u59D4\u4F1A\u516C\u544A2025\u5E74\u7B2C11\u53F7)",
        "url": "https://gss.mof.gov.cn/gzdt/zhengcefabu/202512/t20251231_3981044.htm"
      }
    },
    "TW": {
      "mfn": 3,
      "note": {
        "en": "CCC 8414.10.90.00-3, Column 1 3% (Korea has no FTA with Taiwan). Vacuum pumps mainly for semiconductor/flat-panel manufacture (8414.10.10.00-0) are 0%. No Taiwan anti-dumping duty on this Korean product. Trade promotion fee 0.04%, business tax 5%.",
        "ko": "CCC 8414.10.90.00-3, \uC81C1\uB780 3% (\uD55C\uAD6D-\uB300\uB9CC FTA \uC5C6\uC74C). \uBC18\uB3C4\uCCB4\xB7\uD3C9\uD310 \uB514\uC2A4\uD50C\uB808\uC774 \uC81C\uC870\uC6A9(8414.10.10.00-0)\uC740 0%. \uB300\uB9CC\uC758 \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uCD94\uC9C4\uBB34\uC5ED\uC11C\uBE44\uC2A4\uBE44 0.04%, \uC601\uC5C5\uC138 5%"
      },
      "source": {
        "title": "\u8CA1\u653F\u90E8\u95DC\u52D9\u7F72 \u6D77\u95DC\u9032\u53E3\u7A05\u5247 112\u5E74\u7248\u5408\u8A02\u672C + \u4FEE\u6B63 112.11.29\xB7113.8.14\xB7114.6.4\xB7115.1.28 (checked 2026-12-06)",
        "url": "https://law-out.mof.gov.tw/LawContent.aspx?id=FL006328"
      },
      "pref": null,
      "prefName": null
    },
    "IN": {
      "mfn": 7.5,
      "pref": 5,
      "prefName": "India\u2013Korea CEPA",
      "extra": [
        {
          "id": "sws",
          "ofDuty": 10,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Social Welfare Surcharge (10% of the duty paid)",
            "ko": "\uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138 (\uB0B8 \uAE30\uBCF8\uAD00\uC138\uC758 10%)"
          },
          "source": {
            "title": "CBIC Customs Tariff 8414 10 10 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
            "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
          }
        }
      ],
      "note": {
        "en": "8414 10 10 (flow over 5 m\xB3/h): basic duty 7.5%. India\u2013Korea CEPA 5% with certificate of origin; Social Welfare Surcharge 10% of the duty paid. IGST 18% on value + duties (input credit for registered buyers).",
        "ko": "8414 10 10 (flow over 5 m\xB3/h): \uAE30\uBCF8\uAD00\uC138 7.5%. \uD55C-\uC778\uB3C4 CEPA 5% (\uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C \uD544\uC694). \uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138\uB294 \uB0B8 \uAD00\uC138\uC758 10%. IGST 18%(\uACFC\uC138\uAC00\uACA9+\uAD00\uC138, \uB4F1\uB85D \uC0AC\uC5C5\uC790\uB294 \uACF5\uC81C)."
      },
      "source": {
        "title": "CBIC Customs Tariff 8414 10 10 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
        "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
      }
    },
    "VN": {
      "mfn": 10,
      "pref": 0,
      "prefName": "Korea\u2013Vietnam FTA",
      "note": {
        "en": "Line 8414.10.00 (vacuum pumps; no separate 8-digit split). 2026 rates for Korean origin: Korea\u2013Vietnam FTA 0% (ASEAN\u2013Korea FTA 0%, RCEP 0%). VAT 8% until 2026-12-31 (Decree 174/2025), 10% from 2027. No Vietnamese anti-dumping or safeguard measure on this product from Korea (trav.gov.vn case list, 2026-12-06).",
        "ko": "\uC9C4\uACF5 \uD38C\uD504\uB294 8414.10.00 \uD558\uB098. 2026\uB144 \uD55C\uAD6D\uC0B0: \uD55C-\uBCA0\uD2B8\uB0A8 FTA 0% (\uD55C-\uC544\uC138\uC548 0%, RCEP 0%). \uBD80\uAC00\uC138\uB294 2026-12-31\uAE4C\uC9C0 8%(\uC2DC\uD589\uB839 174/2025), 2027\uB144\uBD80\uD130 10%. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C"
      },
      "source": {
        "title": "Ngh\u1ECB \u0111\u1ECBnh 26/2023/N\u0110-CP Ph\u1EE5 l\u1EE5c II 8414.10.00 (amendments 144/2024, 73/2025, 108/2025, 199/2025 checked: line not amended) \xB7 VKFTA Ngh\u1ECB \u0111\u1ECBnh 125/2022/N\u0110-CP \xB7 AKFTA/RCEP-Korea 2026 via MOIT VNTR (2026-12-06)",
        "url": "https://vntr.moit.gov.vn/search?t=good&id=84141000&v=84141000&country%5B%5D=66"
      }
    },
    "ID": {
      "mfn": 5,
      "pref": 0,
      "prefName": "IK-CEPA",
      "note": {
        "en": "8414.10.00: MFN 5%. IK-CEPA 0%, AKFTA 0%, RCEP 0% (2026). VAT 12% on 11/12 of value = 11% effective. No anti-dumping or safeguard duty. No border import restriction listed.",
        "ko": "8414.10.00: \uC77C\uBC18 5%. IK-CEPA 0%, \uD55C-\uC544\uC138\uC548 0%, RCEP 0% (2026\uB144). \uBD80\uAC00\uC138 12% \xD7 11/12 = \uC2E4\uD6A8 11%. \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C. \uD1B5\uAD00 \uADDC\uC81C \uC5C6\uC74C."
      },
      "source": {
        "title": "INSW detail-komoditas 8414.10.00 (MFN PMK 50/2026; IK-CEPA PMK 227/2022; AKFTA PMK 45/2022 jo. 152/2023; RCEP-Korea PMK 223/2022 jo. 37/2023; checked 2026-12-06)",
        "url": "https://www.insw.go.id/intr"
      }
    },
    "SA": {
      "mfn": 15,
      "note": {
        "en": "841410009999: duty 15%. No FTA in force with Korea. VAT 15% on value + duty. ZATCA lists a SABER certificate of conformity for this line. No GCC or Saudi anti-dumping measure on this Korean product. Large or bellows-sealed scroll vacuum pumps (841410000001/2) are under nuclear control.",
        "ko": "841410009999: \uAD00\uC138 15%. \uD55C\uAD6D\uACFC \uBC1C\uD6A8\uB41C FTA \uC5C6\uC74C. \uBD80\uAC00\uC138 15% (\uACFC\uC138\uAC00\uACA9+\uAD00\uC138). SABER \uC801\uD569\uC131 \uC778\uC99D\uC11C \uD544\uC694. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC870\uCE58 \uC5C6\uC74C. \uB300\uD615\xB7\uBCA8\uB85C\uC6B0\uC988 \uC2E4 \uC2A4\uD06C\uB864 \uC9C4\uACF5 \uD38C\uD504(841410000001/2)\uB294 \uC6D0\uC790\uB825 \uD1B5\uC81C \uB300\uC0C1"
      },
      "source": {
        "title": "ZATCA Integrated Customs Tariff 841410009999 (checked 2026-12-06)",
        "url": "https://eservices.zatca.gov.sa/sites/sc/en/tariff/Pages/TariffPages/TariffSearch.aspx"
      },
      "pref": null,
      "prefName": null
    }
  },
  "7307.23": {
    "US": {
      "mfn": 5,
      "pref": 0,
      "prefName": "KORUS",
      "extra": [
        {
          "id": "s232ia",
          "rate": 50,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Section 232 Annex I-A (9903.82.02): +50% of full value",
            "ko": "232\uC870 Annex I-A (9903.82.02): \uBB3C\uD488 \uC804\uCCB4 \uAC00\uACA9\uC758 50% \uCD94\uAC00"
          },
          "source": {
            "title": "Proclamation 11021 (FR 2026-06960), Annex I-A/I-B/III",
            "url": "https://www.govinfo.gov/content/pkg/FR-2026-04-09/pdf/2026-06960.pdf"
          }
        }
      ],
      "note": {
        "en": "7307.23.00 is on Annex I-A (chapter 73, no weight test): 50% of full value on top of KORUS 0%, 301 waived; the old Korean stainless butt-weld fittings AD order is not among current Korean orders, and the forged steel fittings order A-580-904 excludes stainless. Pending: USTR proposed a Section 301 excess-capacity duty on Korea on 2026-12-03 (comments to 2027-01-05). Not in force; 232 goods would be exempt.",
        "ko": "7307.23.00\uC740 Annex I-A \uB300\uC0C1(73\uB958\uB77C \uBB34\uAC8C \uAE30\uC900 \uC5C6\uC74C): KORUS 0%\uC640 \uBCC4\uB3C4\uB85C \uBB3C\uD488 \uC804\uCCB4 \uAC00\uACA9\uC758 50%, 301\uC870\uB294 \uBA74\uC81C. \uD55C\uAD6D\uC0B0 \uC2A4\uD14C\uC778\uB9AC\uC2A4 \uB9DE\uB300\uAE30\uC6A9\uC811 \uC774\uC74C\uC1E0 \uBC18\uB364\uD551\uC740 \uD604\uC7AC \uC5C6\uACE0, \uB2E8\uC870 \uD53C\uD305 \uBC18\uB364\uD551(A-580-904)\uC740 \uC2A4\uD14C\uC778\uB9AC\uC2A4 \uC81C\uC678. \uB300\uAE30 \uC911: 2026-12-03 \uBBF8\uAD6D\uC774 \uD55C\uAD6D\uC0B0\uC5D0 \uACFC\uC789\uC0DD\uC0B0 301\uC870 \uAD00\uC138\uB97C \uC81C\uC548\uD588\uC2B5\uB2C8\uB2E4(\uC758\uACAC 2027-01-05\uAE4C\uC9C0). \uC544\uC9C1 \uC2DC\uD589 \uC804\uC774\uBA70 232 \uB300\uC0C1\uC740 \uC81C\uC678\uC548\uC785\uB2C8\uB2E4."
      },
      "source": {
        "title": "USITC HTS 7307.23.00 (HTSUS 2026 Rev.23)",
        "url": "https://hts.usitc.gov/search?query=7307.23.00"
      }
    },
    "DE": {
      "mfn": 3.7,
      "pref": 0,
      "prefName": "EU\u2013Korea FTA",
      "alerts": [
        {
          "id": "cbam",
          "name": {
            "en": "CBAM applies (iron & steel, heading 7307)",
            "ko": "CBAM \uB300\uC0C1 (\uCCA0\uAC15, 7307 \uC804\uCCB4)"
          },
          "text": {
            "en": "EU importers report embedded emissions for 2026 imports and must surrender CBAM certificates for them by 2027-09-30 (certificate sales start 2027-02-01). Importers under 50 t/year are exempt.",
            "ko": "EU \uC218\uC785\uC790\uAC00 2026\uB144 \uC218\uC785\uBD84\uC758 \uB0B4\uC7AC \uBC30\uCD9C\uB7C9\uC744 \uC2E0\uACE0\uD558\uACE0 2027-09-30\uAE4C\uC9C0 CBAM \uC778\uC99D\uC11C\uB97C \uC81C\uCD9C\uD574\uC57C \uD569\uB2C8\uB2E4 (\uC778\uC99D\uC11C \uD310\uB9E4\uB294 2027-02-01\uBD80\uD130). \uC5F0 50\uD1A4 \uC774\uD558 \uC218\uC785\uC790\uB294 \uBA74\uC81C"
          },
          "source": {
            "title": "Regulation (EU) 2023/956 (CBAM), consolidated 2025-10-20, Annex I",
            "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02023R0956-20251020"
          }
        }
      ],
      "note": {
        "en": "304/316 elbows up to 406.4 mm OD: 7307 23 10 55. TARIC shows no anti-dumping on Korean origin. FTA 0%.",
        "ko": "304/316 \uC5D8\uBCF4(\uC678\uACBD 406.4mm \uC774\uD558) 7307 23 10 55. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. FTA 0%"
      },
      "source": {
        "title": "EU TARIC / Access2Markets 7307231055 origin KR (2026-12-06)",
        "url": "https://ec.europa.eu/taxation_customs/dds2/taric/measures.jsp?Lang=en&SimDate=20261206&Area=KR&Taric=7307231055&LangDescr=en"
      }
    },
    "GB": {
      "mfn": 0,
      "pref": 0,
      "prefName": "UK\u2013Korea FTA",
      "alerts": [
        {
          "id": "uk-cbam",
          "name": {
            "en": "UK CBAM from 2027-01-01 (iron & steel, heading 7307)",
            "ko": "\uC601\uAD6D CBAM 2027-01-01 \uC2DC\uC791 (\uCCA0\uAC15, 7307)"
          },
          "text": {
            "en": "Heading 7307 is in scope of UK CBAM. From 2027-01-01 UK importers must keep emissions records; registration opens 2028-01-01. No CBAM charge in 2026.",
            "ko": "7307\uC740 \uC601\uAD6D CBAM \uB300\uC0C1\uC785\uB2C8\uB2E4. 2027-01-01\uBD80\uD130 \uC601\uAD6D \uC218\uC785\uC790\uAC00 \uBC30\uCD9C \uAE30\uB85D\uC744 \uBCF4\uAD00\uD574\uC57C \uD558\uACE0, \uB4F1\uB85D\uC740 2028-01-01\uBD80\uD130. 2026\uB144\uC5D0\uB294 \uBD80\uB2F4 \uC5C6\uC74C."
          },
          "source": {
            "title": "GOV.UK: Check which goods are in scope of CBAM \u2013 iron and steel sector; Check if you'll need to register (updated 2026-11-10)",
            "url": "https://www.gov.uk/government/publications/check-which-goods-are-in-scope-of-carbon-border-adjustment-mechanism-cbam/goods-within-the-iron-and-steel-sector"
          }
        }
      ],
      "note": {
        "en": "Line 7307231055. UK duty is 0% for all origins. No UK trade remedy on this line.",
        "ko": "\uC138\uBC88 7307231055. \uC601\uAD6D \uAD00\uC138\uB294 \uBAA8\uB4E0 \uB098\uB77C 0%. \uC774 \uC138\uBC88\uC5D0 \uC601\uAD6D \uBB34\uC5ED\uAD6C\uC81C \uC870\uCE58 \uC5C6\uC74C"
      },
      "source": {
        "title": "UK Trade Tariff 7307231055 (2026-12-06)",
        "url": "https://www.trade-tariff.service.gov.uk/commodities/7307231055"
      }
    },
    "TR": {
      "mfn": 3.7,
      "pref": 0,
      "prefName": "Korea\u2013T\xFCrkiye FTA",
      "alerts": [
        {
          "id": "tr-igv",
          "name": {
            "en": "Additional duty (\u0130GV): 0% with Korean origin proof, 10% without",
            "ko": "\uCD94\uAC00 \uAD00\uC138(\u0130GV): \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59 \uC2DC 0%, \uC5C6\uC73C\uBA74 10%"
          },
          "text": {
            "en": "Korean-origin goods pay no \u0130GV. Without Korean preferential origin proof (e.g. shipped via the EU on an A.TR) the non-preferential \u0130GV of 10% applies.",
            "ko": "\uD55C\uAD6D\uC0B0\uC740 \u0130GV\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59 \uC5C6\uC774 \uB4E4\uC5B4\uAC00\uBA74(EU\uB97C \uAC70\uCCD0 A.TR\uB85C \uB4E4\uC5B4\uAC00\uB294 \uACBD\uC6B0 \uB4F1) \uC77C\uBC18\uAD6D \u0130GV 10%\uAC00 \uBD99\uC2B5\uB2C8\uB2E4."
          },
          "source": {
            "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
            "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
          }
        }
      ],
      "note": {
        "en": "GT\u0130P 7307.23.10.00.00. Elbows and bends .10.00; tees and other butt-welding fittings .90.00, same rates. No anti-dumping on Korean fittings.",
        "ko": "GT\u0130P 7307.23.10.00.00. \uC5D8\uBCF4\xB7\uBCA4\uB4DC\uB294 .10.00, \uD2F0 \uB4F1\uC740 .90.00(\uC138\uC728 \uAC19\uC74C). \uD55C\uAD6D\uC0B0 \uAD00\uC774\uC74C\uC1E0 \uBC18\uB364\uD551 \uC5C6\uC74C"
      },
      "source": {
        "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
        "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
      }
    },
    "CA": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Canada\u2013Korea FTA",
      "note": {
        "en": "7307.23.00: MFN free, CKFTA free. Not listed in the steel-derivative surtax order SOR/2025-267.",
        "ko": "7307.23.00: MFN \uBB34\uC138, \uD55C-\uCE90\uB098\uB2E4 FTA \uBB34\uC138. \uCCA0\uAC15 \uD30C\uC0DD\uD488 \uCD94\uAC00\uC138(SOR/2025-267) \uB300\uC0C1 \uC138\uBC88 \uC544\uB2D8."
      },
      "source": {
        "title": "CBSA Customs Tariff T2026-3 (read 2026-12-06), Ch.73",
        "url": "https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/2026/html/03/ch73-eng.html"
      }
    },
    "JP": {
      "mfn": 0,
      "pref": 0,
      "prefName": "RCEP",
      "note": {
        "en": "7307.23.000: free (Korea RCEP column also free).",
        "ko": "7307.23.000: \uBB34\uC138 (RCEP \uD55C\uAD6D\uB3C4 \uBB34\uC138)"
      },
      "source": {
        "title": "Japan Customs: Tariff Schedule as of 2026-12-03, Ch.73",
        "url": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_73.htm"
      }
    },
    "TH": {
      "mfn": 10,
      "pref": 0,
      "prefName": "ASEAN\u2013Korea FTA",
      "note": {
        "en": "7307.23.10: inside diameter under 15 cm (7307.23.90 for larger).",
        "ko": "7307.23.10: \uC548\uC9C0\uB984 15cm \uBBF8\uB9CC (\uADF8 \uC774\uC0C1\uC740 .90)"
      },
      "source": {
        "title": "Thai Customs Integrated Tariff Database 7307.23.10 (2026-12-06; block 000 = MoF notice s.12, AK1 = ASEAN\u2013Korea)",
        "url": "http://itd.customs.go.th/igtf/viewerImportTariff.do"
      }
    },
    "MX": {
      "mfn": 35,
      "note": {
        "en": "7307.23.99 (stainless butt-weld fittings other than unthreaded sleeves): exempt in LIGIE 2022, then 15% (DOF 2022-11-18), 25% (2023-08-15), 35% (2024-04-22), re-set at 35% by DOF 2026-04-23. Mexico has no FTA with Korea, so the general LIGIE rate applies.",
        "ko": "7307.23.99 (\uC2A4\uD14C\uC778\uB9AC\uC2A4 \uB9DE\uB300\uAE30 \uC6A9\uC811 \uC774\uC74C\uC1E0): \uBA74\uC138 \u2192 15% \u2192 25% \u2192 35% \u2192 2026-04-23 \uACE0\uC2DC\uB85C 35% \uC720\uC9C0. \uBA55\uC2DC\uCF54\uB294 \uD55C\uAD6D\uACFC FTA\uAC00 \uC5C6\uC5B4 \uC77C\uBC18 \uC138\uC728\uC774 \uBD99\uC2B5\uB2C8\uB2E4."
      },
      "source": {
        "title": "DOF 2026-04-23 decree (5785818) amending the LIGIE Tarifa",
        "url": "https://dof.gob.mx/nota_detalle.php?codigo=5785818&fecha=23/04/2026"
      },
      "pref": null,
      "prefName": null
    },
    "CN": {
      "mfn": 8,
      "pref": 0,
      "prefName": "China\u2013Korea FTA",
      "note": {
        "en": "China line 7307.2300. MFN 8%, China\u2013Korea FTA 0% (RCEP Korea 0%). China's anti-dumping duty on Korean stainless steel covers billets and hot-rolled plate/coil, not fittings. Import VAT 13%.",
        "ko": "\uC911\uAD6D \uC138\uBC88 7307.2300. \uC77C\uBC18 8%, \uD55C-\uC911 FTA 0% (RCEP \uD55C\uAD6D 0%). \uC911\uAD6D\uC758 \uD55C\uAD6D\uC0B0 \uC2A4\uD14C\uC778\uB9AC\uC2A4 \uBC18\uB364\uD551\uC740 \uBE4C\uB9BF\xB7\uC5F4\uC5F0 \uD310\uC7AC \uB300\uC0C1\uC774\uB77C \uC774\uC74C\uC1E0\uB294 \uD574\uB2F9 \uC5C6\uC74C. \uC218\uC785 \uBD80\uAC00\uC138 13%"
      },
      "source": {
        "title": "\u4E2D\u56FD \u8D22\u653F\u90E8 \u8FDB\u51FA\u53E3\u7A0E\u5219(2026) \xB7 2026\u5E74\u5173\u7A0E\u8C03\u6574\u65B9\u6848 \u9644\u4EF61\xB76 (\u7A0E\u59D4\u4F1A\u516C\u544A2025\u5E74\u7B2C11\u53F7)",
        "url": "https://gss.mof.gov.cn/gzdt/zhengcefabu/202512/t20251231_3981044.htm"
      }
    },
    "TW": {
      "mfn": 10,
      "note": {
        "en": "CCC 7307.23.00.00-9, Column 1 10% (Korea has no FTA with Taiwan). Taiwan's anti-dumping duties on Korean stainless cover cold-rolled 300-series flat products, not fittings. No Taiwan anti-dumping duty on this Korean product. Trade promotion fee 0.04%, business tax 5%.",
        "ko": "CCC 7307.23.00.00-9, \uC81C1\uB780 10% (\uD55C\uAD6D-\uB300\uB9CC FTA \uC5C6\uC74C). \uB300\uB9CC\uC758 \uD55C\uAD6D\uC0B0 \uC2A4\uD14C\uC778\uB9AC\uC2A4 \uBC18\uB364\uD551\uC740 300\uACC4 \uB0C9\uC5F0 \uD310\uC7AC \uB300\uC0C1\uC774\uB77C \uC774\uC74C\uC1E0\uB294 \uD574\uB2F9 \uC5C6\uC74C. \uB300\uB9CC\uC758 \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uCD94\uC9C4\uBB34\uC5ED\uC11C\uBE44\uC2A4\uBE44 0.04%, \uC601\uC5C5\uC138 5%"
      },
      "source": {
        "title": "\u8CA1\u653F\u90E8\u95DC\u52D9\u7F72 \u6D77\u95DC\u9032\u53E3\u7A05\u5247 112\u5E74\u7248\u5408\u8A02\u672C + \u4FEE\u6B63 112.11.29\xB7113.8.14\xB7114.6.4\xB7115.1.28 (checked 2026-12-06)",
        "url": "https://law-out.mof.gov.tw/LawContent.aspx?id=FL006328"
      },
      "pref": null,
      "prefName": null
    },
    "IN": {
      "mfn": 10,
      "pref": 0,
      "prefName": "India\u2013Korea CEPA",
      "extra": [
        {
          "id": "sws",
          "ofDuty": 10,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Social Welfare Surcharge (10% of the duty paid)",
            "ko": "\uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138 (\uB0B8 \uAE30\uBCF8\uAD00\uC138\uC758 10%)"
          },
          "source": {
            "title": "CBIC Customs Tariff 7307 23 00 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
            "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
          }
        }
      ],
      "note": {
        "en": "7307 23 00: tariff 15%, applied 10% under Notfn 45/2025-Customs. India\u2013Korea CEPA 0% with an institution-issued certificate of origin, so the Social Welfare Surcharge is also 0. IGST 18% on value + duties (input credit for registered buyers).",
        "ko": "7307 23 00: \uAD00\uC138\uD45C 15%, \uC2E4\uD6A8\uC138\uC728 \uACE0\uC2DC 45/2025\uB85C 10%. \uD55C-\uC778\uB3C4 CEPA 0% (\uAE30\uAD00 \uBC1C\uAE09 \uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C \uD544\uC694)\uB77C \uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138\uB3C4 0. IGST 18%(\uACFC\uC138\uAC00\uACA9+\uAD00\uC138, \uB4F1\uB85D \uC0AC\uC5C5\uC790\uB294 \uACF5\uC81C)."
      },
      "source": {
        "title": "CBIC Customs Tariff 7307 23 00 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
        "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
      }
    },
    "VN": {
      "mfn": 5,
      "pref": 0,
      "prefName": "Korea\u2013Vietnam FTA",
      "note": {
        "en": "Line 7307.23.10 (inside diameter under 15 cm); 15 cm or more \u2192 7307.23.90, same rates. VAT 10%: Decree 174/2025 Appendix I lists 7307.21\u20137307.99 (non-cast steel fittings) among goods excluded from the 8% cut. 2026 rates for Korean origin: Korea\u2013Vietnam FTA 0% (ASEAN\u2013Korea FTA 0%, RCEP 0%). No Vietnamese anti-dumping or safeguard measure on this product from Korea (trav.gov.vn case list, 2026-12-06).",
        "ko": "\uC548\uC9C0\uB984 15cm \uBBF8\uB9CC 7307.23.10, \uC774\uC0C1 7307.23.90(\uC138\uC728 \uAC19\uC74C). \uBD80\uAC00\uC138 10%: \uC2DC\uD589\uB839 174/2025 \uBD80\uC18D\uC11C I\uC774 7307.21~7307.99\uB97C 8% \uAC10\uBA74 \uC81C\uC678\uB85C \uC801\uC74C. 2026\uB144 \uD55C\uAD6D\uC0B0: \uD55C-\uBCA0\uD2B8\uB0A8 FTA 0% (\uD55C-\uC544\uC138\uC548 0%, RCEP 0%). \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C"
      },
      "source": {
        "title": "Ngh\u1ECB \u0111\u1ECBnh 26/2023/N\u0110-CP Ph\u1EE5 l\u1EE5c II 7307.23.10 (amendments 144/2024, 73/2025, 108/2025, 199/2025 checked: line not amended) \xB7 VKFTA Ngh\u1ECB \u0111\u1ECBnh 125/2022/N\u0110-CP \xB7 AKFTA/RCEP-Korea 2026 via MOIT VNTR (2026-12-06)",
        "url": "https://vntr.moit.gov.vn/search?t=good&id=73072310&v=73072310&country%5B%5D=66"
      },
      "vat": 10,
      "vatSource": {
        "title": "Ngh\u1ECB \u0111\u1ECBnh 174/2025/N\u0110-CP Ph\u1EE5 l\u1EE5c I (VCPA 2410073, HS 7307.21\u20137307.99): excluded from the 8% VAT cut",
        "url": "https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/7/174nd.signed.pdf"
      }
    },
    "ID": {
      "mfn": 5,
      "pref": 0,
      "prefName": "IK-CEPA",
      "alerts": [
        {
          "id": "id-steel-pi-ls",
          "name": {
            "en": "Steel import approval (PI) + surveyor report (LS)",
            "ko": "\uCCA0\uAC15 \uC218\uC785 \uC2B9\uC778(PI)\xB7\uC120\uC801 \uC804 \uAC80\uC0AC(LS)"
          },
          "text": {
            "en": 'INSW lists PI and LS for "iron or steel, alloy steel and derived products" on BC 2.0 imports (Permendag 16/2025 as amended by 18/2026, and 22/2025). The Indonesian importer needs the PI before shipping; a surveyor inspects at origin.',
            "ko": 'INSW\uC5D0 \uC77C\uBC18 \uC218\uC785(BC 2.0) \uC2DC "\uCCA0\uAC15\xB7\uD569\uAE08\uAC15 \uBC0F \uADF8 \uC81C\uD488" \uC218\uC785 \uC2B9\uC778(PI)\uACFC \uAC80\uC0AC \uBCF4\uACE0\uC11C(LS)\uAC00 \uAC78\uB824 \uC788\uC2B5\uB2C8\uB2E4 (Permendag 16/2025, 18/2026 \uAC1C\uC815, 22/2025). \uC778\uB3C4\uB124\uC2DC\uC544 \uC218\uC785\uC790\uAC00 \uC120\uC801 \uC804\uC5D0 PI\uB97C \uBC1B\uC544\uC57C \uD558\uACE0, \uC120\uC801 \uC804 \uAC80\uC0AC\uAE30\uAD00\uC774 \uD55C\uAD6D\uC5D0\uC11C \uAC80\uC0AC\uD569\uB2C8\uB2E4.'
          },
          "source": {
            "title": "INSW 7307.23.10/.90: Lartas Border, BC 2.0",
            "url": "https://www.insw.go.id/intr"
          }
        }
      ],
      "note": {
        "en": "7307.23.10 / .90: MFN 5%. IK-CEPA 0%, AKFTA 0%, RCEP 2% (2026). VAT 12% on 11/12 of value = 11% effective. No anti-dumping or safeguard duty. Inside diameter under 15 cm: .10, larger: .90, same rates.",
        "ko": "7307.23.10 / .90: \uC77C\uBC18 5%. IK-CEPA 0%, \uD55C-\uC544\uC138\uC548 0%, RCEP 2% (2026\uB144). \uBD80\uAC00\uC138 12% \xD7 11/12 = \uC2E4\uD6A8 11%. \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C. \uC548\uC9C0\uB984 15cm \uBBF8\uB9CC .10, \uC774\uC0C1 .90, \uC138\uC728 \uAC19\uC74C"
      },
      "source": {
        "title": "INSW detail-komoditas 7307.23.10 / .90 (MFN PMK 50/2026; IK-CEPA PMK 227/2022; AKFTA PMK 45/2022 jo. 152/2023; RCEP-Korea PMK 223/2022 jo. 37/2023; checked 2026-12-06)",
        "url": "https://www.insw.go.id/intr"
      }
    },
    "SA": {
      "mfn": 15,
      "note": {
        "en": "730723000000: duty 15%. No FTA in force with Korea. VAT 15% on value + duty. ZATCA lists a SABER certificate of conformity for this line. No GCC or Saudi anti-dumping measure on this Korean product.",
        "ko": "730723000000: \uAD00\uC138 15%. \uD55C\uAD6D\uACFC \uBC1C\uD6A8\uB41C FTA \uC5C6\uC74C. \uBD80\uAC00\uC138 15% (\uACFC\uC138\uAC00\uACA9+\uAD00\uC138). SABER \uC801\uD569\uC131 \uC778\uC99D\uC11C \uD544\uC694. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC870\uCE58 \uC5C6\uC74C."
      },
      "source": {
        "title": "ZATCA Integrated Customs Tariff 730723000000 (checked 2026-12-06)",
        "url": "https://eservices.zatca.gov.sa/sites/sc/en/tariff/Pages/TariffPages/TariffSearch.aspx"
      },
      "pref": null,
      "prefName": null
    }
  },
  "7307.29": {
    "US": {
      "mfn": 5,
      "pref": 0,
      "prefName": "KORUS",
      "extra": [
        {
          "id": "s232ia",
          "rate": 50,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Section 232 Annex I-A (9903.82.02): +50% of full value",
            "ko": "232\uC870 Annex I-A (9903.82.02): \uBB3C\uD488 \uC804\uCCB4 \uAC00\uACA9\uC758 50% \uCD94\uAC00"
          },
          "source": {
            "title": "Proclamation 11021 (FR 2026-06960), Annex I-A/I-B/III",
            "url": "https://www.govinfo.gov/content/pkg/FR-2026-04-09/pdf/2026-06960.pdf"
          }
        }
      ],
      "note": {
        "en": "7307.29.00 is on Annex I-A (chapter 73, no weight test): 50% of full value on top of KORUS 0%, 301 waived; the forged steel fittings AD order A-580-904 covers carbon/alloy steel only and excludes stainless. Pending: USTR proposed a Section 301 excess-capacity duty on Korea on 2026-12-03 (comments to 2027-01-05). Not in force; 232 goods would be exempt.",
        "ko": "7307.29.00\uC740 Annex I-A \uB300\uC0C1(73\uB958\uB77C \uBB34\uAC8C \uAE30\uC900 \uC5C6\uC74C): KORUS 0%\uC640 \uBCC4\uB3C4\uB85C \uBB3C\uD488 \uC804\uCCB4 \uAC00\uACA9\uC758 50%, 301\uC870\uB294 \uBA74\uC81C. \uB2E8\uC870 \uD53C\uD305 \uBC18\uB364\uD551(A-580-904)\uC740 \uD0C4\uC18C\xB7\uD569\uAE08\uAC15\uB9CC\uC774\uACE0 \uC2A4\uD14C\uC778\uB9AC\uC2A4\uB294 \uC81C\uC678. \uB300\uAE30 \uC911: 2026-12-03 \uBBF8\uAD6D\uC774 \uD55C\uAD6D\uC0B0\uC5D0 \uACFC\uC789\uC0DD\uC0B0 301\uC870 \uAD00\uC138\uB97C \uC81C\uC548\uD588\uC2B5\uB2C8\uB2E4(\uC758\uACAC 2027-01-05\uAE4C\uC9C0). \uC544\uC9C1 \uC2DC\uD589 \uC804\uC774\uBA70 232 \uB300\uC0C1\uC740 \uC81C\uC678\uC548\uC785\uB2C8\uB2E4."
      },
      "source": {
        "title": "USITC HTS 7307.29.00 (HTSUS 2026 Rev.23)",
        "url": "https://hts.usitc.gov/search?query=7307.29.00"
      }
    },
    "DE": {
      "mfn": 3.7,
      "pref": 0,
      "prefName": "EU\u2013Korea FTA",
      "alerts": [
        {
          "id": "cbam",
          "name": {
            "en": "CBAM applies (iron & steel, heading 7307)",
            "ko": "CBAM \uB300\uC0C1 (\uCCA0\uAC15, 7307 \uC804\uCCB4)"
          },
          "text": {
            "en": "EU importers report embedded emissions for 2026 imports and must surrender CBAM certificates for them by 2027-09-30 (certificate sales start 2027-02-01). Importers under 50 t/year are exempt.",
            "ko": "EU \uC218\uC785\uC790\uAC00 2026\uB144 \uC218\uC785\uBD84\uC758 \uB0B4\uC7AC \uBC30\uCD9C\uB7C9\uC744 \uC2E0\uACE0\uD558\uACE0 2027-09-30\uAE4C\uC9C0 CBAM \uC778\uC99D\uC11C\uB97C \uC81C\uCD9C\uD574\uC57C \uD569\uB2C8\uB2E4 (\uC778\uC99D\uC11C \uD310\uB9E4\uB294 2027-02-01\uBD80\uD130). \uC5F0 50\uD1A4 \uC774\uD558 \uC218\uC785\uC790\uB294 \uBA74\uC81C"
          },
          "source": {
            "title": "Regulation (EU) 2023/956 (CBAM), consolidated 2025-10-20, Annex I",
            "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02023R0956-20251020"
          }
        }
      ],
      "note": {
        "en": "Compression fittings with threaded nuts: 7307 29 10 90 (7307 29 80 90 same rate). FTA 0%.",
        "ko": "\uB098\uC0AC\uC2DD \uC555\uCD95 \uD53C\uD305 7307 29 10 90(7307 29 80 90\uB3C4 \uC138\uC728 \uAC19\uC74C). FTA 0%"
      },
      "source": {
        "title": "EU TARIC / Access2Markets 7307291090 origin KR (2026-12-06)",
        "url": "https://ec.europa.eu/taxation_customs/dds2/taric/measures.jsp?Lang=en&SimDate=20261206&Area=KR&Taric=7307291090&LangDescr=en"
      }
    },
    "GB": {
      "mfn": 0,
      "pref": 0,
      "prefName": "UK\u2013Korea FTA",
      "alerts": [
        {
          "id": "uk-cbam",
          "name": {
            "en": "UK CBAM from 2027-01-01 (iron & steel, heading 7307)",
            "ko": "\uC601\uAD6D CBAM 2027-01-01 \uC2DC\uC791 (\uCCA0\uAC15, 7307)"
          },
          "text": {
            "en": "Heading 7307 is in scope of UK CBAM. From 2027-01-01 UK importers must keep emissions records; registration opens 2028-01-01. No CBAM charge in 2026.",
            "ko": "7307\uC740 \uC601\uAD6D CBAM \uB300\uC0C1\uC785\uB2C8\uB2E4. 2027-01-01\uBD80\uD130 \uC601\uAD6D \uC218\uC785\uC790\uAC00 \uBC30\uCD9C \uAE30\uB85D\uC744 \uBCF4\uAD00\uD574\uC57C \uD558\uACE0, \uB4F1\uB85D\uC740 2028-01-01\uBD80\uD130. 2026\uB144\uC5D0\uB294 \uBD80\uB2F4 \uC5C6\uC74C."
          },
          "source": {
            "title": "GOV.UK: Check which goods are in scope of CBAM \u2013 iron and steel sector; Check if you'll need to register (updated 2026-11-10)",
            "url": "https://www.gov.uk/government/publications/check-which-goods-are-in-scope-of-carbon-border-adjustment-mechanism-cbam/goods-within-the-iron-and-steel-sector"
          }
        }
      ],
      "note": {
        "en": "Line 7307291090. UK duty is 0% for all origins. No UK trade remedy on this line.",
        "ko": "\uC138\uBC88 7307291090. \uC601\uAD6D \uAD00\uC138\uB294 \uBAA8\uB4E0 \uB098\uB77C 0%. \uC774 \uC138\uBC88\uC5D0 \uC601\uAD6D \uBB34\uC5ED\uAD6C\uC81C \uC870\uCE58 \uC5C6\uC74C"
      },
      "source": {
        "title": "UK Trade Tariff 7307291090 (2026-12-06)",
        "url": "https://www.trade-tariff.service.gov.uk/commodities/7307291090"
      }
    },
    "TR": {
      "mfn": 3.7,
      "pref": 0,
      "prefName": "Korea\u2013T\xFCrkiye FTA",
      "alerts": [
        {
          "id": "tr-igv",
          "name": {
            "en": "Additional duty (\u0130GV): 0% with Korean origin proof, 10% without",
            "ko": "\uCD94\uAC00 \uAD00\uC138(\u0130GV): \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59 \uC2DC 0%, \uC5C6\uC73C\uBA74 10%"
          },
          "text": {
            "en": "Korean-origin goods pay no \u0130GV. Without Korean preferential origin proof (e.g. shipped via the EU on an A.TR) the non-preferential \u0130GV of 10% applies.",
            "ko": "\uD55C\uAD6D\uC0B0\uC740 \u0130GV\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59 \uC5C6\uC774 \uB4E4\uC5B4\uAC00\uBA74(EU\uB97C \uAC70\uCCD0 A.TR\uB85C \uB4E4\uC5B4\uAC00\uB294 \uACBD\uC6B0 \uB4F1) \uC77C\uBC18\uAD6D \u0130GV 10%\uAC00 \uBD99\uC2B5\uB2C8\uB2E4."
          },
          "source": {
            "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
            "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
          }
        }
      ],
      "note": {
        "en": "GT\u0130P 7307.29.10.00.00. Compression fittings with threaded nuts are classed as threaded (.10.00); .80.00 has the same rates.",
        "ko": "GT\u0130P 7307.29.10.00.00. \uB098\uC0AC \uB108\uD2B8\uAC00 \uC788\uB294 \uC555\uCD95 \uD53C\uD305\uC740 \uB098\uC0AC\uC2DD(.10.00)\uC73C\uB85C \uBD04. .80.00\uB3C4 \uC138\uC728 \uAC19\uC74C"
      },
      "source": {
        "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
        "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
      }
    },
    "CA": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Canada\u2013Korea FTA",
      "note": {
        "en": "7307.29.99 (machined, not only forged/bent; not mining/wellhead use). Not listed in the steel-derivative surtax order SOR/2025-267.",
        "ko": "7307.29.99 (\uB2E8\uC870\xB7\uAD7D\uD798 \uC774\uC0C1 \uAC00\uACF5, \uAD11\uC0B0\xB7\uC720\uC815\uC6A9 \uC544\uB2D8). \uCCA0\uAC15 \uD30C\uC0DD\uD488 \uCD94\uAC00\uC138(SOR/2025-267) \uB300\uC0C1 \uC138\uBC88 \uC544\uB2D8."
      },
      "source": {
        "title": "CBSA Customs Tariff T2026-3 (read 2026-12-06), Ch.73",
        "url": "https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/2026/html/03/ch73-eng.html"
      }
    },
    "JP": {
      "mfn": 0,
      "pref": 0,
      "prefName": "RCEP",
      "note": {
        "en": "7307.29.000: free (Korea RCEP column also free).",
        "ko": "7307.29.000: \uBB34\uC138 (RCEP \uD55C\uAD6D\uB3C4 \uBB34\uC138)"
      },
      "source": {
        "title": "Japan Customs: Tariff Schedule as of 2026-12-03, Ch.73",
        "url": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_73.htm"
      }
    },
    "TH": {
      "mfn": 10,
      "pref": 0,
      "prefName": "ASEAN\u2013Korea FTA",
      "note": {
        "en": "7307.29.10: inside diameter under 15 cm.",
        "ko": "7307.29.10: \uC548\uC9C0\uB984 15cm \uBBF8\uB9CC"
      },
      "source": {
        "title": "Thai Customs Integrated Tariff Database 7307.29.10 (2026-12-06; block 000 = MoF notice s.12, AK1 = ASEAN\u2013Korea)",
        "url": "http://itd.customs.go.th/igtf/viewerImportTariff.do"
      }
    },
    "MX": {
      "mfn": 0,
      "note": {
        "en": "7307.29.99: exempt; no decree since LIGIE 2022 changes it. Mexico has no FTA with Korea, so the general LIGIE rate applies.",
        "ko": "7307.29.99: \uBA74\uC138 (\uC774\uD6C4 \uAC1C\uC815 \uC5C6\uC74C). \uBA55\uC2DC\uCF54\uB294 \uD55C\uAD6D\uACFC FTA\uAC00 \uC5C6\uC5B4 \uC77C\uBC18 \uC138\uC728\uC774 \uBD99\uC2B5\uB2C8\uB2E4."
      },
      "source": {
        "title": "DOF 2022-06-07: LIGIE (Tarifa); all 17 later LIGIE decrees to DOF 2026-12-04 checked (none changes this fraction)",
        "url": "https://dof.gob.mx/2022/SEECO/SEECO_070622.pdf"
      },
      "pref": null,
      "prefName": null
    },
    "CN": {
      "mfn": 8,
      "note": {
        "en": "China line 7307.2900. MFN 8%. Neither the China\u2013Korea FTA nor RCEP gives Korea a cut on this line. China's anti-dumping duty on Korean stainless steel covers billets and hot-rolled plate/coil, not fittings. Import VAT 13%.",
        "ko": "\uC911\uAD6D \uC138\uBC88 7307.2900. \uC77C\uBC18 8%. \uD55C-\uC911 FTA\xB7RCEP \uBAA8\uB450 \uD55C\uAD6D \uC591\uD5C8 \uC5C6\uC74C. \uC911\uAD6D\uC758 \uD55C\uAD6D\uC0B0 \uC2A4\uD14C\uC778\uB9AC\uC2A4 \uBC18\uB364\uD551\uC740 \uBE4C\uB9BF\xB7\uC5F4\uC5F0 \uD310\uC7AC \uB300\uC0C1\uC774\uB77C \uC774\uC74C\uC1E0\uB294 \uD574\uB2F9 \uC5C6\uC74C. \uC218\uC785 \uBD80\uAC00\uC138 13%"
      },
      "source": {
        "title": "\u4E2D\u56FD \u8D22\u653F\u90E8 \u8FDB\u51FA\u53E3\u7A0E\u5219(2026) \xB7 2026\u5E74\u5173\u7A0E\u8C03\u6574\u65B9\u6848 \u9644\u4EF61\xB76 (\u7A0E\u59D4\u4F1A\u516C\u544A2025\u5E74\u7B2C11\u53F7)",
        "url": "https://gss.mof.gov.cn/gzdt/zhengcefabu/202512/t20251231_3981044.htm"
      },
      "pref": null,
      "prefName": null
    },
    "TW": {
      "mfn": 7.5,
      "note": {
        "en": "CCC 7307.29.00.00-3, Column 1 7.5% (Korea has no FTA with Taiwan). Taiwan's anti-dumping duties on Korean stainless cover cold-rolled 300-series flat products, not fittings. No Taiwan anti-dumping duty on this Korean product. Trade promotion fee 0.04%, business tax 5%.",
        "ko": "CCC 7307.29.00.00-3, \uC81C1\uB780 7.5% (\uD55C\uAD6D-\uB300\uB9CC FTA \uC5C6\uC74C). \uB300\uB9CC\uC758 \uD55C\uAD6D\uC0B0 \uC2A4\uD14C\uC778\uB9AC\uC2A4 \uBC18\uB364\uD551\uC740 300\uACC4 \uB0C9\uC5F0 \uD310\uC7AC \uB300\uC0C1\uC774\uB77C \uC774\uC74C\uC1E0\uB294 \uD574\uB2F9 \uC5C6\uC74C. \uB300\uB9CC\uC758 \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uCD94\uC9C4\uBB34\uC5ED\uC11C\uBE44\uC2A4\uBE44 0.04%, \uC601\uC5C5\uC138 5%"
      },
      "source": {
        "title": "\u8CA1\u653F\u90E8\u95DC\u52D9\u7F72 \u6D77\u95DC\u9032\u53E3\u7A05\u5247 112\u5E74\u7248\u5408\u8A02\u672C + \u4FEE\u6B63 112.11.29\xB7113.8.14\xB7114.6.4\xB7115.1.28 (checked 2026-12-06)",
        "url": "https://law-out.mof.gov.tw/LawContent.aspx?id=FL006328"
      },
      "pref": null,
      "prefName": null
    },
    "IN": {
      "mfn": 10,
      "pref": 0,
      "prefName": "India\u2013Korea CEPA",
      "extra": [
        {
          "id": "sws",
          "ofDuty": 10,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Social Welfare Surcharge (10% of the duty paid)",
            "ko": "\uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138 (\uB0B8 \uAE30\uBCF8\uAD00\uC138\uC758 10%)"
          },
          "source": {
            "title": "CBIC Customs Tariff 7307 29 00 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
            "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
          }
        }
      ],
      "note": {
        "en": "7307 29 00: tariff 15%, applied 10% under Notfn 45/2025-Customs. India\u2013Korea CEPA 0% with an institution-issued certificate of origin, so the Social Welfare Surcharge is also 0. IGST 18% on value + duties (input credit for registered buyers). Tariff 15% since Finance Act 2025; applied 10% under Notfn 45/2025 S.No.216.",
        "ko": "7307 29 00: \uAD00\uC138\uD45C 15%, \uC2E4\uD6A8\uC138\uC728 \uACE0\uC2DC 45/2025\uB85C 10%. \uD55C-\uC778\uB3C4 CEPA 0% (\uAE30\uAD00 \uBC1C\uAE09 \uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C \uD544\uC694)\uB77C \uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138\uB3C4 0. IGST 18%(\uACFC\uC138\uAC00\uACA9+\uAD00\uC138, \uB4F1\uB85D \uC0AC\uC5C5\uC790\uB294 \uACF5\uC81C). \uAD00\uC138\uD45C 15% (2025 \uC7AC\uC815\uBC95), \uACE0\uC2DC 45/2025 S.No.216\uC73C\uB85C 10%"
      },
      "source": {
        "title": "CBIC Customs Tariff 7307 29 00 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
        "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
      }
    },
    "VN": {
      "mfn": 5,
      "pref": 0,
      "prefName": "Korea\u2013Vietnam FTA",
      "note": {
        "en": "Line 7307.29.10 (inside diameter under 15 cm); 15 cm or more \u2192 7307.29.90, same rates. VAT 10%: Decree 174/2025 Appendix I lists 7307.21\u20137307.99 among goods excluded from the 8% cut. 2026 rates for Korean origin: Korea\u2013Vietnam FTA 0% (ASEAN\u2013Korea FTA 0%, RCEP 0%). No Vietnamese anti-dumping or safeguard measure on this product from Korea (trav.gov.vn case list, 2026-12-06).",
        "ko": "\uC548\uC9C0\uB984 15cm \uBBF8\uB9CC 7307.29.10, \uC774\uC0C1 7307.29.90(\uC138\uC728 \uAC19\uC74C). \uBD80\uAC00\uC138 10%: \uC2DC\uD589\uB839 174/2025 \uBD80\uC18D\uC11C I\uC5D0 7307.29\uAC00 8% \uAC10\uBA74 \uC81C\uC678\uB85C \uC801\uD600 \uC788\uC74C. 2026\uB144 \uD55C\uAD6D\uC0B0: \uD55C-\uBCA0\uD2B8\uB0A8 FTA 0% (\uD55C-\uC544\uC138\uC548 0%, RCEP 0%). \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C"
      },
      "source": {
        "title": "Ngh\u1ECB \u0111\u1ECBnh 26/2023/N\u0110-CP Ph\u1EE5 l\u1EE5c II 7307.29.10 (amendments 144/2024, 73/2025, 108/2025, 199/2025 checked: line not amended) \xB7 VKFTA Ngh\u1ECB \u0111\u1ECBnh 125/2022/N\u0110-CP \xB7 AKFTA/RCEP-Korea 2026 via MOIT VNTR (2026-12-06)",
        "url": "https://vntr.moit.gov.vn/search?t=good&id=73072910&v=73072910&country%5B%5D=66"
      },
      "vat": 10,
      "vatSource": {
        "title": "Ngh\u1ECB \u0111\u1ECBnh 174/2025/N\u0110-CP Ph\u1EE5 l\u1EE5c I (VCPA 2410073, HS 7307.21\u20137307.99): excluded from the 8% VAT cut",
        "url": "https://datafiles.chinhphu.vn/cpp/files/vbpq/2025/7/174nd.signed.pdf"
      }
    },
    "ID": {
      "mfn": 5,
      "pref": 0,
      "prefName": "IK-CEPA",
      "alerts": [
        {
          "id": "id-steel-pi-ls",
          "name": {
            "en": "Steel import approval (PI) + surveyor report (LS)",
            "ko": "\uCCA0\uAC15 \uC218\uC785 \uC2B9\uC778(PI)\xB7\uC120\uC801 \uC804 \uAC80\uC0AC(LS)"
          },
          "text": {
            "en": 'INSW lists PI and LS for "iron or steel, alloy steel and derived products" on BC 2.0 imports (Permendag 16/2025 as amended by 18/2026, and 22/2025). The Indonesian importer needs the PI before shipping; a surveyor inspects at origin.',
            "ko": 'INSW\uC5D0 \uC77C\uBC18 \uC218\uC785(BC 2.0) \uC2DC "\uCCA0\uAC15\xB7\uD569\uAE08\uAC15 \uBC0F \uADF8 \uC81C\uD488" \uC218\uC785 \uC2B9\uC778(PI)\uACFC \uAC80\uC0AC \uBCF4\uACE0\uC11C(LS)\uAC00 \uAC78\uB824 \uC788\uC2B5\uB2C8\uB2E4 (Permendag 16/2025, 18/2026 \uAC1C\uC815, 22/2025). \uC778\uB3C4\uB124\uC2DC\uC544 \uC218\uC785\uC790\uAC00 \uC120\uC801 \uC804\uC5D0 PI\uB97C \uBC1B\uC544\uC57C \uD558\uACE0, \uC120\uC801 \uC804 \uAC80\uC0AC\uAE30\uAD00\uC774 \uD55C\uAD6D\uC5D0\uC11C \uAC80\uC0AC\uD569\uB2C8\uB2E4.'
          },
          "source": {
            "title": "INSW 7307.29.10: Lartas Border, BC 2.0",
            "url": "https://www.insw.go.id/intr"
          }
        }
      ],
      "note": {
        "en": "7307.29.10: MFN 5%. IK-CEPA 0%, AKFTA 0%, RCEP 2% (2026). VAT 12% on 11/12 of value = 11% effective. No anti-dumping or safeguard duty. Inside diameter under 15 cm (larger: .90).",
        "ko": "7307.29.10: \uC77C\uBC18 5%. IK-CEPA 0%, \uD55C-\uC544\uC138\uC548 0%, RCEP 2% (2026\uB144). \uBD80\uAC00\uC138 12% \xD7 11/12 = \uC2E4\uD6A8 11%. \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C. \uC548\uC9C0\uB984 15cm \uBBF8\uB9CC (\uC774\uC0C1\uC740 .90)"
      },
      "source": {
        "title": "INSW detail-komoditas 7307.29.10 (MFN PMK 50/2026; IK-CEPA PMK 227/2022; AKFTA PMK 45/2022 jo. 152/2023; RCEP-Korea PMK 223/2022 jo. 37/2023; checked 2026-12-06)",
        "url": "https://www.insw.go.id/intr"
      }
    },
    "SA": {
      "mfn": 15,
      "note": {
        "en": "730729000000: duty 15%. No FTA in force with Korea. VAT 15% on value + duty. ZATCA lists a SABER certificate of conformity for this line. No GCC or Saudi anti-dumping measure on this Korean product.",
        "ko": "730729000000: \uAD00\uC138 15%. \uD55C\uAD6D\uACFC \uBC1C\uD6A8\uB41C FTA \uC5C6\uC74C. \uBD80\uAC00\uC138 15% (\uACFC\uC138\uAC00\uACA9+\uAD00\uC138). SABER \uC801\uD569\uC131 \uC778\uC99D\uC11C \uD544\uC694. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC870\uCE58 \uC5C6\uC74C."
      },
      "source": {
        "title": "ZATCA Integrated Customs Tariff 730729000000 (checked 2026-12-06)",
        "url": "https://eservices.zatca.gov.sa/sites/sc/en/tariff/Pages/TariffPages/TariffSearch.aspx"
      },
      "pref": null,
      "prefName": null
    }
  },
  "7412.10": {
    "US": {
      "mfn": 3,
      "pref": 0,
      "prefName": "KORUS",
      "extra": [
        {
          "id": "s232ia",
          "rate": 50,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Section 232 Annex I-A (9903.82.02): +50% of full value",
            "ko": "232\uC870 Annex I-A (9903.82.02): \uBB3C\uD488 \uC804\uCCB4 \uAC00\uACA9\uC758 50% \uCD94\uAC00"
          },
          "source": {
            "title": "Proclamation 11021 (FR 2026-06960), Annex I-A/I-B/III",
            "url": "https://www.govinfo.gov/content/pkg/FR-2026-04-09/pdf/2026-06960.pdf"
          }
        }
      ],
      "note": {
        "en": "7412.10.00 is on Annex I-A as an article of copper (chapter 74, no weight test): 50% of full value on top of KORUS 0%, 301 waived. No US AD/CVD order on this product from Korea (ITA review-opportunity notices Dec 2025\u2013Nov 2026 checked). Pending: USTR proposed a Section 301 excess-capacity duty on Korea on 2026-12-03 (comments to 2027-01-05). Not in force; 232 goods would be exempt.",
        "ko": "7412.10.00\uC740 \uB3D9 \uC81C\uD488\uC73C\uB85C Annex I-A \uB300\uC0C1(74\uB958\uB77C \uBB34\uAC8C \uAE30\uC900 \uC5C6\uC74C): KORUS 0%\uC640 \uBCC4\uB3C4\uB85C \uBB3C\uD488 \uC804\uCCB4 \uAC00\uACA9\uC758 50%, 301\uC870\uB294 \uBA74\uC81C. \uD55C\uAD6D\uC0B0 \uC774 \uD488\uBAA9\uC5D0 \uBBF8\uAD6D \uBC18\uB364\uD551\xB7\uC0C1\uACC4\uAD00\uC138 \uBA85\uB839 \uC5C6\uC74C (2025-12~2026-11 ITA \uACF5\uACE0 \uB300\uC870) \uB300\uAE30 \uC911: 2026-12-03 \uBBF8\uAD6D\uC774 \uD55C\uAD6D\uC0B0\uC5D0 \uACFC\uC789\uC0DD\uC0B0 301\uC870 \uAD00\uC138\uB97C \uC81C\uC548\uD588\uC2B5\uB2C8\uB2E4(\uC758\uACAC 2027-01-05\uAE4C\uC9C0). \uC544\uC9C1 \uC2DC\uD589 \uC804\uC774\uBA70 232 \uB300\uC0C1\uC740 \uC81C\uC678\uC548\uC785\uB2C8\uB2E4."
      },
      "source": {
        "title": "USITC HTS 7412.10.00 (HTSUS 2026 Rev.23)",
        "url": "https://hts.usitc.gov/search?query=7412.10.00"
      }
    },
    "DE": {
      "mfn": 5.2,
      "pref": 0,
      "prefName": "EU\u2013Korea FTA",
      "note": {
        "en": "Line 7412100000. FTA 0% instead of 5.2%. Copper is not in CBAM.",
        "ko": "\uC138\uBC88 7412100000. 5.2% \uB300\uC2E0 FTA 0%. \uAD6C\uB9AC\uB294 CBAM \uB300\uC0C1 \uC544\uB2D8"
      },
      "source": {
        "title": "EU TARIC / Access2Markets 7412100000 origin KR (2026-12-06)",
        "url": "https://ec.europa.eu/taxation_customs/dds2/taric/measures.jsp?Lang=en&SimDate=20261206&Area=KR&Taric=7412100000&LangDescr=en"
      }
    },
    "GB": {
      "mfn": 0,
      "pref": 0,
      "prefName": "UK\u2013Korea FTA",
      "note": {
        "en": "Line 7412100000. UK duty is 0% for all origins. No UK trade remedy on this line.",
        "ko": "\uC138\uBC88 7412100000. \uC601\uAD6D \uAD00\uC138\uB294 \uBAA8\uB4E0 \uB098\uB77C 0%. \uC774 \uC138\uBC88\uC5D0 \uC601\uAD6D \uBB34\uC5ED\uAD6C\uC81C \uC870\uCE58 \uC5C6\uC74C"
      },
      "source": {
        "title": "UK Trade Tariff 7412100000 (2026-12-06)",
        "url": "https://www.trade-tariff.service.gov.uk/commodities/7412100000"
      }
    },
    "TR": {
      "mfn": 5.2,
      "pref": 0,
      "prefName": "Korea\u2013T\xFCrkiye FTA",
      "alerts": [
        {
          "id": "tr-igv",
          "name": {
            "en": "No additional duty (\u0130GV) on this line",
            "ko": "\uC774 \uC138\uBC88\uC740 \uCD94\uAC00 \uAD00\uC138(\u0130GV) \uC5C6\uC74C"
          },
          "text": {
            "en": "This GT\u0130P is not listed in \u0130GV Decree Annex 1, so no \u0130GV applies even without Korean origin proof.",
            "ko": "\uC774 GT\u0130P\uC740 \u0130GV \uACB0\uC815 \uBD80\uC18D\uC11C 1\uC5D0 \uC5C6\uC5B4 \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59\uC774 \uC5C6\uC5B4\uB3C4 \u0130GV\uAC00 \uBD99\uC9C0 \uC54A\uC2B5\uB2C8\uB2E4."
          },
          "source": {
            "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
            "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
          }
        }
      ],
      "note": {
        "en": "GT\u0130P 7412.10.00.00.00. Not in \u0130GV Annex 1; 5.2% applies only without Korean origin proof.",
        "ko": "GT\u0130P 7412.10.00.00.00. \u0130GV \uBD80\uC18D\uC11C 1\uC5D0 \uC5C6\uC74C. 5.2%\uB294 \uD55C\uAD6D \uC6D0\uC0B0\uC9C0 \uC99D\uBE59\uC774 \uC5C6\uC744 \uB54C\uB9CC"
      },
      "source": {
        "title": "T.C. Ticaret Bakanl\u0131\u011F\u0131: \u0130thalat Rejimi Karar\u0131 Liste II (2026-08-27) \xB7 \u0130GV Karar\u0131 Ek-1 (2026-07-17) \xB7 T\xFCrk G\xFCmr\xFCk Tarife Cetveli 2026 (RG 33123 m\xFCk., 2025-12-30) \xB7 Y\xFCr\xFCrl\xFCkteki \xD6nlemler (2026-11-26)",
        "url": "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/1-ithalat-rejimi-kararikarar-sayisi3350karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir"
      }
    },
    "CA": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Canada\u2013Korea FTA",
      "note": {
        "en": "7412.10.00: MFN free, CKFTA free. Not listed in the steel-derivative surtax order SOR/2025-267.",
        "ko": "7412.10.00: MFN \uBB34\uC138, \uD55C-\uCE90\uB098\uB2E4 FTA \uBB34\uC138. \uCCA0\uAC15 \uD30C\uC0DD\uD488 \uCD94\uAC00\uC138(SOR/2025-267) \uB300\uC0C1 \uC138\uBC88 \uC544\uB2D8."
      },
      "source": {
        "title": "CBSA Customs Tariff T2026-3 (read 2026-12-06), Ch.74",
        "url": "https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/2026/html/03/ch74-eng.html"
      }
    },
    "JP": {
      "mfn": 0,
      "pref": 0,
      "prefName": "RCEP",
      "note": {
        "en": "7412.10.000: free (Korea RCEP column also free).",
        "ko": "7412.10.000: \uBB34\uC138 (RCEP \uD55C\uAD6D\uB3C4 \uBB34\uC138)"
      },
      "source": {
        "title": "Japan Customs: Tariff Schedule as of 2026-12-03, Ch.74",
        "url": "https://www.customs.go.jp/english/tariff/2026_12_03/data/e_74.htm"
      }
    },
    "TH": {
      "mfn": 3,
      "pref": 0,
      "prefName": "ASEAN\u2013Korea FTA",
      "note": {
        "en": "7412.10.00: 3%.",
        "ko": "7412.10.00: 3%"
      },
      "source": {
        "title": "Thai Customs Integrated Tariff Database 7412.10.00 (2026-12-06; block 000 = MoF notice s.12, AK1 = ASEAN\u2013Korea)",
        "url": "http://itd.customs.go.th/igtf/viewerImportTariff.do"
      }
    },
    "MX": {
      "mfn": 5,
      "note": {
        "en": "7412.10.01: 5%. Mexico has no FTA with Korea, so the general LIGIE rate applies.",
        "ko": "7412.10.01: 5%. \uBA55\uC2DC\uCF54\uB294 \uD55C\uAD6D\uACFC FTA\uAC00 \uC5C6\uC5B4 \uC77C\uBC18 \uC138\uC728\uC774 \uBD99\uC2B5\uB2C8\uB2E4."
      },
      "source": {
        "title": "DOF 2022-06-07: LIGIE (Tarifa); all 17 later LIGIE decrees to DOF 2026-12-04 checked (none changes this fraction)",
        "url": "https://dof.gob.mx/2022/SEECO/SEECO_070622.pdf"
      },
      "pref": null,
      "prefName": null
    },
    "CN": {
      "mfn": 4,
      "pref": 0,
      "prefName": "China\u2013Korea FTA",
      "note": {
        "en": "China line 7412.1000. MFN 4%, China\u2013Korea FTA 0% (RCEP Korea 0%). Import VAT 13%.",
        "ko": "\uC911\uAD6D \uC138\uBC88 7412.1000. \uC77C\uBC18 4%, \uD55C-\uC911 FTA 0% (RCEP \uD55C\uAD6D 0%). \uC218\uC785 \uBD80\uAC00\uC138 13%"
      },
      "source": {
        "title": "\u4E2D\u56FD \u8D22\u653F\u90E8 \u8FDB\u51FA\u53E3\u7A0E\u5219(2026) \xB7 2026\u5E74\u5173\u7A0E\u8C03\u6574\u65B9\u6848 \u9644\u4EF61\xB76 (\u7A0E\u59D4\u4F1A\u516C\u544A2025\u5E74\u7B2C11\u53F7)",
        "url": "https://gss.mof.gov.cn/gzdt/zhengcefabu/202512/t20251231_3981044.htm"
      }
    },
    "TW": {
      "mfn": 3.5,
      "note": {
        "en": "CCC 7412.10.00.00-6, Column 1 3.5% (Korea has no FTA with Taiwan). No Taiwan anti-dumping duty on this Korean product. Trade promotion fee 0.04%, business tax 5%.",
        "ko": "CCC 7412.10.00.00-6, \uC81C1\uB780 3.5% (\uD55C\uAD6D-\uB300\uB9CC FTA \uC5C6\uC74C). \uB300\uB9CC\uC758 \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC5C6\uC74C. \uCD94\uC9C4\uBB34\uC5ED\uC11C\uBE44\uC2A4\uBE44 0.04%, \uC601\uC5C5\uC138 5%"
      },
      "source": {
        "title": "\u8CA1\u653F\u90E8\u95DC\u52D9\u7F72 \u6D77\u95DC\u9032\u53E3\u7A05\u5247 112\u5E74\u7248\u5408\u8A02\u672C + \u4FEE\u6B63 112.11.29\xB7113.8.14\xB7114.6.4\xB7115.1.28 (checked 2026-12-06)",
        "url": "https://law-out.mof.gov.tw/LawContent.aspx?id=FL006328"
      },
      "pref": null,
      "prefName": null
    },
    "IN": {
      "mfn": 7.5,
      "pref": 0,
      "prefName": "India\u2013Korea CEPA",
      "extra": [
        {
          "id": "sws",
          "ofDuty": 10,
          "status": "in force",
          "needsCheck": false,
          "name": {
            "en": "Social Welfare Surcharge (10% of the duty paid)",
            "ko": "\uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138 (\uB0B8 \uAE30\uBCF8\uAD00\uC138\uC758 10%)"
          },
          "source": {
            "title": "CBIC Customs Tariff 7412 10 00 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
            "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
          }
        }
      ],
      "note": {
        "en": "7412 10 00: basic duty 7.5%. India\u2013Korea CEPA 0% with an institution-issued certificate of origin, so the Social Welfare Surcharge is also 0. IGST 18% on value + duties (input credit for registered buyers).",
        "ko": "7412 10 00: \uAE30\uBCF8\uAD00\uC138 7.5%. \uD55C-\uC778\uB3C4 CEPA 0% (\uAE30\uAD00 \uBC1C\uAE09 \uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C \uD544\uC694)\uB77C \uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138\uB3C4 0. IGST 18%(\uACFC\uC138\uAC00\uACA9+\uAD00\uC138, \uB4F1\uB85D \uC0AC\uC5C5\uC790\uB294 \uACF5\uC81C)."
      },
      "source": {
        "title": "CBIC Customs Tariff 7412 10 00 (Ch. PDF) \xB7 Finance Act 2025/Finance Bill 2026 First Schedule amendments \xB7 Notfn 45/2025-Customs (eff. rate) \xB7 CEPA Notfn 152/2009 as replaced by 66/2016 \xB7 IGST 9/2025 (2026-12-06)",
        "url": "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy"
      }
    },
    "VN": {
      "mfn": 0,
      "pref": 0,
      "prefName": "Korea\u2013Vietnam FTA",
      "note": {
        "en": "Line 7412.10.00 (fittings of refined copper; copper-alloy fittings are 7412.20). 2026 rates for Korean origin: Korea\u2013Vietnam FTA 0% (ASEAN\u2013Korea FTA 0%, RCEP 0%). VAT 8% until 2026-12-31 (Decree 174/2025), 10% from 2027. No Vietnamese anti-dumping or safeguard measure on this product from Korea (trav.gov.vn case list, 2026-12-06).",
        "ko": "\uC21C\uB3D9 \uC774\uC74C\uC1E0\uB294 7412.10.00(\uD669\uB3D9 \uB4F1 \uD569\uAE08\uC740 7412.20). 2026\uB144 \uD55C\uAD6D\uC0B0: \uD55C-\uBCA0\uD2B8\uB0A8 FTA 0% (\uD55C-\uC544\uC138\uC548 0%, RCEP 0%). \uBD80\uAC00\uC138\uB294 2026-12-31\uAE4C\uC9C0 8%(\uC2DC\uD589\uB839 174/2025), 2027\uB144\uBD80\uD130 10%. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C"
      },
      "source": {
        "title": "Ngh\u1ECB \u0111\u1ECBnh 26/2023/N\u0110-CP Ph\u1EE5 l\u1EE5c II 7412.10.00 (amendments 144/2024, 73/2025, 108/2025, 199/2025 checked: line not amended) \xB7 VKFTA Ngh\u1ECB \u0111\u1ECBnh 125/2022/N\u0110-CP \xB7 AKFTA/RCEP-Korea 2026 via MOIT VNTR (2026-12-06)",
        "url": "https://vntr.moit.gov.vn/search?t=good&id=74121000&v=74121000&country%5B%5D=66"
      }
    },
    "ID": {
      "mfn": 5,
      "pref": 0,
      "prefName": "IK-CEPA",
      "note": {
        "en": "7412.10.00: MFN 5%. IK-CEPA 0%, AKFTA 0%, RCEP 2% (2026). VAT 12% on 11/12 of value = 11% effective. No anti-dumping or safeguard duty. No border import restriction listed.",
        "ko": "7412.10.00: \uC77C\uBC18 5%. IK-CEPA 0%, \uD55C-\uC544\uC138\uC548 0%, RCEP 2% (2026\uB144). \uBD80\uAC00\uC138 12% \xD7 11/12 = \uC2E4\uD6A8 11%. \uBC18\uB364\uD551\xB7\uAE34\uAE09\uAD00\uC138 \uC5C6\uC74C. \uD1B5\uAD00 \uADDC\uC81C \uC5C6\uC74C."
      },
      "source": {
        "title": "INSW detail-komoditas 7412.10.00 (MFN PMK 50/2026; IK-CEPA PMK 227/2022; AKFTA PMK 45/2022 jo. 152/2023; RCEP-Korea PMK 223/2022 jo. 37/2023; checked 2026-12-06)",
        "url": "https://www.insw.go.id/intr"
      }
    },
    "SA": {
      "mfn": 12,
      "note": {
        "en": "741210009999: duty 12%. No FTA in force with Korea. VAT 15% on value + duty. ZATCA lists a SABER certificate of conformity for this line. No GCC or Saudi anti-dumping measure on this Korean product. Copper joints 741210000001, sleeves 000003: all 12%.",
        "ko": "741210009999: \uAD00\uC138 12%. \uD55C\uAD6D\uACFC \uBC1C\uD6A8\uB41C FTA \uC5C6\uC74C. \uBD80\uAC00\uC138 15% (\uACFC\uC138\uAC00\uACA9+\uAD00\uC138). SABER \uC801\uD569\uC131 \uC778\uC99D\uC11C \uD544\uC694. \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC870\uCE58 \uC5C6\uC74C. \uB3D9 \uC870\uC778\uD2B8 741210000001, \uC2AC\uB9AC\uBE0C 000003 \uBAA8\uB450 12%"
      },
      "source": {
        "title": "ZATCA Integrated Customs Tariff 741210009999 (checked 2026-12-06)",
        "url": "https://eservices.zatca.gov.sa/sites/sc/en/tariff/Pages/TariffPages/TariffSearch.aspx"
      },
      "pref": null,
      "prefName": null
    }
  }
};

// frontend_react/src/workspace/data/tariff5.js
var n3 = (en, ko) => ({ en, ko });
var DC = (code) => ({ title: `Dubai Customs Integrated Customs Tariff ${code} (correlation table of 2026-11-16, checked 2026-12-07)`, url: "https://www.dubaicustoms.gov.ae/en/CustomsInformation/Pages/IntegratedCustomsTariff.aspx" });
var CEPA_SRC = { title: "Korea\u2013UAE CEPA Annex 2-A-2, UAE Schedule of Tariff Commitments \xB7 Chapter 3 Rules of Origin (Korea Customs Service FTA portal; in force 2026-05-01)", url: "https://www.customs.go.kr/ftaportalkor/cm/cntnts/cntntsView.do?mi=3310&cntntsId=986" };
var SGC = (code) => ({ title: `Singapore Customs HS/CA Product Code Checker ${code}: customs duty nil, excise duty nil (data of 2026-11-27, checked 2026-12-07)`, url: "https://hscodechecker.gobusiness.gov.sg/" });
var CEPA = "Korea\u2013UAE CEPA";
var AE_YEAR = new Date(Date.now() + 4 * 36e5).getUTCFullYear();
var aeCepa = (cat, base, year = AE_YEAR) => {
  if (cat === "A") return 0;
  if (cat !== "B" && cat !== "C") return null;
  const N = cat === "B" ? 5 : 10, k = Math.max(1, year - 2026 + 1);
  return k >= N ? 0 : Math.floor(base * (N - k) / N * 10 + 1e-9) / 10;
};
var CO_ALERT = {
  id: "ae-cepa-co",
  name: n3("CEPA certificate of origin", "CEPA \uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C"),
  text: n3(
    "The CEPA rate needs a certificate of origin issued in Korea by the Korea Customs Service or the Korea Chamber of Commerce and Industry (valid one year; not needed up to US$1,000). Goods must ship directly to the UAE.",
    "\uD611\uC815 \uC138\uC728\uC740 \uD55C\uAD6D \uAD00\uC138\uCCAD\uC774\uB098 \uB300\uD55C\uC0C1\uACF5\uD68C\uC758\uC18C\uAC00 \uBC1C\uAE09\uD55C \uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C\uAC00 \uC788\uC5B4\uC57C \uBC1B\uC2B5\uB2C8\uB2E4 (\uC720\uD6A8 1\uB144, 1,000\uB2EC\uB7EC \uC774\uD558\uB294 \uBA74\uC81C). \uBB3C\uD488\uC740 UAE\uB85C \uC9C1\uC811 \uC6B4\uC1A1\uB3FC\uC57C \uD569\uB2C8\uB2E4"
  ),
  source: CEPA_SRC
};
var pct = (v) => `${v}%`;
var ae = (line, mfn, cat, en = "", ko = "", extra = {}) => {
  const now = aeCepa(cat, mfn), next = aeCepa(cat, mfn, AE_YEAR + 1), free = cat === "B" ? 2030 : 2035;
  const has = now != null && now < mfn;
  const E = cat === "X" ? "Excluded from the Korea\u2013UAE CEPA schedule (category X): the general rate applies even with a certificate of origin." : mfn === 0 ? "The general rate is already 0%, so no certificate of origin is needed for duty." : cat === "A" ? "Korea\u2013UAE CEPA 0% since 2026-05-01 with a certificate of origin from the Korea Customs Service or the Korea Chamber of Commerce." : `Korea\u2013UAE CEPA ${pct(now)} in ${AE_YEAR}${now > 0 ? `, ${pct(next)} from ${AE_YEAR + 1}-01-01, 0% from ${free}-01-01` : ""} (equal yearly cuts), with a certificate of origin from the Korea Customs Service or the Korea Chamber of Commerce.`;
  const K = cat === "X" ? "\uD55C-UAE CEPA \uC591\uD5C8 \uC81C\uC678 \uD488\uBAA9(X)\uC774\uB77C \uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C\uAC00 \uC788\uC5B4\uB3C4 \uC77C\uBC18 \uC138\uC728\uC785\uB2C8\uB2E4." : mfn === 0 ? "\uC77C\uBC18 \uC138\uC728\uC774 \uC774\uBBF8 0%\uB77C \uAD00\uC138 \uB54C\uBB38\uC5D0 \uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C\uB97C \uB0BC \uD544\uC694\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4." : cat === "A" ? "\uD55C-UAE CEPA\uB85C 2026-05-01\uBD80\uD130 0% (\uAD00\uC138\uCCAD\xB7\uB300\uD55C\uC0C1\uACF5\uD68C\uC758\uC18C \uBC1C\uAE09 \uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C \uD544\uC694)." : `\uD55C-UAE CEPA ${AE_YEAR}\uB144 ${pct(now)}${now > 0 ? `, ${AE_YEAR + 1}-01-01\uBD80\uD130 ${pct(next)}, ${free}-01-01\uBD80\uD130 0%` : ""} (\uD574\uB9C8\uB2E4 \uAC19\uC740 \uD3ED \uC778\uD558, \uAD00\uC138\uCCAD\xB7\uB300\uD55C\uC0C1\uACF5\uD68C\uC758\uC18C \uBC1C\uAE09 \uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C \uD544\uC694).`;
  return {
    mfn,
    pref: has ? now : null,
    prefName: has ? CEPA : null,
    source: has ? { title: `${DC(line).title} \xB7 ${CEPA_SRC.title}, category ${cat}`, url: DC(line).url } : DC(line),
    note: n3(
      `${line}: duty ${pct(mfn)}. ${E} VAT 5% on value + duty. No UAE or GCC anti-dumping measure on this Korean product. ${en}`.trim(),
      `${line}: \uAD00\uC138 ${pct(mfn)}. ${K} \uBD80\uAC00\uC138 5% (\uACFC\uC138\uAC00\uACA9+\uAD00\uC138). \uD55C\uAD6D\uC0B0 \uBC18\uB364\uD551 \uC870\uCE58 \uC5C6\uC74C. ${ko}`.trim()
    ),
    ...has || extra.alerts ? { alerts: [...has ? [CO_ALERT] : [], ...extra.alerts || []] } : {}
  };
};
var sg = (line, en = "", ko = "", extra = {}) => ({
  mfn: 0,
  pref: null,
  prefName: null,
  source: SGC(line),
  note: n3(
    `${line}: no customs or excise duty (Singapore taxes only liquor, tobacco, motor vehicles and petroleum products). GST 9% on the CIF value, claimed back by GST-registered importers. No certificate of origin is needed for duty. ${en}`.trim(),
    `${line}: \uAD00\uC138\xB7\uC18C\uBE44\uC138 \uC5C6\uC74C (\uC2F1\uAC00\uD3EC\uB974\uB294 \uC8FC\uB958\xB7\uB2F4\uBC30\xB7\uC790\uB3D9\uCC28\xB7\uC11D\uC720\uB9CC \uACFC\uC138). \uC218\uC785 GST 9% (CIF \uAC00\uACA9 \uAE30\uC900, GST \uB4F1\uB85D \uC0AC\uC5C5\uC790\uB294 \uB9E4\uC785\uC138\uC561\uC73C\uB85C \uACF5\uC81C). \uAD00\uC138 \uB54C\uBB38\uC5D0 \uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C\uB97C \uB0BC \uD544\uC694\uAC00 \uC5C6\uC2B5\uB2C8\uB2E4. ${ko}`.trim()
  ),
  ...extra
});
var NEA_CA = { title: "Singapore Customs: Competent Authorities' requirements, National Environment Agency (2026-11-06)", url: "https://www.customs.gov.sg/doing-business/quick-links-for-traders/tradenet/competent-authorities-requirements-for-controlled-items/national-environment-agency/" };
var SG_VAC = [{
  id: "sg-nea-mercury",
  name: n3("Declare the NEA product code (mercury)", "\uD658\uACBD\uCCAD(NEA) \uC81C\uD488 \uCF54\uB4DC \uC2E0\uACE0 (\uC218\uC740)"),
  text: n3(
    "Vacuum pumps are a controlled line of the National Environment Agency. The importer declares product code PCDMVP311 (without mercury: no hazardous-substance licence) or PCDMVP211 (contains mercury: Hazardous Substance Licence) in the permit. Tell the buyer in writing that the pump has no mercury.",
    "\uC9C4\uACF5 \uD38C\uD504\uB294 \uD658\uACBD\uCCAD(NEA) \uAD00\uB9AC \uD488\uBAA9\uC785\uB2C8\uB2E4. \uC218\uC785\uC790\uAC00 \uD5C8\uAC00 \uC2E0\uCCAD \uB54C \uC81C\uD488 \uCF54\uB4DC PCDMVP311(\uC218\uC740 \uC5C6\uC74C: \uC720\uD574\uBB3C\uC9C8 \uBA74\uD5C8 \uBD88\uD544\uC694) \uB610\uB294 PCDMVP211(\uC218\uC740 \uD3EC\uD568: \uC720\uD574\uBB3C\uC9C8 \uBA74\uD5C8 \uD544\uC694)\uC744 \uC2E0\uACE0\uD569\uB2C8\uB2E4. \uC218\uC740\uC774 \uC5C6\uB2E4\uB294 \uAC83\uC744 \uC11C\uBA74\uC73C\uB85C \uBC14\uC774\uC5B4\uC5D0\uAC8C \uC54C\uB824 \uC8FC\uC138\uC694"
  ),
  source: SGC("84141000")
}];
var SG_LASER = [{
  id: "sg-nea-laser",
  name: n3("NEA licence for Class 3b/4 lasers", "3b\xB74\uB4F1\uAE09 \uB808\uC774\uC800\uB294 \uD658\uACBD\uCCAD(NEA) \uBA74\uD5C8"),
  text: n3(
    "A welding machine with a Class 3b or Class 4 laser is a controlled irradiating apparatus: the importer needs an NEA N1 or N2 licence and an N4A import licence for each consignment (S$40). Give the buyer the laser class and power before shipping.",
    "3b\uB4F1\uAE09\xB74\uB4F1\uAE09 \uB808\uC774\uC800\uAC00 \uB4E4\uC5B4\uAC04 \uC6A9\uC811\uAE30\uB294 \uBC29\uC0AC\uC120 \uAE30\uAE30\uB85C \uAD00\uB9AC\uB429\uB2C8\uB2E4. \uC218\uC785\uC790\uAC00 \uD658\uACBD\uCCAD N1 \uB610\uB294 N2 \uBA74\uD5C8\uC640 \uC120\uC801\uB9C8\uB2E4 N4A \uC218\uC785 \uBA74\uD5C8(40\uC2F1\uAC00\uD3EC\uB974\uB2EC\uB7EC)\uB97C \uBC1B\uC544\uC57C \uD569\uB2C8\uB2E4. \uC120\uC801 \uC804\uC5D0 \uB808\uC774\uC800 \uB4F1\uAE09\uACFC \uCD9C\uB825\uC744 \uBC14\uC774\uC5B4\uC5D0\uAC8C \uC54C\uB824 \uC8FC\uC138\uC694"
  ),
  source: NEA_CA
}];
var TARIFF_V5 = {
  "8507.90": {
    AE: ae("850790009999", 5, "X", "Other battery parts 850790009999 (covers 0001, lead plates 0002: same rate).", "\uAE30\uD0C0 \uCD95\uC804\uC9C0 \uBD80\uD488 850790009999 (\uB36E\uAC1C 0001\xB7\uB0A9\uD310 0002\uB3C4 \uC138\uC728 \uAC19\uC74C)"),
    SG: sg("85079099", "Lithium-ion module and pack parts fall in 'other parts' 85079099 (85079093 is for lead-acid types).", "\uB9AC\uD2AC\uC774\uC628 \uBAA8\uB4C8\xB7\uD329 \uBD80\uD488\uC740 '\uAE30\uD0C0 \uBD80\uD488' 85079099 (85079093\uC740 \uB0A9\uCD95\uC804\uC9C0\uC6A9)")
  },
  "7616.99": {
    AE: ae("761699990000", 5, "X", "Residual line 761699990000 for brackets, cooling plates and heat sinks.", "\uBE0C\uB798\uD0B7\xB7\uB0C9\uAC01\uD310\xB7\uBC29\uC5F4\uD310\uC740 '\uAE30\uD0C0' 761699990000"),
    SG: sg("76169990", "", "")
  },
  "8480.71": {
    AE: ae("848071000000", 0, "A", "", ""),
    SG: sg("84807190", "84807110 is only for footwear-sole moulds.", "84807110\uC740 \uC2E0\uBC1C \uBC11\uCC3D \uAE08\uD615\uB9CC")
  },
  "8480.79": {
    AE: ae("848079000000", 5, "X", "", ""),
    SG: sg("84807990", "", "")
  },
  "8480.41": {
    AE: ae("848041000000", 5, "C", "", ""),
    SG: sg("84804100", "", "")
  },
  "8207.30": {
    AE: ae("820730000001", 5, "C", "Pressing tools 0001, cutting 0002, punching 0003: same rate.", "\uD504\uB808\uC2A4 \uACF5\uAD6C 0001\xB7\uC808\uB2E8 0002\xB7\uD380\uCE6D 0003 \uC138\uC728 \uAC19\uC74C"),
    SG: sg("82073000", "", "")
  },
  "8466.93": {
    AE: ae("846693000002", 0, "A", "Split 0001\u20130006 by machine heading 8456\u20138461 (0002 = for machining centres): all 0%.", "\uAE30\uACC4 \uC885\uB958(8456~8461)\uC5D0 \uB530\uB77C 0001~0006\uC73C\uB85C \uB098\uB268(0002 = \uBA38\uC2DC\uB2DD\uC13C\uD130\uC6A9), \uBAA8\uB450 0%"),
    SG: sg("84669390", "", "")
  },
  "7326.90": {
    AE: ae("732690999999", 5, "C", "Residual line 732690999999; every 7326.90 line has the same rates.", "'\uAE30\uD0C0' 732690999999, 7326.90 \uC804 \uC904 \uC138\uC728 \uAC19\uC74C"),
    SG: sg("73269099", "Declare product code MISC (the only controlled row on this line is for toy-gun keychains).", "\uC2E0\uACE0 \uB54C \uC81C\uD488 \uCF54\uB4DC MISC (\uC774 \uC904\uC758 \uADDC\uC81C \uB300\uC0C1\uC740 \uC7A5\uB09C\uAC10 \uCD1D \uBAA8\uC591 \uC5F4\uC1E0\uACE0\uB9AC\uBFD0)")
  },
  "8487.90": {
    AE: ae("848790000000", 5, "B", "", ""),
    SG: sg("84879000", "", "")
  },
  "8207.70": {
    AE: ae("820770000000", 5, "C", "", ""),
    SG: sg("82077000", "", "")
  },
  "7307.93": {
    AE: ae("730793000000", 5, "X", "", ""),
    SG: sg("73079390", "73079310 if the internal diameter is under 150 mm, otherwise 73079390: both nil.", "\uC548\uC9C0\uB984 150mm \uBBF8\uB9CC\uC774\uBA74 73079310, \uC544\uB2C8\uBA74 73079390 (\uB458 \uB2E4 \uBB34\uC138)")
  },
  "7307.91": {
    AE: ae("730791000000", 5, "X", "", ""),
    SG: sg("73079190", "73079110 if the internal diameter is under 150 mm, otherwise 73079190: both nil.", "\uC548\uC9C0\uB984 150mm \uBBF8\uB9CC\uC774\uBA74 73079110, \uC544\uB2C8\uBA74 73079190 (\uB458 \uB2E4 \uBB34\uC138)")
  },
  "6804.21": {
    AE: ae("680421000000", 5, "C", "", ""),
    SG: sg("68042100", "", "")
  },
  "7312.10": {
    AE: ae("731210900000", 5, "X", "731210900000 = ropes and cables, not electrically insulated.", "731210900000 = \uC804\uAE30 \uC808\uC5F0\uD558\uC9C0 \uC54A\uC740 \uB85C\uD504\xB7\uCF00\uC774\uBE14"),
    SG: sg("73121099", "73121010 for locked-coil, flattened-strand or non-rotating rope.", "\uB85D\uCF54\uC77C\xB7\uC774\uD615 \uC2A4\uD2B8\uB79C\uB4DC\xB7\uBE44\uC790\uC804 \uB85C\uD504\uB294 73121010")
  },
  "8504.21": {
    AE: ae("850421000000", 5, "C", "", ""),
    SG: sg("85042199", "85042192/93 if over 10 kVA with a high-side voltage of 110 kV or more / 66\u2013110 kV.", "10kVA \uCD08\uACFC\uC774\uACE0 1\uCC28 \uC804\uC555 110kV \uC774\uC0C1\xB766~110kV\uBA74 85042192\xB793")
  },
  "8504.22": {
    AE: ae("850422000000", 5, "C", "", ""),
    SG: sg("85042299", "85042299 = high-side voltage under 66 kV (66\u2013110 kV: 85042293, 110 kV or more: 85042292).", "85042299 = 1\uCC28 \uC804\uC555 66kV \uBBF8\uB9CC (66~110kV 85042293, 110kV \uC774\uC0C1 85042292)")
  },
  "8504.34": {
    AE: ae("850434000000", 5, "C", "", ""),
    SG: sg("85043419", "85043419 = other transformers over 500 kVA up to 15,000 kVA.", "85043419 = 500kVA \uCD08\uACFC 15,000kVA \uC774\uD558 \uAE30\uD0C0 \uBCC0\uC555\uAE30")
  },
  "8535.21": {
    AE: ae("853521000000", 5, "X", "", ""),
    SG: sg("85352190", "85352110 if moulded-case type.", "\uBAB0\uB4DC \uCF00\uC774\uC2A4\uD615\uC774\uBA74 85352110")
  },
  "8504.50": {
    AE: ae("850450900000", 0, "A", "Other inductors 850450900000 (power-supply inductors for computers/telecom: 850450100000, also 0%).", "\uAE30\uD0C0 \uC720\uB3C4\uC790 850450900000 (\uCEF4\uD4E8\uD130\xB7\uD1B5\uC2E0 \uC804\uC6D0\uC6A9 850450100000\uB3C4 0%)"),
    SG: sg("85045093", "By rating: up to 2,500 kVA 85045093, 2,500\u201310,000 kVA 85045094, above 85045095.", "\uC6A9\uB7C9\uBCC4: 2,500kVA \uC774\uD558 85045093, 2,500~10,000kVA 85045094, \uADF8 \uC774\uC0C1 85045095")
  },
  "8302.30": {
    AE: ae("830230000000", 5, "C", "", "", { alerts: [{ id: "ae-ecas-parts", name: n3("ECAS conformity certificate (vehicle spare parts)", "ECAS \uC801\uD569\uC131 \uC778\uC99D\uC11C (\uC790\uB3D9\uCC28 \uBD80\uD488)"), text: n3("Motor-vehicle spare parts are regulated by the UAE Ministry of Industry and Advanced Technology (Cabinet Resolution 12 of 2018): an ECAS conformity certificate is needed before sale. A UAE-licensed importer, distributor or the manufacturer applies through MoIAT digital services (registration AED 620, technical review AED 500, certificate AED 2,500). The supplier provides test reports and specifications.", "\uC790\uB3D9\uCC28 \uBD80\uD488\uC740 UAE \uC0B0\uC5C5\uCCA8\uB2E8\uAE30\uC220\uBD80(MoIAT) \uADDC\uC81C \uD488\uBAA9\uC785\uB2C8\uB2E4(\uB0B4\uAC01 \uACB0\uC758 12/2018). \uD310\uB9E4 \uC804\uC5D0 ECAS \uC801\uD569\uC131 \uC778\uC99D\uC11C\uAC00 \uC788\uC5B4\uC57C \uD558\uACE0, UAE \uB77C\uC774\uC120\uC2A4\uAC00 \uC788\uB294 \uC218\uC785\xB7\uC720\uD1B5\uC0AC\uB098 \uC81C\uC870\uC0AC\uAC00 MoIAT \uC804\uC790 \uC11C\uBE44\uC2A4\uB85C \uC2E0\uCCAD\uD569\uB2C8\uB2E4(\uB4F1\uB85D 620, \uAE30\uC220 \uAC80\uD1A0 500, \uC778\uC99D\uC11C \uBC1C\uAE09 2,500\uB514\uB974\uD568). \uACF5\uAE09\uC0AC\uB294 \uC2DC\uD5D8\uC131\uC801\uC11C\uC640 \uC0AC\uC591\uC11C\uB97C \uBCF4\uB0B4 \uC90D\uB2C8\uB2E4"), source: { title: "UAE MoIAT: Issue Conformity Certificates for Regulated Products \xB7 Cabinet Resolution No. 12 of 2018 (vehicle spare parts)", url: "https://moiat.gov.ae/en/services/issue-conformity-certificates-for-regulated-products" } }] }),
    SG: sg("83023090", "", "")
  },
  "8409.91": {
    AE: ae("840991100000", 5, "C", "Pistons and piston rings 840991100000; all 8409.91 lines have the same rates.", "\uD53C\uC2A4\uD1A4\xB7\uD53C\uC2A4\uD1A4 \uB9C1 840991100000, 8409.91 \uC804 \uC904 \uC138\uC728 \uAC19\uC74C", { alerts: [{ id: "ae-ecas-parts", name: n3("ECAS conformity certificate (vehicle spare parts)", "ECAS \uC801\uD569\uC131 \uC778\uC99D\uC11C (\uC790\uB3D9\uCC28 \uBD80\uD488)"), text: n3("Motor-vehicle spare parts are regulated by the UAE Ministry of Industry and Advanced Technology (Cabinet Resolution 12 of 2018): an ECAS conformity certificate is needed before sale. A UAE-licensed importer, distributor or the manufacturer applies through MoIAT digital services (registration AED 620, technical review AED 500, certificate AED 2,500). The supplier provides test reports and specifications.", "\uC790\uB3D9\uCC28 \uBD80\uD488\uC740 UAE \uC0B0\uC5C5\uCCA8\uB2E8\uAE30\uC220\uBD80(MoIAT) \uADDC\uC81C \uD488\uBAA9\uC785\uB2C8\uB2E4(\uB0B4\uAC01 \uACB0\uC758 12/2018). \uD310\uB9E4 \uC804\uC5D0 ECAS \uC801\uD569\uC131 \uC778\uC99D\uC11C\uAC00 \uC788\uC5B4\uC57C \uD558\uACE0, UAE \uB77C\uC774\uC120\uC2A4\uAC00 \uC788\uB294 \uC218\uC785\xB7\uC720\uD1B5\uC0AC\uB098 \uC81C\uC870\uC0AC\uAC00 MoIAT \uC804\uC790 \uC11C\uBE44\uC2A4\uB85C \uC2E0\uCCAD\uD569\uB2C8\uB2E4(\uB4F1\uB85D 620, \uAE30\uC220 \uAC80\uD1A0 500, \uC778\uC99D\uC11C \uBC1C\uAE09 2,500\uB514\uB974\uD568). \uACF5\uAE09\uC0AC\uB294 \uC2DC\uD5D8\uC131\uC801\uC11C\uC640 \uC0AC\uC591\uC11C\uB97C \uBCF4\uB0B4 \uC90D\uB2C8\uB2E4"), source: { title: "UAE MoIAT: Issue Conformity Certificates for Regulated Products \xB7 Cabinet Resolution No. 12 of 2018 (vehicle spare parts)", url: "https://moiat.gov.ae/en/services/issue-conformity-certificates-for-regulated-products" } }] }),
    SG: sg("84099146", "Pistons 50\u2013155 mm for car engines 84099146; piston rings 84099148.", "\uD53C\uC2A4\uD1A4 \uC9C0\uB984 50~155mm \uC2B9\uC6A9\uCC28 \uC5D4\uC9C4\uC6A9 84099146, \uD53C\uC2A4\uD1A4 \uB9C1 84099148")
  },
  "8409.99": {
    AE: ae("840999000001", 5, "C", "Pistons 840999000001 (cylinders 0002, valves 0004, other 9999: same rate).", "\uD53C\uC2A4\uD1A4 840999000001 (\uC2E4\uB9B0\uB354 0002\xB7\uBC38\uBE0C 0004\xB7\uAE30\uD0C0 9999\uB3C4 \uC138\uC728 \uAC19\uC74C)", { alerts: [{ id: "ae-ecas-parts", name: n3("ECAS conformity certificate (vehicle spare parts)", "ECAS \uC801\uD569\uC131 \uC778\uC99D\uC11C (\uC790\uB3D9\uCC28 \uBD80\uD488)"), text: n3("Motor-vehicle spare parts are regulated by the UAE Ministry of Industry and Advanced Technology (Cabinet Resolution 12 of 2018): an ECAS conformity certificate is needed before sale. A UAE-licensed importer, distributor or the manufacturer applies through MoIAT digital services (registration AED 620, technical review AED 500, certificate AED 2,500). The supplier provides test reports and specifications.", "\uC790\uB3D9\uCC28 \uBD80\uD488\uC740 UAE \uC0B0\uC5C5\uCCA8\uB2E8\uAE30\uC220\uBD80(MoIAT) \uADDC\uC81C \uD488\uBAA9\uC785\uB2C8\uB2E4(\uB0B4\uAC01 \uACB0\uC758 12/2018). \uD310\uB9E4 \uC804\uC5D0 ECAS \uC801\uD569\uC131 \uC778\uC99D\uC11C\uAC00 \uC788\uC5B4\uC57C \uD558\uACE0, UAE \uB77C\uC774\uC120\uC2A4\uAC00 \uC788\uB294 \uC218\uC785\xB7\uC720\uD1B5\uC0AC\uB098 \uC81C\uC870\uC0AC\uAC00 MoIAT \uC804\uC790 \uC11C\uBE44\uC2A4\uB85C \uC2E0\uCCAD\uD569\uB2C8\uB2E4(\uB4F1\uB85D 620, \uAE30\uC220 \uAC80\uD1A0 500, \uC778\uC99D\uC11C \uBC1C\uAE09 2,500\uB514\uB974\uD568). \uACF5\uAE09\uC0AC\uB294 \uC2DC\uD5D8\uC131\uC801\uC11C\uC640 \uC0AC\uC591\uC11C\uB97C \uBCF4\uB0B4 \uC90D\uB2C8\uB2E4"), source: { title: "UAE MoIAT: Issue Conformity Certificates for Regulated Products \xB7 Cabinet Resolution No. 12 of 2018 (vehicle spare parts)", url: "https://moiat.gov.ae/en/services/issue-conformity-certificates-for-regulated-products" } }] }),
    SG: sg("84099946", "Pistons 50\u2013155 mm for vehicle diesel engines 84099946; cylinder liners 84099943/44, rings 84099948.", "\uCC28\uB7C9 \uB514\uC824 \uC5D4\uC9C4\uC6A9 \uD53C\uC2A4\uD1A4(50~155mm) 84099946, \uC2E4\uB9B0\uB354 \uB77C\uC774\uB108 84099943\xB744, \uB9C1 84099948")
  },
  "8511.90": {
    AE: ae("851190000000", 5, "C", "", "", { alerts: [{ id: "ae-ecas-parts", name: n3("ECAS conformity certificate (vehicle spare parts)", "ECAS \uC801\uD569\uC131 \uC778\uC99D\uC11C (\uC790\uB3D9\uCC28 \uBD80\uD488)"), text: n3("Motor-vehicle spare parts are regulated by the UAE Ministry of Industry and Advanced Technology (Cabinet Resolution 12 of 2018): an ECAS conformity certificate is needed before sale. A UAE-licensed importer, distributor or the manufacturer applies through MoIAT digital services (registration AED 620, technical review AED 500, certificate AED 2,500). The supplier provides test reports and specifications.", "\uC790\uB3D9\uCC28 \uBD80\uD488\uC740 UAE \uC0B0\uC5C5\uCCA8\uB2E8\uAE30\uC220\uBD80(MoIAT) \uADDC\uC81C \uD488\uBAA9\uC785\uB2C8\uB2E4(\uB0B4\uAC01 \uACB0\uC758 12/2018). \uD310\uB9E4 \uC804\uC5D0 ECAS \uC801\uD569\uC131 \uC778\uC99D\uC11C\uAC00 \uC788\uC5B4\uC57C \uD558\uACE0, UAE \uB77C\uC774\uC120\uC2A4\uAC00 \uC788\uB294 \uC218\uC785\xB7\uC720\uD1B5\uC0AC\uB098 \uC81C\uC870\uC0AC\uAC00 MoIAT \uC804\uC790 \uC11C\uBE44\uC2A4\uB85C \uC2E0\uCCAD\uD569\uB2C8\uB2E4(\uB4F1\uB85D 620, \uAE30\uC220 \uAC80\uD1A0 500, \uC778\uC99D\uC11C \uBC1C\uAE09 2,500\uB514\uB974\uD568). \uACF5\uAE09\uC0AC\uB294 \uC2DC\uD5D8\uC131\uC801\uC11C\uC640 \uC0AC\uC591\uC11C\uB97C \uBCF4\uB0B4 \uC90D\uB2C8\uB2E4"), source: { title: "UAE MoIAT: Issue Conformity Certificates for Regulated Products \xB7 Cabinet Resolution No. 12 of 2018 (vehicle spare parts)", url: "https://moiat.gov.ae/en/services/issue-conformity-certificates-for-regulated-products" } }] }),
    SG: sg("85119020", "", "")
  },
  "8512.90": {
    AE: ae("851290000000", 5, "C", "", "", { alerts: [{ id: "ae-ecas-parts", name: n3("ECAS conformity certificate (vehicle spare parts)", "ECAS \uC801\uD569\uC131 \uC778\uC99D\uC11C (\uC790\uB3D9\uCC28 \uBD80\uD488)"), text: n3("Motor-vehicle spare parts are regulated by the UAE Ministry of Industry and Advanced Technology (Cabinet Resolution 12 of 2018): an ECAS conformity certificate is needed before sale. A UAE-licensed importer, distributor or the manufacturer applies through MoIAT digital services (registration AED 620, technical review AED 500, certificate AED 2,500). The supplier provides test reports and specifications.", "\uC790\uB3D9\uCC28 \uBD80\uD488\uC740 UAE \uC0B0\uC5C5\uCCA8\uB2E8\uAE30\uC220\uBD80(MoIAT) \uADDC\uC81C \uD488\uBAA9\uC785\uB2C8\uB2E4(\uB0B4\uAC01 \uACB0\uC758 12/2018). \uD310\uB9E4 \uC804\uC5D0 ECAS \uC801\uD569\uC131 \uC778\uC99D\uC11C\uAC00 \uC788\uC5B4\uC57C \uD558\uACE0, UAE \uB77C\uC774\uC120\uC2A4\uAC00 \uC788\uB294 \uC218\uC785\xB7\uC720\uD1B5\uC0AC\uB098 \uC81C\uC870\uC0AC\uAC00 MoIAT \uC804\uC790 \uC11C\uBE44\uC2A4\uB85C \uC2E0\uCCAD\uD569\uB2C8\uB2E4(\uB4F1\uB85D 620, \uAE30\uC220 \uAC80\uD1A0 500, \uC778\uC99D\uC11C \uBC1C\uAE09 2,500\uB514\uB974\uD568). \uACF5\uAE09\uC0AC\uB294 \uC2DC\uD5D8\uC131\uC801\uC11C\uC640 \uC0AC\uC591\uC11C\uB97C \uBCF4\uB0B4 \uC90D\uB2C8\uB2E4"), source: { title: "UAE MoIAT: Issue Conformity Certificates for Regulated Products \xB7 Cabinet Resolution No. 12 of 2018 (vehicle spare parts)", url: "https://moiat.gov.ae/en/services/issue-conformity-certificates-for-regulated-products" } }] }),
    SG: sg("85129020", "85129020 = parts of motor-vehicle lighting, signalling and wipers.", "85129020 = \uC790\uB3D9\uCC28 \uB4F1\uD654\xB7\uC2E0\uD638\xB7\uC640\uC774\uD37C \uBD80\uD488")
  },
  "8708.99": {
    AE: ae("870899000000", 5, "A", "", "", { alerts: [{ id: "ae-ecas-parts", name: n3("ECAS conformity certificate (vehicle spare parts)", "ECAS \uC801\uD569\uC131 \uC778\uC99D\uC11C (\uC790\uB3D9\uCC28 \uBD80\uD488)"), text: n3("Motor-vehicle spare parts are regulated by the UAE Ministry of Industry and Advanced Technology (Cabinet Resolution 12 of 2018): an ECAS conformity certificate is needed before sale. A UAE-licensed importer, distributor or the manufacturer applies through MoIAT digital services (registration AED 620, technical review AED 500, certificate AED 2,500). The supplier provides test reports and specifications.", "\uC790\uB3D9\uCC28 \uBD80\uD488\uC740 UAE \uC0B0\uC5C5\uCCA8\uB2E8\uAE30\uC220\uBD80(MoIAT) \uADDC\uC81C \uD488\uBAA9\uC785\uB2C8\uB2E4(\uB0B4\uAC01 \uACB0\uC758 12/2018). \uD310\uB9E4 \uC804\uC5D0 ECAS \uC801\uD569\uC131 \uC778\uC99D\uC11C\uAC00 \uC788\uC5B4\uC57C \uD558\uACE0, UAE \uB77C\uC774\uC120\uC2A4\uAC00 \uC788\uB294 \uC218\uC785\xB7\uC720\uD1B5\uC0AC\uB098 \uC81C\uC870\uC0AC\uAC00 MoIAT \uC804\uC790 \uC11C\uBE44\uC2A4\uB85C \uC2E0\uCCAD\uD569\uB2C8\uB2E4(\uB4F1\uB85D 620, \uAE30\uC220 \uAC80\uD1A0 500, \uC778\uC99D\uC11C \uBC1C\uAE09 2,500\uB514\uB974\uD568). \uACF5\uAE09\uC0AC\uB294 \uC2DC\uD5D8\uC131\uC801\uC11C\uC640 \uC0AC\uC591\uC11C\uB97C \uBCF4\uB0B4 \uC90D\uB2C8\uB2E4"), source: { title: "UAE MoIAT: Issue Conformity Certificates for Regulated Products \xB7 Cabinet Resolution No. 12 of 2018 (vehicle spare parts)", url: "https://moiat.gov.ae/en/services/issue-conformity-certificates-for-regulated-products" } }] }),
    SG: sg("87089980", "Motor-vehicle parts are not dutiable: only vehicles (8702, 8703, 8706, 8707, 8711) are on the dutiable list.", "\uC790\uB3D9\uCC28 \uBD80\uD488\uC740 \uACFC\uC138 \uB300\uC0C1\uC774 \uC544\uB2D8: \uACFC\uC138 \uBAA9\uB85D\uC5D0\uB294 \uC644\uC131\uCC28(8702\xB78703\xB78706\xB78707\xB78711)\uB9CC \uC788\uC74C")
  },
  "8202.39": {
    AE: ae("820239000000", 5, "C", "", ""),
    SG: sg("82023900", "", "")
  },
  "8209.00": {
    AE: ae("820900000000", 5, "C", "", ""),
    SG: sg("82090000", "", "")
  },
  "8207.40": {
    AE: ae("820740000000", 5, "C", "", ""),
    SG: sg("82074000", "", "")
  },
  "6805.10": {
    AE: ae("680510000000", 5, "X", "", ""),
    SG: sg("68051000", "", "")
  },
  "8311.20": {
    AE: ae("831120000000", 5, "C", "", ""),
    SG: sg("83112090", "8311202x only for high-carbon high-chromium alloy steel cored wire.", "8311202x\uB294 \uACE0\uD0C4\uC18C\xB7\uACE0\uD06C\uB86C \uD569\uAE08\uAC15 \uCF54\uC5B4\uB4DC \uC640\uC774\uC5B4\uB9CC")
  },
  "8515.80": {
    AE: ae("851580000001", 5, "C", "Laser welding machines 851580000001; all 8515.80 lines 5%.", "\uB808\uC774\uC800 \uC6A9\uC811\uAE30 851580000001, 8515.80 \uC804 \uC904 5%"),
    SG: sg("85158090", "", "", { alerts: SG_LASER })
  },
  "8458.11": {
    AE: ae("845811000000", 5, "C", "", ""),
    SG: sg("84581190", "84581110 if spindle power is 4 kW or less.", "\uC8FC\uCD95 \uCD9C\uB825 4kW \uC774\uD558\uBA74 84581110")
  },
  "8457.10": {
    AE: ae("845710000000", 5, "C", "", ""),
    SG: sg("84571090", "84571010 if spindle power is 4 kW or less.", "\uC8FC\uCD95 \uCD9C\uB825 4kW \uC774\uD558\uBA74 84571010")
  },
  "8462.62": {
    AE: ae("846262000000", 5, "C", "", ""),
    SG: sg("84626219", "Numerically controlled (servo) press 84626219; not numerically controlled 84626299.", "\uC218\uCE58\uC81C\uC5B4(\uC11C\uBCF4) \uD504\uB808\uC2A4 84626219, \uC218\uCE58\uC81C\uC5B4\uAC00 \uC544\uB2C8\uBA74 84626299")
  },
  "8413.40": {
    AE: ae("841340000000", 5, "C", "", ""),
    SG: sg("84134000", "Stand-alone or trailer concrete pump (a concrete-pump lorry is a vehicle of 8705).", "\uB3C5\uB9BD\uD615\xB7\uD2B8\uB808\uC77C\uB7EC\uD615 \uCF58\uD06C\uB9AC\uD2B8 \uD38C\uD504 (\uD38C\uD504\uCE74\uB294 8705 \uCC28\uB7C9)")
  },
  "8426.91": {
    AE: ae("842691000000", 5, "C", "", ""),
    SG: sg("84269100", "Not an import-controlled item. After import the owner registers the lifting machine with the Ministry of Manpower through an Authorised Examiner before use.", "\uC218\uC785 \uADDC\uC81C \uD488\uBAA9 \uC544\uB2D8. \uC218\uC785 \uB4A4 \uC4F0\uAE30 \uC804\uC5D0 \uC18C\uC720\uC790\uAC00 \uC778\uB825\uBD80(MOM)\uC5D0 \uACF5\uC778 \uAC80\uC0AC\uC790\uB97C \uD1B5\uD574 \uC591\uC911 \uAE30\uACC4\uB85C \uB4F1\uB85D")
  },
  "8430.69": {
    AE: ae("843069900000", 5, "C", "Other, not self-propelled 843069900000 (fixed drilling platforms 843069100000: same rate).", "\uAE30\uD0C0 \uBE44\uC790\uC8FC\uC2DD 843069900000 (\uACE0\uC815\uC2DD \uC2DC\uCD94 \uD50C\uB7AB\uD3FC 843069100000\uB3C4 \uC138\uC728 \uAC19\uC74C)"),
    SG: sg("84306900", "", "")
  },
  "8431.49": {
    AE: ae("843149000000", 5, "C", "", ""),
    SG: sg("84314990", "84314910 if the part is for cranes of 8426.", "8426 \uD06C\uB808\uC778 \uBD80\uD488\uC774\uBA74 84314910")
  },
  "8419.50": {
    AE: ae("841950000000", 5, "C", "", ""),
    SG: sg("84195092", "84195092 = not electrically operated (electrically operated: 84195091).", "84195092 = \uC804\uAE30\uC2DD\uC774 \uC544\uB2CC \uAC83 (\uC804\uAE30\uC2DD\uC740 84195091)")
  },
  "8414.10": {
    AE: ae("841410000000", 5, "C", "", ""),
    SG: sg("84141000", "", "", { alerts: SG_VAC })
  },
  "7307.23": {
    AE: ae("730723000000", 5, "X", "", ""),
    SG: sg("73072390", "73072310 if the internal diameter is under 150 mm.", "\uC548\uC9C0\uB984 150mm \uBBF8\uB9CC\uC774\uBA74 73072310")
  },
  "7307.29": {
    AE: ae("730729000000", 5, "X", "", ""),
    SG: sg("73072910", "Instrumentation tube fittings (under 150 mm) 73072910; larger 73072990.", "\uACC4\uC7A5\uC6A9 \uD29C\uBE0C \uD53C\uD305(150mm \uBBF8\uB9CC) 73072910, \uB354 \uD06C\uBA74 73072990")
  },
  "7412.10": {
    AE: ae("741210009999", 5, "C", "Other copper fittings 741210009999 (joints 0001, elbows 0002, sleeves 0003: same rate).", "\uAE30\uD0C0 \uB3D9 \uC774\uC74C\uC1E0 741210009999 (\uC870\uC778\uD2B8 0001\xB7\uC5D8\uBCF4 0002\xB7\uC2AC\uB9AC\uBE0C 0003\uB3C4 \uC138\uC728 \uAC19\uC74C)"),
    SG: sg("74121000", "", "")
  }
};

// frontend_react/src/workspace/data/trade.js
var FX = {
  asOf: "2026-12-02",
  perUSD: {
    USD: 1,
    KRW: 1326.2,
    EUR: 0.9207,
    JPY: 160.85,
    CNY: 6.6616,
    TWD: 32.991,
    // 2026-12-04 추가: MXN은 멕시코 중앙은행 FIX(2026-12-03), 나머지는 체코 중앙은행 고시(2026-12-03) 교차 환율
    MXN: 19.6772,
    CAD: 1.4264,
    GBP: 0.7704,
    THB: 33.815,
    IDR: 18410,
    TRY: 50.88,
    // 2026-12-05 추가: INR은 유럽중앙은행 고시 교차 환율(2026-12-04), SAR은 사우디 중앙은행 고정 환율 3.75
    INR: 92.98,
    SAR: 3.75,
    // 2026-12-06 추가: VND는 베트남 중앙은행(SBV) 중심 환율 2026-12-04 (베트남 도착항 비용 계산용)
    VND: 25700,
    // 2026-12-07 추가: AED는 UAE 중앙은행 고정 환율 3.6725, SGD는 유럽중앙은행 고시 교차 환율(2026-12-04: 1유로 = 1.4002 SGD = 1.0801 USD)
    AED: 3.6725,
    SGD: 1.2964
  },
  source: { title: "Seoul FX market close 2026-12-02 (SNM News) \xB7 CBC Taiwan interbank close \xB7 Banxico FIX \xB7 Czech National Bank (2026-12-03) \xB7 State Bank of Vietnam central rate (2026-12-04)", url: "https://www.snmnews.com/news/articleView.html?idxno=578235" }
};
var taric3 = (code) => ({ title: `EU TARIC ${code} / KR (2026-12-03)`, url: `https://ec.europa.eu/taxation_customs/dds2/taric/measures.jsp?Lang=en&SimDate=20261203&Area=KR&Taric=${code}&LangDescr=en` });
var jp = (ch) => ({ title: `Japan Customs: Tariff Schedule as of 2026-12-03, Ch.${ch}`, url: `https://www.customs.go.jp/english/tariff/2026_12_03/data/e_${ch}.htm` });
var TW_SRC = { title: "\u8CA1\u653F\u90E8 \u6D77\u95DC\u9032\u53E3\u7A05\u5247 (2014 consolidated + amendments to 2026-01-28)", url: "https://law-out.mof.gov.tw/LawContent.aspx?id=FL006328" };
var CN_2026 = { title: "\u4E2D\u56FD \u8D22\u653F\u90E8 \u8FDB\u51FA\u53E3\u7A0E\u5219(2026) \xB7 2026\u5E74\u5173\u7A0E\u8C03\u6574\u65B9\u6848 \u9644\u4EF66 (\u534F\u5B9A\u7A0E\u7387)", url: "https://gss.mof.gov.cn/gzdt/zhengcefabu/202512/t20251231_3981044.htm" };
var CN_VAT = { title: "\u4E2D\u534E\u4EBA\u6C11\u5171\u548C\u56FD\u589E\u503C\u7A0E\u6CD5 \u7B2C\u5341\u6761 (\u8FDB\u53E3\u8D27\u7269 13%, from 2026-01-01)", url: "https://jiangsu.chinatax.gov.cn/art/2024/12/25/art_23636_282.html" };
var TW_FEE = { title: "\u95DC\u52D9\u7F72 \u57FA\u9686\u95DC\uFF1A\u63A8\u5EE3\u8CBF\u6613\u670D\u52D9\u8CBB 0.04%\xB7\u71DF\u696D\u7A05 5% (2026-03-31)", url: "https://web.customs.gov.tw/ekeelung/singlehtml/9bde8042885241438d4825eaf22f4a9f" };
var n4 = (en, ko) => ({ en, ko });
var IN_SRC = { title: "CBIC Customs Tariff ch.84 \xB7 Finance Bill 2025/2026 \xB7 Notfn 151/152-2009 (India\u2013Korea CEPA) \xB7 IGST 9/2025 (2026-12-04)", url: "https://www.cbic.gov.in/entities/cbic-content-mst/MTcyNDYy" };
var VN_SRC = { title: "Ngh\u1ECB \u0111\u1ECBnh 26/2023/N\u0110-CP Ph\u1EE5 l\u1EE5c II (MFN) \xB7 125/2022 (VKFTA) \xB7 RCEP \xB7 174/2025 (VAT 8% to 2026-12-31)", url: "https://vanban.chinhphu.vn/?pageid=27160&docid=208020" };
var SA_SRC = { title: "ZATCA: Guideline on Imports and Exports under VAT (15%) \xB7 Integrated Customs Tariff", url: "https://zatca.gov.sa/en/HelpCenter/guidelines/Documents/Guideline-on-Imports-and-Exports-under-VAT-Provision.pdf" };
var SABER_SRC = { title: "GCC Freight: SABER 2026 changes (secondary)", url: "https://gcc-freight.com/en/blog/saber-certificate-changes-saudi-arabia/" };
var TARIFF = {
  "8507.90": {
    US: {
      mfn: 3.4,
      pref: 0,
      prefName: "KORUS",
      source: { title: "USITC HTS 8507.90.80.00", url: "https://hts.usitc.gov/reststop/search?keyword=8507.90.80" },
      extra: [{
        id: "s232auto",
        allIn: 15,
        status: "in force",
        needsCheck: false,
        name: n4("Section 232 auto parts (Korea, all-in 15%)", "Section 232 \uC790\uB3D9\uCC28\uBD80\uD488 (\uD55C\uAD6D\uC0B0 \uD569\uACC4 15%)"),
        source: { title: "90 FR 55964: U.S.-Korea Strategic Trade and Investment Deal", url: "https://www.govinfo.gov/content/pkg/FR-2025-12-04/html/2025-21940.htm" }
      }],
      note: n4(
        "8507.90.80 is on the Section 232 auto-parts list: about 15% all-in for Korean origin. The forced-labor Section 301 duty is waived for 232 goods (CSMS 69326983). A Dec 2026 proposal for an excess-capacity Section 301 duty would also exempt 232 goods. If classified as 7616.99 instead, the 50% aluminium 232 duty applies, get a CBP ruling.",
        "8507.90.80\uC740 232\uC870 \uC790\uB3D9\uCC28\uBD80\uD488 \uBAA9\uB85D \uB300\uC0C1\uC73C\uB85C \uD55C\uAD6D\uC0B0 \uD569\uACC4 \uC57D 15%\uC785\uB2C8\uB2E4. \uAC15\uC81C\uB178\uB3D9 301\uC870\uB294 232 \uB300\uC0C1\uC774\uB77C \uBA74\uC81C(CSMS 69326983). 2026-12 \uC81C\uC548\uB41C \uACFC\uC789\uC0DD\uC0B0 301\uC870\uB3C4 232 \uB300\uC0C1\uC740 \uC81C\uC678\uC548. 7616.99\uB85C \uBD84\uB958\uB418\uBA74 \uC54C\uB8E8\uBBF8\uB284 232\uC870 50%\uAC00 \uBD99\uC73C\uBBC0\uB85C CBP \uC0AC\uC804\uC2EC\uC0AC \uAD8C\uC7A5"
      )
    },
    DE: { mfn: 2.7, pref: 0, prefName: "EU\u2013Korea FTA", source: taric3("8507908090") },
    CN: {
      mfn: 5,
      pref: 1.6,
      prefName: "China\u2013Korea FTA",
      source: CN_2026,
      note: n4("8507.9090 (lead-acid 8507.9010 excluded): MFN 8%, 2026 provisional 5%, Korea\u2013China FTA 1.6% (RCEP 4%). Import VAT 13%.", "8507.9090 (\uB0A9\uCD95\uC804\uC9C0\uC6A9 8507.9010 \uC81C\uC678): \uC77C\uBC18 8%, 2026 \uC7A0\uC815 5%, \uD55C-\uC911 FTA 1.6% (RCEP 4%). \uC218\uC785 \uBD80\uAC00\uC138 13%")
    },
    JP: { mfn: 0, pref: 0, prefName: null, source: jp(85) },
    TW: { mfn: 5, pref: null, prefName: null, source: TW_SRC, note: n4("CCC 8507.90.00.00, Column 1 5% (Korea has no FTA with Taiwan).", "CCC 8507.90.00.00, \uC81C1\uB780 5% (\uD55C\uAD6D-\uB300\uB9CC FTA \uC5C6\uC74C)") }
  },
  "7616.99": {
    US: {
      mfn: 2.5,
      pref: 0,
      prefName: "KORUS",
      source: { title: "USITC HTS 7616.99.51", url: "https://hts.usitc.gov/reststop/search?keyword=7616.99.51" },
      extra: [{
        id: "s232al",
        rate: 50,
        status: "in force",
        needsCheck: false,
        name: n4("Section 232 aluminium (50% of full value)", "Section 232 \uC54C\uB8E8\uBBF8\uB284 (\uBB3C\uD488 \uC804\uCCB4 \uAC00\uACA9\uC758 50%)"),
        source: { title: "Proclamation 11021, Annexes I-A to IV", url: "https://www.whitehouse.gov/wp-content/uploads/2026/04/ANNEXES-I-A-I-B-II-III-IV.pdf" }
      }],
      note: n4(
        "7616.99.51.90 is in Annex I-A: 50% on the full customs value, collected on top of the KORUS rate. Forced-labor 301 waived (aluminium derivative).",
        "7616.99.51.90\uC740 Annex I-A \uB300\uC0C1: \uBB3C\uD488 \uC804\uCCB4 \uAC00\uACA9\uC758 50%\uAC00 KORUS \uC138\uC728\uACFC \uBCC4\uB3C4\uB85C \uBD99\uC2B5\uB2C8\uB2E4. \uAC15\uC81C\uB178\uB3D9 301\uC870\uB294 \uBA74\uC81C"
      )
    },
    DE: {
      mfn: 6,
      pref: 0,
      prefName: "EU\u2013Korea FTA",
      source: taric3("7616999099"),
      alerts: [{
        id: "cbam",
        name: n4("CBAM applies (aluminium)", "CBAM \uB300\uC0C1 (\uC54C\uB8E8\uBBF8\uB284)"),
        text: n4(
          "EU importers report embedded emissions for 2026 imports and must surrender CBAM certificates for them by 2027-09-30 (certificate sales start 2027-02-01). Importers under 50 t/year are exempt.",
          "EU \uC218\uC785\uC790\uAC00 2026\uB144 \uC218\uC785\uBD84\uC758 \uB0B4\uC7AC \uBC30\uCD9C\uB7C9\uC744 \uC2E0\uACE0\uD558\uACE0 2027-09-30\uAE4C\uC9C0 CBAM \uC778\uC99D\uC11C\uB97C \uC81C\uCD9C\uD574\uC57C \uD569\uB2C8\uB2E4 (\uC778\uC99D\uC11C \uD310\uB9E4\uB294 2027-02-01\uBD80\uD130). \uC5F0 50\uD1A4 \uC774\uD558 \uC218\uC785\uC790\uB294 \uBA74\uC81C"
        ),
        source: { title: "Regulation (EU) 2023/956 (CBAM), consolidated 2025-10-20, Annex I", url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02023R0956-20251020" }
      }]
    },
    CN: {
      mfn: 8,
      pref: 4,
      prefName: "China\u2013Korea FTA",
      source: CN_2026,
      note: n4(
        "Industrial aluminium parts (brackets, heat sinks) fall under 7616.9910 \u201C\u5DE5\u4E1A\u7528\u201D: MFN 8%, Korea\u2013China FTA 4% in 2026 (RCEP 7.5%). Other aluminium articles (7616.9990) are 0% under the FTA. Import VAT 13%.",
        "\uBE0C\uB798\uD0B7\xB7\uBC29\uC5F4\uD310 \uAC19\uC740 \uACF5\uC5C5\uC6A9 \uC54C\uB8E8\uBBF8\uB284 \uBD80\uD488\uC740 7616.9910(\u5DE5\u4E1A\u7528): \uC77C\uBC18 8%, \uD55C-\uC911 FTA 2026\uB144 4% (RCEP 7.5%). \uADF8 \uBC16\uC758 \uC54C\uB8E8\uBBF8\uB284 \uC81C\uD488(7616.9990)\uC740 FTA 0%. \uC218\uC785 \uBD80\uAC00\uC138 13%"
      )
    },
    JP: { mfn: 3, pref: 1.4, prefName: "RCEP", source: jp(76), note: n4("General 4.1%, WTO 3%, RCEP (Korea) 1.4% in FY2026.", "\uC77C\uBC18 4.1%, WTO 3%, RCEP \uD55C\uAD6D 1.4% (2026 \uD68C\uACC4\uC5F0\uB3C4)") },
    TW: { mfn: 5, pref: null, prefName: null, source: TW_SRC, note: n4("CCC 7616.99.90.00 other aluminium articles, Column 1 5%.", "CCC 7616.99.90.00 \uAE30\uD0C0 \uC54C\uB8E8\uBBF8\uB284 \uC81C\uD488, \uC81C1\uB780 5%") }
  },
  "8480.71": {
    US: {
      mfn: 3.1,
      pref: 0,
      prefName: "KORUS",
      source: { title: "USITC HTS 8480.71.80", url: "https://hts.usitc.gov/reststop/search?keyword=8480.71.80" },
      extra: [{
        id: "s232steel",
        allIn: 15,
        status: "in force",
        needsCheck: false,
        name: n4("Section 232 steel derivative, Annex III (all-in 15%)", "Section 232 \uCCA0\uAC15 \uD30C\uC0DD\uD488 Annex III (\uD569\uACC4 15%)"),
        source: { title: "Proclamation 11032 (FR 2026-11314) Annex III", url: "https://public-inspection.federalregister.gov/2026-11314.pdf" }
      }],
      note: n4(
        "Annex III (until 2027-12-31): Column 1 + 232 = 15% if steel \u226515% by weight. The cap covers Column 1 + 232, so KORUS goods also total 15% (HTSUS ch.99 note 16, checked 2026-12-04). Reverts to 25% (Annex I-B) from 2028.",
        "Annex III (2027-12-31\uAE4C\uC9C0): \uCCA0\uAC15 \uD568\uB7C9 15% \uC774\uC0C1\uC774\uBA74 \uAE30\uBCF8\uC138\uC728 + 232 = 15%. KORUS\uB97C \uBC1B\uC544\uB3C4 \uD569\uACC4 15% (HTSUS 99\uB958 \uC8FC 16\uC73C\uB85C 2026-12-04 \uD655\uC778). 2028\uB144\uBD80\uD130 25%\uB85C \uD658\uC6D0"
      )
    },
    DE: { mfn: 1.7, pref: 0, prefName: "EU\u2013Korea FTA", source: taric3("8480710000") },
    CN: { mfn: 0, pref: 0, prefName: null, source: CN_2026, note: n4("8480.7190 (other injection/compression moulds): MFN 0%. Import VAT 13%.", "8480.7190 (\uAE30\uD0C0 \uC0AC\uCD9C\xB7\uC555\uCD95 \uAE08\uD615): \uC77C\uBC18 0%. \uC218\uC785 \uBD80\uAC00\uC138 13%") },
    JP: { mfn: 0, pref: 0, prefName: null, source: jp(84) },
    TW: { mfn: 2.5, pref: null, prefName: null, source: TW_SRC, note: n4("CCC 8480.71.00.90 other injection/compression moulds, Column 1 2.5%.", "CCC 8480.71.00.90 \uAE30\uD0C0 \uC0AC\uCD9C\xB7\uC555\uCD95 \uAE08\uD615, \uC81C1\uB780 2.5%") },
    IN: {
      mfn: 7.5,
      pref: 0,
      prefName: "India\u2013Korea CEPA",
      source: IN_SRC,
      extra: [{ id: "sws", ofDuty: 10, status: "in force", needsCheck: false, name: n4("Social Welfare Surcharge (10% of the duty paid)", "\uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138 (\uB0B8 \uAE30\uBCF8\uAD00\uC138\uC758 10%)"), source: IN_SRC }],
      note: n4(
        "8480.71.00: basic duty 7.5%, India\u2013Korea CEPA 0% (Notfn 151/152-2009), so the Social Welfare Surcharge (10% of the duty paid) is also 0. IGST 18% on value + duties (input credit for registered buyers).",
        "8480.71.00: \uAE30\uBCF8\uAD00\uC138 7.5%, \uD55C-\uC778\uB3C4 CEPA 0% (\uACE0\uC2DC 151\xB7152/2009)\uB77C \uC0AC\uD68C\uBCF5\uC9C0 \uBD80\uAC00\uC138(\uB0B8 \uAD00\uC138\uC758 10%)\uB3C4 0. IGST 18%(\uACFC\uC138\uAC00\uACA9+\uAD00\uC138 \uAE30\uC900, \uB4F1\uB85D \uC0AC\uC5C5\uC790\uB294 \uB9E4\uC785\uC138\uC561 \uACF5\uC81C)"
      ),
      alerts: [{
        id: "in-cepa-co",
        name: n4("CEPA certificate of origin", "CEPA \uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C"),
        text: n4("India\u2013Korea CEPA needs an institution-issued certificate of origin .", "\uD55C-\uC778\uB3C4 CEPA \uD61C\uD0DD\uC740 \uAE30\uAD00 \uBC1C\uAE09 \uC6D0\uC0B0\uC9C0\uC99D\uBA85\uC11C\uAC00 \uD544\uC694\uD569\uB2C8\uB2E4")
      }]
    },
    VN: {
      mfn: 0,
      pref: 0,
      prefName: "RCEP / Korea\u2013Vietnam FTA",
      source: VN_SRC,
      note: n4(
        "8480.71.90: MFN 0% (Decree 26/2023), RCEP (Korea schedule) 0%. VAT 8% until 2026-12-31 (Decree 174/2025), 10% from 2027.",
        "8480.71.90: \uCD5C\uD61C\uAD6D 0% (\uC2DC\uD589\uB839 26/2023), RCEP \uD55C\uAD6D \uC591\uD5C8 0%. \uBD80\uAC00\uC138 2026-12-31\uAE4C\uC9C0 8% (\uC2DC\uD589\uB839 174/2025), 2027\uB144\uBD80\uD130 10%"
      ),
      alerts: [{
        id: "vn-used",
        name: n4("Used moulds", "\uC911\uACE0 \uAE08\uD615"),
        text: n4("Used machinery and moulds have extra import conditions in Vietnam (age, quality). Check before quoting used moulds.", "\uC911\uACE0 \uAE30\uACC4\xB7\uAE08\uD615\uC740 \uBCA0\uD2B8\uB0A8 \uC218\uC785 \uC870\uAC74(\uC0AC\uC6A9 \uC5F0\uC218\xB7\uD488\uC9C8)\uC774 \uB530\uB85C \uC788\uC2B5\uB2C8\uB2E4. \uC911\uACE0 \uAE08\uD615 \uACAC\uC801 \uC804 \uD655\uC778")
      }]
    },
    SA: {
      mfn: 5,
      pref: null,
      prefName: null,
      source: SA_SRC,
      note: n4(
        "No FTA in force with Korea (Korea\u2013GCC FTA signed, not in force per fta.go.kr 2026-12-04). VAT 15% on customs value + duty.",
        "\uD55C\uAD6D\uACFC \uBC1C\uD6A8\uB41C FTA \uC5C6\uC74C (\uD55C-GCC FTA\uB294 \uC11C\uBA85\uB9CC, fta.go.kr 2026-12-04 \uAE30\uC900 \uBBF8\uBC1C\uD6A8). \uBD80\uAC00\uC138 15% (\uACFC\uC138\uAC00\uACA9+\uAD00\uC138)"
      ),
      alerts: [{
        id: "saber",
        name: n4("SABER shipment certificate", "SABER \uC120\uC801 \uC801\uD569\uC131 \uC778\uC99D"),
        text: n4(
          "Every shipment needs a SABER shipment certificate; from 2026-01-01 only the full 12-digit Saudi code is accepted, and some machinery needs a Ministry of Industry product declaration from mid-2026. Ask the Saudi importer to start SABER before shipping.",
          "\uBAA8\uB4E0 \uC120\uC801\uC5D0 SABER \uC120\uC801 \uC778\uC99D\uC774 \uD544\uC694\uD558\uACE0, 2026-01-01\uBD80\uD130 \uC0AC\uC6B0\uB514 12\uC790\uB9AC \uD488\uBAA9\uBC88\uD638\uB9CC \uBC1B\uC2B5\uB2C8\uB2E4. \uC77C\uBD80 \uAE30\uACC4\uB958\uB294 2026\uB144 \uC911\uBC18\uBD80\uD130 \uC0B0\uC5C5\uBD80 \uC81C\uD488 \uC2E0\uACE0\uB3C4 \uD544\uC694\uD569\uB2C8\uB2E4. \uC120\uC801 \uC804 \uC0AC\uC6B0\uB514 \uC218\uC785\uC790\uC5D0\uAC8C SABER \uC9C4\uD589\uC744 \uC694\uCCAD\uD558\uC138\uC694"
        ),
        source: SABER_SRC
      }]
    }
  }
};
Object.entries(KR_TARIFF).forEach(([hs, v]) => {
  TARIFF[hs] = { ...TARIFF[hs] || {}, KR: v };
});
Object.entries(TARIFF_V2).forEach(([hs, v]) => {
  TARIFF[hs] = { ...TARIFF[hs] || {}, ...v };
});
Object.entries(TARIFF_V3).forEach(([hs, v]) => {
  TARIFF[hs] = { ...TARIFF[hs] || {}, ...v };
});
Object.entries(TARIFF_V4).forEach(([hs, v]) => {
  TARIFF[hs] = { ...TARIFF[hs] || {}, ...v };
});
Object.entries(TARIFF_V5).forEach(([hs, v]) => {
  TARIFF[hs] = { ...TARIFF[hs] || {}, ...v };
});
var IMPORT_TAX = {
  US: {
    vat: 0,
    dutyBase: "FOB",
    source: { title: "CBP Dec. 26-14: MPF FY2027 (FR 2026-15530)", url: "https://public-inspection.federalregister.gov/2026-15530.pdf" },
    fees: [
      {
        id: "mpf",
        name: n4("Merchandise Processing Fee 0.3464%", "\uD1B5\uAD00 \uCC98\uB9AC \uC218\uC218\uB8CC(MPF) 0.3464%"),
        pct: 0.3464,
        minUsd: 34.58,
        maxUsd: 670.86,
        onValue: "FOB",
        source: { title: "CBP Dec. 26-14: MPF FY2027 (FR 2026-15530)", url: "https://public-inspection.federalregister.gov/2026-15530.pdf" }
      },
      { id: "hmf", name: n4("Harbor Maintenance Fee 0.125%", "\uD56D\uB9CC \uC720\uC9C0 \uC218\uC218\uB8CC(HMF) 0.125%"), pct: 0.125, seaOnly: true, onValue: "FOB" }
    ]
  },
  DE: { vat: 19, dutyBase: "CIF", recoverable: true, source: { title: "Zoll: Einfuhrumsatzsteuer", url: "https://www.zoll.de/DE/Fachthemen/Steuern/Einfuhrumsatzsteuer/einfuhrumsatzsteuer_node.html" } },
  CN: { vat: 13, dutyBase: "CIF", recoverable: true, source: CN_VAT },
  JP: { vat: 10, dutyBase: "CIF", recoverable: true, source: { title: "Japan Customs: Import procedures", url: "https://www.customs.go.jp/english/summary/import.htm" } },
  TW: {
    vat: 5,
    dutyBase: "CIF",
    recoverable: true,
    source: TW_FEE,
    fees: [{ id: "tpf", name: n4("Trade promotion fee 0.04%", "\uBB34\uC5ED\uCD94\uC9C4\uC11C\uBE44\uC2A4\uB8CC 0.04%"), pct: 0.04, source: TW_FEE }]
  },
  KR: { vat: 10, dutyBase: "CIF", recoverable: true, source: { title: "Korea Law Information Center, Value-Added Tax Act", url: "https://www.law.go.kr/\uBC95\uB839/\uBD80\uAC00\uAC00\uCE58\uC138\uBC95" } },
  IN: { vat: 18, dutyBase: "CIF", recoverable: true, source: { title: "CBIC Notfn 9/2025-Integrated Tax (Rate), Schedule II 18% (from 2025-09-22)", url: "https://taxinformation.cbic.gov.in/content/pdf/tax_repository/gst/notifications/09-2025-ITR-Eng.pdf" } },
  // 베트남 부가세: 시행령 174/2025로 2026-12-31까지 8%, 그 뒤 10%
  VN: { vat: Date.now() < Date.UTC(2026, 11, 31, 17) ? 8 : 10, dutyBase: "CIF", recoverable: true, source: { title: "Ngh\u1ECB \u0111\u1ECBnh 174/2025/N\u0110-CP, VAT 8% (2025-07-01 ~ 2026-12-31)", url: "https://vanban.chinhphu.vn/?pageid=27160&docid=214310" } },
  // 사우디 세관 서비스 수수료: 수입 물품 가격(보험·운임 포함)의 0.15%, 최저 15리얄·최고 500리얄 (ZATCA 이사회 결의 03-03-24, 2024-10-06 시행). 리얄은 달러 고정 3.75 (사우디 중앙은행)
  SA: {
    vat: 15,
    dutyBase: "CIF",
    recoverable: true,
    source: SA_SRC,
    fees: [{
      id: "csf",
      name: n4("Customs service fee 0.15% (min SAR 15, max SAR 500)", "\uC138\uAD00 \uC11C\uBE44\uC2A4 \uC218\uC218\uB8CC 0.15% (\uCD5C\uC800 15\xB7\uCD5C\uACE0 500\uB9AC\uC584)"),
      pct: 0.15,
      minUsd: 4,
      maxUsd: 133.33,
      source: { title: "ZATCA, The Fees Rules on Customs Services (Board Resolution 03-03-24, in force 2024-10-06)", url: "https://zatca.gov.sa/ar/RulesRegulations/Taxes/Documents/The%20Fees%20Rules%20on%20Customs%20Services.pdf" }
    }]
  }
};
var BROKER_EST = { title: "Market estimate: no official broker fee schedule (fees are set by contract between broker and importer, e.g. CBSA)", url: "https://www.cbsa-asfc.gc.ca/services/cb-cd/menu-eng.html" };
var BROKER_FEE = {
  US: { usd: 175, source: BROKER_EST },
  DE: { usd: 109, source: BROKER_EST },
  CN: { usd: 150, source: BROKER_EST },
  JP: { usd: 93, source: BROKER_EST },
  TW: { usd: 68, source: BROKER_EST },
  // 한국 수입: 한국관세사회 2026 관세사 보수료 산정기준 — 과세가격의 0.2%, 최저 46,000원
  KR: { pct: 0.2, minUsd: +(46e3 / FX.perUSD.KRW).toFixed(2), source: { title: "Korea Customs Brokers Association, 2026 fee guideline: import 0.2% of customs value, min KRW 46,000", url: "https://bxdata.kr/post/%EA%B4%80%EC%84%B8%EC%82%AC-%EC%88%98%EC%88%98%EB%A3%8C%EB%8A%94-%EC%96%BC%EB%A7%88%EC%9D%BC%EA%B9%8C" } },
  IN: { usd: 120, source: BROKER_EST },
  VN: { usd: 80, source: BROKER_EST },
  SA: { usd: 150, source: BROKER_EST }
};
var KCCI = { title: "KOBC (Korea Ocean Business Corp.) KCCI (2026-11-30)", url: "https://www.kobc.or.kr/ebz/shippinginfo/kcci/gridList.do?mId=0304000000" };
var sea = (fcl40, days, destUsd, extra = {}) => ({ fcl40, lclCbm: Math.max(40, Math.round(fcl40 / 58 * 1.5)), lclFixed: 150, lclMinCbm: 1, days, destUsd, source: KCCI, ...extra });
var KCS = { title: "Korea Customs Service, export sea logistics cost, monthly average (2026-10, incl. surcharges)", url: "https://m.korea.kr/briefing/pressReleaseView.do?newsId=156789295" };
var EST_TW = { title: "Estimate: no public index for Busan\u2192Taiwan; set at the Korea Customs Service Japan-lane cost (2026-10), a similar short-sea route", url: KCS.url };
var EST_IN = { title: "Estimate: no public index for Busan\u2192India; midpoint of the East Asia\u2192Nhava Sheva 40ft market range US$2,250\u20133,600 (2026-10)", url: "https://www.cogoport.com/en/trade-lanes/south-korea-india" };
var AIR_EST = { title: "Estimate: no public index for short-haul Asian air freight from Incheon; set below the global average US$3.45/kg (WorldACD 2026 week 45)", url: "https://aircargoweek.com/?p=116455" };
var AIR_SRC = { title: "WorldACD via Forwarder News air cargo rate tracker (wk47 2026)", url: "https://www.forwardernews.com/trackers/air-cargo-rates" };
var FREIGHT = {
  sea: {
    "KR-US": sea(7421, [12, 16], 450, { kcci: "KUWI" }),
    "KR-DE": sea(3467, [35, 40], 400, { kcci: "KNEI" }),
    "KR-CN": sea(358, [2, 3], 200, { source: KCS }),
    "KR-JP": sea(423, [2, 4], 250, { source: KCS }),
    "KR-TW": sea(420, [3, 5], 200, { source: EST_TW }),
    "JP-KR": sea(423, [2, 4], 250, { proxy: true, source: KCS }),
    "CN-KR": sea(358, [2, 3], 250, { proxy: true, source: KCS }),
    "DE-KR": sea(3467, [35, 40], 250, { proxy: true, kcci: "KNEI" }),
    "US-KR": sea(7421, [16, 22], 250, { proxy: true, kcci: "KUWI" }),
    "TW-KR": sea(420, [3, 5], 250, { proxy: true, source: EST_TW }),
    // 베트남: 관세청 베트남 항로 물류비(2026-10). 인도: 공개 지수 없어 시장 범위 중간값. 사우디: KCCI 중동 항로(2026-11-30, 걸프 기준)
    "KR-VN": sea(1126, [5, 10], 200, { source: KCS }),
    "KR-IN": sea(2900, [20, 28], 300, { source: EST_IN }),
    "KR-SA": sea(8903, [18, 28], 350, { kcci: "KMEI" }),
    // 2026-12-07 아랍에미리트·싱가포르: KCCI 항로 정의(KOBC KCCI_Standards.pdf)상 중동 지수 KMEI = 부산 → 제벨알리·담맘·제다, 동남아 지수 KSEI = 부산 → 호찌민·자카르타·싱가포르
    // 일수: 부산 → 제벨알리 22~25일 (HMM 2026 3분기 KMP 22·GLX 24~25, ONE AG1 22·AG2 24). 부산 → 싱가포르 10~14일 (HMM FIM 10·FIL 12·KMP 13·PS3 14, 같은 노선의 기항 일수 차)
    "KR-AE": sea(8903, [22, 25], 350, { kcci: "KMEI" }),
    "KR-SG": sea(1642, [10, 14], 250, { kcci: "KSEI" })
  },
  air: {
    "KR-US": { perKg: 8, days: [2, 3], destUsd: 250, source: AIR_SRC },
    "KR-DE": { perKg: 5.1, days: [2, 3], destUsd: 250, source: AIR_SRC },
    "KR-CN": { perKg: 2.5, days: [1, 2], destUsd: 150, source: AIR_EST },
    "KR-JP": { perKg: 2.5, days: [1, 2], destUsd: 150, source: AIR_EST },
    "KR-TW": { perKg: 2.5, days: [1, 2], destUsd: 150, source: AIR_EST },
    "JP-KR": { perKg: 2.5, days: [1, 2], destUsd: 150, source: AIR_SRC, proxy: true },
    "CN-KR": { perKg: 2.5, days: [1, 2], destUsd: 150, source: AIR_SRC, proxy: true },
    "DE-KR": { perKg: 5.1, days: [2, 3], destUsd: 150, source: AIR_SRC, proxy: true },
    "US-KR": { perKg: 8, days: [2, 3], destUsd: 150, source: AIR_SRC, proxy: true },
    "TW-KR": { perKg: 2.5, days: [1, 2], destUsd: 150, source: AIR_SRC, proxy: true },
    "KR-VN": { perKg: 2.5, days: [1, 2], destUsd: 150, source: AIR_EST },
    "KR-IN": { perKg: 3.5, days: [2, 3], destUsd: 200, source: AIR_EST },
    "KR-SA": { perKg: 4, days: [2, 3], destUsd: 250, source: AIR_EST }
  },
  insurancePct: 0.15,
  insuranceSource: null
};
var VAT_EU = { title: "Your Europe: VAT rates in EU countries (checked 2026-07-13)", url: "https://europa.eu/youreurope/business/taxation/vat/vat-rules-rates/index_en.htm" };
var MED = sea(4869, [30, 40], 400, { kcci: "KMDI" });
DEST.filter((c) => c.eu && c.id !== "DE").forEach((c) => {
  Object.values(TARIFF).forEach((t) => {
    if (t.DE && !t[c.id]) t[c.id] = { ...t.DE };
  });
  IMPORT_TAX[c.id] = { vat: c.vat, dutyBase: "CIF", recoverable: true, source: VAT_EU };
  BROKER_FEE[c.id] = { usd: BROKER_FEE.DE.usd, est: true, source: BROKER_EST };
  FREIGHT.sea["KR-" + c.id] = c.lane === "eu-m" ? MED : { ...FREIGHT.sea["KR-DE"], proxy: true };
  FREIGHT.air["KR-" + c.id] = { ...FREIGHT.air["KR-DE"], proxy: true };
});
var MX_LIGIE3 = { title: "DOF 2022-06-07: LIGIE (Tarifa) + amendments to 2026-10-13 checked", url: "https://dof.gob.mx/2022/SEECO/SEECO_070622.pdf" };
var MX_2026 = { title: "DOF 2026-04-23: Decreto que modifica la Tarifa de la LIGIE (7616.99.99 25%)", url: "https://dof.gob.mx/nota_detalle.php?codigo=5785818&fecha=23/04/2026" };
var ca3 = (ch) => ({ title: `CBSA Customs Tariff T2026-3 (2026-12-01), Ch.${ch}`, url: `https://www.cbsa-asfc.gc.ca/trade-commerce/tariff-tarif/2026/html/03/ch${ch}-eng.html` });
var uk3 = (code) => ({ title: `UK Trade Tariff ${code} (2026-12-04)`, url: `https://www.trade-tariff.service.gov.uk/commodities/${code}` });
var ID_SRC = { title: "INSW: Indonesia National Single Window, tariff lookup (PMK 50/2026)", url: "https://www.insw.go.id/intr" };
var TR_SRC = { title: "T.C. Ticaret Bakanl\u0131\u011F\u0131, \u0130GV Karar\u0131 (3351) \xB7 \u0130thalat Rejimi Karar\u0131 (checked 2026-12-05; Import Regime 2026 List II, 2026-08-27)", url: "https://ticaret.gov.tr/ithalat/ithalat-mevzuati/ithalat-rejimi-karari-igv-karari-ve-ithalat-tebligleri/2-ithalatta-ilave-gumruk-vergisi-uygulanmasina-iliskin-karar-karar-sayisi-3351-karar-metni-ve-tablolar-konsolide-edilmis-olup-gunceldir" };
var ADD = {
  "8507.90": {
    MX: { mfn: 0, source: MX_LIGIE3 },
    CA: { mfn: 0, pref: 0, prefName: "Canada\u2013Korea FTA", source: ca3(85) },
    GB: { mfn: 2, pref: 0, prefName: "UK\u2013Korea FTA", source: uk3("8507908090") },
    ID: { mfn: 5, pref: 0, prefName: "IK-CEPA / AKFTA", source: ID_SRC },
    TR: { mfn: 2.7, pref: 0, prefName: "Korea\u2013T\xFCrkiye FTA", source: TR_SRC }
  },
  "7616.99": {
    MX: {
      mfn: 25,
      source: MX_2026,
      note: n4(
        "Mexico has no FTA with Korea: 7616.99.99 is 25% (decree of 2026-04-23, no end date). An aluminium cooling plate might instead be classified as a battery part (heading 8507.90): ask SAT for a classification ruling.",
        "\uBA55\uC2DC\uCF54\uB294 \uD55C\uAD6D\uACFC FTA\uAC00 \uC5C6\uC5B4 7616.99.99\uB294 25%\uC785\uB2C8\uB2E4 (2026-04-23 \uAC1C\uC815\uB839, \uAE30\uD55C \uC5C6\uC74C). \uC54C\uB8E8\uBBF8\uB284 \uB0C9\uAC01\uD310\uC740 \uBC30\uD130\uB9AC \uBD80\uD488(8507.90)\uC73C\uB85C \uBD84\uB958\uB420 \uC218\uB3C4 \uC788\uC5B4 \uBA55\uC2DC\uCF54 \uAD6D\uC138\uCCAD(SAT) \uD488\uBAA9 \uBD84\uB958 \uC0AC\uC804\uC2EC\uC0AC\uB97C \uAD8C\uD569\uB2C8\uB2E4."
      )
    },
    CA: { mfn: 6.5, pref: 0, prefName: "Canada\u2013Korea FTA", source: ca3(76) },
    GB: { mfn: 6, pref: 0, prefName: "UK\u2013Korea FTA", source: uk3("7616999099") },
    ID: { mfn: 5, pref: 0, prefName: "IK-CEPA / AKFTA", source: ID_SRC },
    TR: { mfn: 6, pref: 0, prefName: "Korea\u2013T\xFCrkiye FTA", source: TR_SRC }
  },
  "8480.71": {
    MX: { mfn: 0, source: MX_LIGIE3 },
    CA: { mfn: 0, pref: 0, prefName: "Canada\u2013Korea FTA", source: ca3(84) },
    GB: { mfn: 0, pref: 0, prefName: "UK\u2013Korea FTA", source: uk3("8480710000") },
    ID: { mfn: 5, pref: 0, prefName: "IK-CEPA / AKFTA / RCEP", source: ID_SRC },
    TR: { mfn: 1.7, pref: 0, prefName: "Korea\u2013T\xFCrkiye FTA", source: TR_SRC }
  }
};
Object.entries(ADD).forEach(([hs, v]) => {
  TARIFF[hs] = { ...TARIFF[hs] || {}, ...v };
});
Object.entries(TR_CONFIRMED).forEach(([hs, v]) => {
  TARIFF[hs].TR = v;
});
Object.entries(TH_OLD).forEach(([hs, v]) => {
  TARIFF[hs].TH = v;
});
TARIFF["8480.71"].SA = { ...TARIFF["8480.71"].SA, ...SA_8480_71, needsCheck: false };
Object.entries(SOUTH_OLD).forEach(([hs, v]) => Object.assign(TARIFF[hs], v));
IMPORT_TAX.TR = { ...IMPORT_TAX.TR, needsCheck: false };
Object.assign(IMPORT_TAX, {
  // 멕시코 IVA 16%: 과세가격 + 관세 + DTA 등에 부과. DTA 0.8%, 최저 정액 MXN 462 (2026 RMF 부속서 4, 관보 2025-12-28) ≈ 23.48달러
  MX: {
    vat: 16,
    dutyBase: "CIF",
    recoverable: true,
    vatIncludesFees: true,
    source: { title: "Ley del IVA art. 1, 27 (IVA 16%)", url: "https://www.diputados.gob.mx/LeyesBiblio/pdf/LIVA.pdf" },
    fees: [
      {
        id: "dta",
        name: n4("Customs processing fee (DTA) 0.8%", "\uC138\uAD00 \uCC98\uB9AC \uC218\uC218\uB8CC(DTA) 0.8%"),
        pct: 0.8,
        minUsd: +(462 / FX.perUSD.MXN).toFixed(2),
        source: { title: "LFD art. 49 \xB7 RMF 2026 Anexo 4 (DTA m\xEDnimo MXN 462, DOF 2025-12-28)", url: "https://dof.gob.mx/nota_detalle.php?codigo=5777219&fecha=28/12/2025" }
      },
      // 수입신고(pedimento) 1건마다 사전검증료 MXN 350 — RGCE 2026 규칙 1.8.3 (관보 원문 확인 2026-12-05)
      {
        id: "prv",
        name: n4("Pedimento prevalidation fee MXN 350", "\uC218\uC785\uC2E0\uACE0 \uC0AC\uC804\uAC80\uC99D\uB8CC MXN 350"),
        fixedUsd: +(350 / FX.perUSD.MXN).toFixed(2),
        source: { title: "RGCE 2026, regla 1.8.3 (prevalidaci\xF3n electr\xF3nica $350.00 por pedimento), DOF", url: "https://sidof.segob.gob.mx/notas/docFuente/5777199" }
      }
    ]
  },
  // 캐나다: 과세가격은 직접 선적지 기준(해상 운임 제외, FOB에 가까움). GST 5%는 (과세가격 + 관세)에 부과
  CA: { vat: 5, dutyBase: "FOB", vatOnDutyBase: true, recoverable: true, source: { title: "CBSA: Importing commercial goods (GST 5%)", url: "https://www.cbsa-asfc.gc.ca/import/guide-eng.html" } },
  GB: { vat: 20, dutyBase: "CIF", recoverable: true, source: { title: "GOV.UK: VAT on goods imported (20%, postponed VAT accounting)", url: "https://www.gov.uk/guidance/check-when-you-can-account-for-import-vat-on-your-vat-return" } },
  TH: { vat: 7, dutyBase: "CIF", recoverable: true, source: { title: "Forvis Mazars: Thailand keeps 7% VAT to 2027-09-30 (Royal Decree 807)", url: "https://www.forvismazars.com/th/en/insights/doing-business-in-thailand/tax/thailand-maintains-7-vat-rate-for-another-year" } },
  // 인도네시아: PPN 12% × 11/12 = 실효 11% (PMK 131/2024). PPh 22 수입 원천세 2.5% (수입자 번호 API 있을 때, 없으면 7.5%) — 법인세에서 공제됨
  ID: {
    vat: 11,
    dutyBase: "CIF",
    recoverable: true,
    source: ID_SRC,
    fees: [{ id: "pph22", name: n4("Import income tax prepayment (PPh 22) 2.5%, creditable", "\uC218\uC785 \uC6D0\uCC9C \uBC95\uC778\uC138(PPh 22) 2.5%, \uB098\uC911\uC5D0 \uACF5\uC81C"), pct: 2.5, needsCheck: false, source: ID_SRC }]
  },
  TR: { vat: 20, dutyBase: "CIF", recoverable: true, source: TR_SRC },
  // 아랍에미리트 (2026-12-07 조사): 부가세 5% = (보험·운임 포함 세관 가격 + 관세)에 부과 (연방 법령 8/2017 제35조). 등록 사업자는 통관 때 내지 않고 부가세 신고서에서 신고
  //  세관 신고 수수료(두바이 세관 서비스 안내 v9 부록 B): 유세 70·무세 80디르함 + 지식·혁신 수수료 20디르함. 종가(%) 수수료는 없음
  //  외교부(MoFA) 송장 인증: 송장 10,000디르함 이상이면 송장당 150디르함, 수입신고일부터 14일 안 (내각 결의 38/2022, 자유무역지대 도착은 제외)
  AE: {
    vat: 5,
    dutyBase: "CIF",
    recoverable: true,
    source: { title: "UAE Federal Decree-Law No. 8 of 2017 on Value Added Tax, Art. 3, 35 (Ministry of Finance consolidated text, 2025-12-03)", url: "https://mof.gov.ae/wp-content/uploads/2025/12/Federal-Decree-Law-No.-8-of-2017-and-amendments-en-3.12.25.pdf" },
    fees: [
      {
        id: "decl",
        name: n4("Customs declaration fee AED 90 (AED 100 if no duty is payable)", "\uC138\uAD00 \uC2E0\uACE0 \uC218\uC218\uB8CC 90\uB514\uB974\uD568 (\uB0BC \uAD00\uC138\uAC00 \uC5C6\uC73C\uBA74 100\uB514\uB974\uD568)"),
        fixedUsd: +(90 / FX.perUSD.AED).toFixed(2),
        freeUsd: +(100 / FX.perUSD.AED).toFixed(2),
        source: { title: "Dubai Customs Service Guide, Version 9, Appendix B: import declaration AED 70 dutiable / AED 80 non-dutiable + Knowledge and Innovation fees AED 20", url: "https://www.dubaicustoms.gov.ae/en/OpenData/Publications/DubaiCustomsServiceGuide2025_V09.pdf" }
      },
      {
        id: "mofa",
        name: n4("Invoice attestation (MoFA) AED 150", "\uC1A1\uC7A5 \uC778\uC99D(\uC678\uAD50\uBD80) 150\uB514\uB974\uD568"),
        fixedUsd: +(150 / FX.perUSD.AED).toFixed(2),
        minGoodsUsd: +(1e4 / FX.perUSD.AED).toFixed(2),
        source: { title: "UAE Ministry of Foreign Affairs FAQ, eDAS 2.0: commercial invoices of AED 10,000 or more, AED 150 per invoice, within 14 days of the declaration (Cabinet Resolution 38 of 2022)", url: "https://www.mofa.gov.ae/en/faqs" }
      }
    ]
  },
  // 싱가포르 (2026-12-07 조사): GST 9% = (CIF + 관세)에 부과, 관세는 0%. TradeNet 허가 신청 1건마다 약 3.19싱가포르달러 (법정 0.90 + 처리 2.29)
  SG: {
    vat: 9,
    dutyBase: "CIF",
    recoverable: true,
    source: { title: "IRAS: Importing of goods (GST 9% on the CIF value plus all duties payable)", url: "https://www.iras.gov.sg/taxes/goods-services-tax-(gst)/claiming-gst-(input-tax)/importing-of-goods" },
    fees: [{
      id: "permit",
      name: n4("Import permit fee about S$3.19", "\uC218\uC785 \uD5C8\uAC00 \uC218\uC218\uB8CC \uC57D 3.19\uC2F1\uAC00\uD3EC\uB974\uB2EC\uB7EC"),
      fixedUsd: +(3.19 / FX.perUSD.SGD).toFixed(2),
      source: { title: "Singapore Customs: Permits, Documentation and Other Fees (a typical TradeNet permit application costs about S$3.19; updated 2026-02-18)", url: "https://www.customs.gov.sg/doing-business/valuation-duties-and-fees/permits-documentation-and-other-fees/" }
    }]
  }
});
Object.assign(BROKER_FEE, { MX: { usd: 425, est: true, source: BROKER_EST }, CA: { usd: 175, est: true, source: BROKER_EST }, GB: { usd: 140, est: true, source: BROKER_EST }, TH: { usd: 150, est: true, source: BROKER_EST }, ID: { usd: 225, est: true, source: BROKER_EST }, TR: { usd: 225, est: true, source: BROKER_EST } });
Object.assign(BROKER_FEE, { AE: { usd: 150, est: true, source: BROKER_EST }, SG: { usd: 150, est: true, source: BROKER_EST } });
var KCCI_LATAM = { title: "KOBC (Korea Ocean Business Corp.) KCCI Latin America West Coast (2026-11-30)", url: "https://www.kobc.or.kr/ebz/shippinginfo/kcci/gridList.do?mId=0304000000" };
Object.assign(FREIGHT.sea, {
  "KR-MX": sea(5448, [15, 20], 450, { source: KCCI_LATAM, kcci: "KLWI" }),
  "KR-CA": sea(7421, [11, 14], 450, { proxy: true, kcci: "KUWI" }),
  "KR-GB": { ...FREIGHT.sea["KR-DE"], days: [35, 45], proxy: true },
  "KR-TH": sea(1642, [8, 12], 250, { kcci: "KSEI" }),
  "KR-ID": sea(1642, [9, 12], 250, { kcci: "KSEI" }),
  "KR-TR": sea(4869, [30, 40], 350, { kcci: "KMDI" })
});
Object.assign(FREIGHT.air, {
  "KR-MX": { ...FREIGHT.air["KR-US"], proxy: true },
  "KR-CA": { ...FREIGHT.air["KR-US"], proxy: true },
  "KR-GB": { ...FREIGHT.air["KR-DE"], proxy: true },
  "KR-TR": { ...FREIGHT.air["KR-DE"], proxy: true },
  "KR-TH": { ...FREIGHT.air["KR-VN"], proxy: true },
  "KR-ID": { ...FREIGHT.air["KR-VN"], proxy: true },
  // 2026-12-07: 인천 → 두바이·싱가포르 공개 항공 운임 지수 없음 → 같은 권역 값(사우디·베트남)을 대신 씀 (추정으로 표시)
  "KR-AE": { ...FREIGHT.air["KR-SA"], proxy: true },
  "KR-SG": { ...FREIGHT.air["KR-VN"], proxy: true }
});
var METHOD_EN = { api: "official API", page: "official tariff schedule", document: "official notice" };
var enTitle = (t) => String(t || "").replace("\uD55C\uAD6D\uD574\uC591\uC9C4\uD765\uACF5\uC0AC", "KOBC (Korea Ocean Business Corp.)");
function applyFreightIndex(rows = []) {
  const by = Object.fromEntries((rows || []).filter((r) => Number(r.value) > 0).map((r) => [r.code, r]));
  let n5 = 0;
  for (const [lane, f] of Object.entries(FREIGHT.sea)) {
    const r = f.kcci && by[f.kcci];
    if (!r) continue;
    const v = Number(r.value);
    FREIGHT.sea[lane] = {
      ...f,
      fcl40: v,
      lclCbm: Math.max(40, Math.round(v / 58 * 1.5)),
      source: { title: `${enTitle(r.source_title)} \xB7 ${r.route}${f.proxy ? " (same-lane value used)" : ""} \xB7 auto-updated daily`, url: r.source_url },
      live: { at: r.fetched_at, asOf: r.as_of }
    };
    n5++;
  }
  return n5;
}
function applyTariffChanges(rows = []) {
  let n5 = 0;
  for (const r of [...rows || []].sort((a2, b) => String(a2.detected_at).localeCompare(String(b.detected_at)))) {
    if (r.origin && r.origin !== "KR") continue;
    const hsT = TARIFF[r.hs];
    if (!hsT) continue;
    const targets = r.country === "EU" ? ["DE", ...DEST.filter((c) => c.eu && c.id !== "DE").map((c) => c.id)] : [r.country];
    for (const to of targets) {
      if (!hsT[to]) continue;
      hsT[to] = { ...hsT[to], change: {
        at: String(r.detected_at).slice(0, 10),
        mfnFrom: r.mfn_from,
        mfnTo: r.mfn_to,
        prefFrom: r.pref_from,
        prefTo: r.pref_to,
        prefName: r.pref_name,
        source: { title: r.source_title, url: r.source_url }
      } };
      n5++;
    }
  }
  return n5;
}
var pctOf = (d) => {
  const m = /^\s*([\d.]+)\s*%/.exec(String(d ?? ""));
  return m ? Number(m[1]) : null;
};
var mergeExtra = (old = [], rows = []) => {
  const by = /* @__PURE__ */ new Map();
  for (const e of rows) {
    const rate = e.rate ?? e.allIn ?? e.ofDuty ?? pctOf(e.duty);
    if (rate == null || !Number.isFinite(Number(rate))) continue;
    const r = e.rate == null && e.allIn == null && e.ofDuty == null ? { ...e, rate } : e;
    const prev = by.get(r.id);
    if (!prev || Number(r.rate ?? 0) > Number(prev.rate ?? 0)) by.set(r.id, r);
  }
  return [...by.values()].map((e) => {
    const o = (old || []).find((x) => x.id === e.id) || {};
    const name = o.name || (typeof e.name === "string" ? { en: e.name, ko: e.name } : e.name) || { en: e.id, ko: e.id };
    return { status: "in force", ...o, ...e, name, source: o.source || e.source, needsCheck: false };
  });
};
function applyOfficialRates(rows = []) {
  let n5 = 0;
  for (const r of rows || []) {
    if (r.country === "KR" || r.origin && r.origin !== "KR") continue;
    const targets = r.country === "EU" ? ["DE", ...DEST.filter((c) => c.eu && c.id !== "DE").map((c) => c.id)] : [r.country];
    const hsT = TARIFF[r.hs] || (TARIFF[r.hs] = {});
    for (const to of targets) {
      const cur = hsT[to] || {};
      const day = String(r.fetched_at || "").slice(0, 10);
      hsT[to] = {
        ...cur,
        mfn: r.mfn == null ? cur.mfn : Number(r.mfn),
        pref: r.pref == null ? null : Number(r.pref),
        prefName: r.pref == null ? null : r.pref_name || cur.prefName || null,
        needsCheck: false,
        ...Array.isArray(r.extra) && r.extra.length ? { extra: mergeExtra(cur.extra, r.extra) } : {},
        ...r.note ? { note: { en: r.note, ko: r.note } } : {},
        source: { title: `${enTitle(r.source_title)} \xB7 ${METHOD_EN[r.method] || "official"}, fetched ${day}`, url: r.source_url },
        official: { at: r.fetched_at, method: r.method, line: r.line }
      };
      n5++;
    }
  }
  return n5;
}
var KST_2027 = Date.UTC(2026, 11, 31, 15);
var MAERSK_KR_LCL = { title: "Maersk, Announcement of LCL Local Charges in South Korea (2026-11-30; Appendix 1 Korea LCL Local Tariff, new rates from 2027-01-01)", url: "https://www.maersk.com/news/articles/2026/11/30/south-korea-lcl-local-charges-update-2027" };
var y27 = Date.now() >= KST_2027;
var LCL_KR_EXPORT = { wmKrw: (y27 ? 11050 : 6500) + 6500 + 203 + (y27 ? 8e3 : 3500), blKrw: 5e4 + (y27 ? 75e3 : 0), source: MAERSK_KR_LCL };
var LCL_KR_IMPORT = { wmKrw: 12e3 + 15e3 + 341 + 8e3, blKrw: (y27 ? 75e3 : 6e4) + 5e4, source: MAERSK_KR_LCL, isDest: true };
var MANIFEST_USD = y27 ? 50 : 30;
var MANIFEST_TO = ["US", "CA", ...DEST.filter((c) => c.eu).map((c) => c.id)];
Object.entries(FREIGHT.sea).forEach(([k, lane]) => {
  const [from, to] = k.split("-");
  if (from === "KR") FREIGHT.sea[k] = { ...lane, lclFixed: 0, lclLocal: { ...LCL_KR_EXPORT, blUsd: MANIFEST_TO.includes(to) ? MANIFEST_USD : 0 } };
  else if (to === "KR") FREIGHT.sea[k] = { ...lane, lclFixed: 0, lclLocal: { ...LCL_KR_IMPORT, blUsd: 0 } };
});
var M = (path, title) => ({ title: `Maersk, ${title}`, url: `https://www.maersk.com/news/articles/${path}` });
var HL = (file, title) => ({ title: `Hapag-Lloyd, ${title}`, url: `https://www.hapag-lloyd.com/content/dam/website/downloads/pdf/${file}` });
var DEST_FCL = {
  US: { cntr: [[15, "USD"], [20, "USD"]], source: M("2026/05/28/new-terminal-fees-us-canada-imports", "Port Security Service - Import USD 15/container (from 2026-07-01) + Port of Los Angeles Clean Truck Fund USD 20/40ft") },
  DE: { cntr: [[300, "EUR"]], source: M("2026/09/01/terminal-handling-service-ohc-dhc-germany", "Terminal Handling Service Germany, DHC dry EUR 300/container (from 2026-10-01)") },
  GB: { cntr: [[220, "GBP"]], source: M("2026/09/01/terminal-handling-service-revision-ohc-dhc-uk", "Terminal Handling Service UK, DHC dry GBP 220/container (from 2026-10-01)") },
  JP: { cntr: [[54e3, "JPY"]], source: M("2026/09/01/maersk-terminal-handling-service-japan", "Terminal Handling Service Japan, DHC 40ft dry JPY 54,000 (from 2026-10-01)") },
  KR: { cntr: [[22e4, "KRW"]], source: M("2026/09/01/maersk-terminal-handling-service-korea", "Terminal Handling Service Korea, DHC 40ft dry KRW 220,000 (from 2026-10-01)") },
  IN: { cntr: [[20400, "INR"]], source: M("2026/07/31/terminal-handling-service-ohc-dhc-jawaharlal-nehru-india", "Terminal Handling Service Jawaharlal Nehru (Nhava Sheva), DHC 40ft dry INR 20,400 (from 2026-07-01)") },
  TR: { cntr: [[445, "USD"]], source: M("2026/06/01/revised-ohc-dhc-mersin-iskenderun-turkey-july", "Revised OHC/DHC Mersin, DHC dry USD 445/container (from 2026-07-01)") },
  MX: { cntr: [[120, "USD"]], source: M("2026/08/14/destination-terminal-handling-reduction-mexico", "Destination Terminal Handling Korea to Mexico USD 120/container (from 2026-08-30)") },
  CA: { cntr: [[30, "USD"], [12, "USD"]], source: M("2026/05/28/new-terminal-fees-us-canada-imports", "Vancouver Centerm Energy Transition Fee USD 15/TEU + Port Security Service - Import USD 12/container (from 2026-07-01)") },
  SA: { cntr: [[481, "SAR"]], bl: [[325, "SAR"]], source: HL("MSA_Local_Surcharge_Q4_2026.pdf", "Saudi Arabia local surcharges Q4 2026: discharge THC 40ft SAR 481, destination documentation fee SAR 325/BL") },
  CN: { cntr: [[890, "CNY"]], bl: [[450, "CNY"]], source: HL("Terminal_Handling_Charges_RTAS_Dec2026.pdf", "Asia THC destination (THD) Dec 2026: Shanghai 40ft dry CNY 890 (from 2024-01-15) + China local charges Nov 2026: Destination Documentation Fee North & Central China CNY 450/BL (China_local_charges_service_fess_Nov2026.pdf)") },
  ID: { cntr: [[145, "USD"], [21, "USD"]], bl: [[25e4, "IDR"], [1e5, "IDR"]], source: HL("Terminal_Handling_Charges_RTAS_Dec2026.pdf", "Asia THC destination (THD) Dec 2026: Indonesia all ports except IDMAK/IDPWG/IDTTI/IDOKH/IDBPN 40ft dry USD 145 + Indonesia local charges Dec 2026: Port Charge Destination Jakarta USD 21/40ft, Administration Fee at Destination IDR 250,000/BL, Destination Documentation Fee IDR 100,000/BL (Indonesia_local_charges_service_fees_Dec2026.pdf)") },
  TH: { cntr: [[4300, "THB"]], bl: [[1800, "THB"]], source: HL("Terminal_Handling_Charges_RTAS_Dec2026.pdf", "Asia THC destination (THD) Dec 2026: Thailand from all except America 40ft dry THB 4,300 + Thailand local charges Dec 2026: Destination Documentation Fee THB 1,800/DO (from 2026-10-01, Thailand_local_charges_service_fees_Dec2026.pdf)") },
  TW: { cntr: [[7e3, "TWD"]], bl: [[y27 ? 2400 : 2e3, "TWD"]], source: HL("Terminal_Handling_Charges_RTAS_Dec2026.pdf", "Asia THC destination (THD) Dec 2026: Taiwan all ports 40ft dry TWD 7,000 + Taiwan local charges Dec 2026: Destination Documentation Fee TWD 2,000/BL to 2026-12-31, TWD 2,400/BL from 2027-01-01 (Taiwan_local_charges_service_fees_Dec2026.pdf)") },
  // 제벨알리: 터미널 작업료는 운송사가 아니라 항만 운영사 DP World 가 수입자에게 직접 청구 (Hapag-Lloyd 2026 4분기 THC 표 주석). 서류비는 운송사
  AE: { cntr: [[1100, "AED"]], bl: [[575, "AED"]], source: { title: "DP World UAE Region, Tariffs and General Conditions of Trade (Jebel Ali, edition effective 2023-11-01), Item 501 THC import full container over 20' AED 1,100 (billed by DP World directly) + Hapag-Lloyd UAE local charges Q4 2026: Destination Documentation Fee AED 575/BL (from 2025-07-28, UAE_Local_Q4_2026.pdf)", url: "https://www.hapag-lloyd.com/content/dam/website/downloads/pdf/UAE_Local_Q4_2026.pdf" } },
  SG: { cntr: [[400, "SGD"]], bl: [[200, "SGD"]], source: HL("Terminal_Handling_Charges_RTAS_Dec2026.pdf", "Asia THC destination (THD) Dec 2026: Singapore 40ft dry SGD 400 (from 2026-07-01) + Singapore local charges Dec 2026: Destination Documentation Fee SGD 200/BL (from 2024-07-01, Singapore_local_charges_service_fees_Dec2026.pdf)") },
  VN: { cntr: [[55e5, "VND"]], bl: [[1e6, "VND"]], source: HL("Terminal_Handling_Charges_RTAS_Dec2026.pdf", "Asia THC destination (THD) Dec 2026: Vietnam all ports 40ft dry VND 5,500,000 (from 2026-10-01) + Vietnam local charges Dec 2026: Destination Documentation Fee VND 1,000,000/DO (Vietnam_local_charges_service_fees_Dec2026.pdf)") }
};
Object.entries(DEST_FCL).forEach(([to, d]) => {
  const k = `${to === "KR" ? "XX" : "KR"}-${to}`;
  if (to === "KR") Object.keys(FREIGHT.sea).filter((x) => x.endsWith("-KR")).forEach((x) => {
    FREIGHT.sea[x] = { ...FREIGHT.sea[x], destFcl: d };
  });
  else if (FREIGHT.sea[k]) FREIGHT.sea[k] = { ...FREIGHT.sea[k], destFcl: d };
});

// frontend_react/src/workspace/data/terms.js
var MODES = [
  { id: "SEA", name: "\uD574\uC0C1 (\uBC30)", desc: "\uC6B4\uC784\uC774 \uC2F8\uACE0 \uBB34\uAC81\uAC70\uB098 \uB9CE\uC740 \uBB3C\uB7C9\uC5D0 \uC801\uD569. \uAC00\uAE4C\uC6B4 \uC544\uC2DC\uC544\uB294 \uBA70\uCE60, \uBA3C \uB098\uB77C\uB294 \uBA87 \uC8FC\uAC00 \uAC78\uB824\uC694." },
  { id: "AIR", name: "\uD56D\uACF5", desc: "\uBE60\uB974\uC9C0\uB9CC \uC6B4\uC784\uC774 \uBE44\uC308. \uC0D8\uD50C\xB7\uC18C\uB7C9\xB7\uAE34\uAE09 \uBB3C\uB7C9\uC5D0 \uC801\uD569." }
];
var COURIER_MODE = { id: "COURIER", name: "\uD2B9\uC1A1 (DHL\xB7FedEx\xB7UPS\xB7EMS)", desc: "\uBB38 \uC55E\uAE4C\uC9C0 \uD55C \uBC88\uC5D0. \uC0D8\uD50C\xB7\uC18C\uB7C9(\uBCF4\uD1B5 \uC218\uC2ED kg \uAE4C\uC9C0)\uC5D0 \uC801\uD569. \uC6B4\uC1A1\uC7A5 \uBC88\uD638 \uD558\uB098\uB85C \uCD9C\uBC1C\xB7\uCD94\uC801." };
var MODES_CASE = [...MODES, COURIER_MODE];
var portMode = (m) => m === "AIR" || m === "COURIER" ? "AIR" : "SEA";
var PORTS_DEST = Object.fromEntries(DEST.map((c) => [c.id, c.ports]));
var DEST_COUNTRIES = DEST.map((c) => ({ id: c.id, name: c.names[1], flag: c.flag, currency: c.cur, region: c.region }));

// frontend_react/src/workspace/engine.js
var convert = (amount, from, to) => {
  if (from === to) return amount;
  const r = FX.perUSD;
  if (!r[from] || !r[to]) return NaN;
  return amount / r[from] * r[to];
};
function freightUsd(mode, lane, qty, grossKg, cbm, div = 6e3) {
  const volume = qty * cbm, weight = qty * grossKg;
  if (!lane) return null;
  if (mode === "AIR") {
    const chargeable = Math.max(weight, volume * 1e6 / div);
    return { usd: chargeable * lane.perKg, basis: { kind: "air", kg: Math.ceil(chargeable), perKg: lane.perKg } };
  }
  if (volume >= (lane.fclFromCbm || 18)) {
    const n5 = Math.ceil(volume / 58);
    return { usd: n5 * lane.fcl40, basis: { kind: "fcl", n: n5, fcl40: lane.fcl40, cbm: +volume.toFixed(1) } };
  }
  const billed = Math.max(volume, weight / 1e3, lane.lclMinCbm || 1);
  const L = lane.lclLocal, krw = FX.perUSD.KRW;
  const local = L ? (billed * L.wmKrw + L.blKrw) / krw + (L.blUsd || 0) : lane.lclFixed || 0;
  return { usd: billed * lane.lclCbm + local, basis: { kind: "lcl", cbm: +billed.toFixed(2), perCbm: lane.lclCbm, localUsd: +local.toFixed(2) }, cite: L?.source };
}
var xRate = (e, base) => e.allIn != null ? Math.max(0, e.allIn - base) : e.ofDuty != null ? base * e.ofDuty / 100 : e.rate;
var DUTY_BASE = { US: "FOB", CA: "FOB" };
var dutyBaseOf = (to) => DUTY_BASE[to] || (IMPORT_TAX[to] || {}).dutyBase || "CIF";
function landedCost(p2) {
  const { from = "KR", to, cur = "USD", originOk = true, useFta = true } = p2;
  const mode = portMode(p2.mode || "SEA");
  const multi = Array.isArray(p2.items) && p2.items.length > 0;
  const list = (multi ? p2.items : [p2]).map((x) => ({
    hs: x.hs,
    qty: Number(x.qty) || 0,
    unitPrice: Number(x.unitPrice) || 0,
    grossKg: Number(x.grossKg) || 0,
    cbm: Number(x.cbm) || 0,
    origin: x.origin !== void 0 ? x.origin : p2.origin,
    originOk: x.originOk !== void 0 ? x.originOk : originOk
  }));
  const qty = list.reduce((a2, x) => a2 + x.qty, 0);
  const outCur = p2.outCur || cur;
  const tax = IMPORT_TAX[to] || {};
  const base = dutyBaseOf(to);
  const laneKey = `${from}-${to}`;
  const lane = (mode === "AIR" ? FREIGHT.air : FREIGHT.sea)[laneKey];
  const lines = [];
  const warnings = [];
  const add = (l) => lines.push({ ...l, amount: convert(l.usd, "USD", outCur) });
  list.forEach((x) => {
    x.goods = convert(x.qty * x.unitPrice, cur, "USD");
  });
  const goods = list.reduce((a2, x) => a2 + x.goods, 0);
  const totKg = list.reduce((a2, x) => a2 + x.qty * x.grossKg, 0), totCbm = list.reduce((a2, x) => a2 + x.qty * x.cbm, 0);
  add({ id: "goods", side: "from", usd: goods });
  const act = p2.actual || {};
  const inc = p2.included || [];
  const num = (v) => v !== "" && v != null && Number.isFinite(Number(v)) ? Number(v) : null;
  const actFr = num(act.freightUsd), actIns = num(act.insuranceUsd);
  const fr = inc.includes("freight") ? { usd: 0, basis: { kind: "included" } } : actFr != null ? { usd: actFr, basis: { kind: "actual" } } : freightUsd(mode, lane, 1, totKg, totCbm, p2.mode === "COURIER" ? 5e3 : 6e3);
  const frEst = true;
  if (fr?.basis?.kind === "included") add({ id: "freight", side: "transit", usd: 0, basis: fr.basis, included: true });
  else if (fr?.basis?.kind === "actual") add({ id: "freight", side: "transit", usd: fr.usd, basis: fr.basis, actual: true });
  else if (fr) add({ id: "freight", side: "transit", usd: fr.usd, basis: fr.basis, est: frEst, needsCheck: !!lane.needsCheck, proxy: !!lane.proxy, source: lane.source, cite: fr.cite });
  else warnings.push("noFreight");
  const freight = fr?.usd || 0;
  const ins = inc.includes("insurance") ? 0 : actIns != null ? actIns : (goods + freight) * 1.1 * (FREIGHT.insurancePct || 0) / 100;
  if (inc.includes("insurance")) add({ id: "insurance", side: "transit", usd: 0, included: true });
  else if (actIns != null) add({ id: "insurance", side: "transit", usd: ins, actual: true });
  else add({ id: "insurance", side: "transit", usd: ins, rate: FREIGHT.insurancePct, est: true, source: FREIGHT.insuranceSource });
  const cif = goods + freight + ins;
  const dutyBase = base === "FOB" ? goods : cif;
  const share = (x) => goods > 0 ? x.goods / goods : 1 / list.length;
  let duty = 0, extras = 0, ftaSavedUsd = 0;
  const xs = {};
  list.forEach((x) => {
    x.T0 = TARIFF[x.hs]?.[to];
    x.T = x.T0 && x.T0.mfn !== null && x.T0.mfn !== void 0 ? x.T0 : null;
    x.cif = x.goods + (freight + ins) * share(x);
    x.base = base === "FOB" ? x.goods : x.cif;
    x.duty = 0;
    x.extras = 0;
    x.prefOk = false;
    x.rate = null;
    x.saved = 0;
    x.nonKr = from === "KR" && !!x.origin && String(x.origin).toUpperCase() !== "KR";
    const T2 = x.T;
    if (!T2) return;
    x.prefOk = useFta && !!x.originOk && !x.nonKr && T2.pref !== null && T2.pref !== void 0 && T2.pref < T2.mfn;
    x.rate = x.prefOk ? T2.pref : T2.mfn;
    x.duty = x.base * x.rate / 100;
    const total = (rt) => rt + (T2.extra || []).filter((e) => e.status === "in force" && e.applies !== false).reduce((a2, e) => a2 + xRate(e, rt), 0);
    if (!x.nonKr && T2.pref !== null && T2.pref !== void 0 && T2.pref < T2.mfn) x.saved = x.base * (total(T2.mfn) - total(T2.pref)) / 100;
    (T2.extra || []).forEach((e) => {
      if (e.status !== "in force") {
        if (!warnings.some((w) => w?.e?.id === e.id)) warnings.push({ kind: "proposed", e });
        return;
      }
      if (e.applies === false) return;
      const u = x.base * xRate(e, x.rate) / 100;
      x.extras += u;
      const s = xs[e.id] || (xs[e.id] = { usd: 0, base: 0, e, rate: xRate(e, x.rate), same: true });
      if (s.base && s.rate !== xRate(e, x.rate)) s.same = false;
      s.usd += u;
      s.base += x.base;
    });
    duty += x.duty;
    extras += x.extras;
    ftaSavedUsd += x.saved;
  });
  const known = list.filter((x) => x.T), allKnown = known.length === list.length;
  const first = list[0], T = first.T, T0 = first.T0;
  const ftaApplies = known.length > 0 && known.some((x) => x.prefOk);
  const pct2 = (u, b) => b > 0 ? Math.round(u / b * 1e4) / 100 : null;
  const sameRate = known.length > 0 && known.every((x) => x.rate === known[0].rate);
  const rate = !multi ? first.rate : sameRate ? known[0].rate : pct2(duty, known.reduce((a2, x) => a2 + x.base, 0));
  if (!allKnown) warnings.push("noTariff");
  if (known.length) {
    add({
      id: "duty",
      side: "to",
      usd: duty,
      rate: allKnown ? rate : null,
      basis: {
        base,
        fta: ftaApplies && known.every((x) => x.prefOk || !(x.T.pref < x.T.mfn)),
        prefName: T?.prefName || known[0].T.prefName,
        ...multi ? { mixed: !sameRate, items: list.map((x) => ({ hs: x.hs, rate: x.rate, fta: x.prefOk, nonKr: x.nonKr, known: !!x.T })) } : null
      },
      needsCheck: !allKnown || known.some((x) => x.T.needsCheck),
      source: (T || known[0].T).source
    });
    Object.entries(xs).forEach(([id, s]) => add({ id: `x-${id}`, side: "to", usd: s.usd, rate: s.same ? s.rate : pct2(s.usd, s.base), name: s.e.name, needsCheck: s.e.needsCheck ?? true, source: s.e.source }));
  } else {
    add({ id: "duty", side: "to", usd: 0, rate: null, needsCheck: true });
  }
  let fees = 0;
  (tax.fees || []).forEach((f) => {
    if (f.seaOnly && mode !== "SEA") return;
    if (f.minGoodsUsd && goods < f.minGoodsUsd) return;
    let u = f.fixedUsd != null ? f.freeUsd != null && duty + extras === 0 ? f.freeUsd : f.fixedUsd : (f.onValue === "FOB" ? goods : dutyBase) * f.pct / 100;
    if (f.minUsd) u = Math.max(u, f.minUsd);
    if (f.maxUsd) u = Math.min(u, f.maxUsd);
    fees += u;
    add({ id: `fee-${f.id}`, side: "to", usd: u, rate: f.fixedUsd != null ? null : f.pct, name: f.name, source: f.source });
  });
  const B = BROKER_FEE[to] || {};
  const actBr = num(act.brokerUsd), actDest = num(act.destUsd);
  const broker = actBr != null ? actBr : B.pct ? Math.max(B.minUsd || 0, goods * B.pct / 100) : B.usd || 0;
  if (actBr != null) add({ id: "broker", side: "to", usd: broker, actual: true });
  else if (broker) add({ id: "broker", side: "to", usd: broker, est: true, source: B.source });
  const usdOf = (list2) => (list2 || []).reduce((a2, [v, c]) => a2 + v / (FX.perUSD[c] || NaN), 0);
  const fclDest = fr?.basis?.kind === "fcl" && lane?.destFcl ? fr.basis.n * usdOf(lane.destFcl.cntr) + usdOf(lane.destFcl.bl) : NaN;
  const lclDestIn = fr?.basis?.kind === "lcl" && lane?.lclLocal?.isDest;
  const dest = actDest != null ? actDest : Number.isFinite(fclDest) ? fclDest : lclDestIn ? 0 : lane?.destUsd || 0;
  if (actDest != null) add({ id: "dest", side: "to", usd: dest, actual: true });
  else if (dest) add({ id: "dest", side: "to", usd: dest, est: true, source: lane.source, cite: Number.isFinite(fclDest) ? lane.destFcl.source : null });
  let vat = 0, vatBaseSum = 0;
  list.forEach((x) => {
    x.vatRate = x.T0?.vat ?? tax.vat;
    const vb = (tax.vatOnDutyBase ? x.base : x.cif) + x.duty + x.extras + (tax.vatIncludesFees ? fees * share(x) : 0);
    vatBaseSum += vb;
    vat += vb * (x.vatRate || 0) / 100;
  });
  const vatSame = list.every((x) => x.vatRate === first.vatRate);
  const vatRate = vatSame ? first.vatRate : pct2(vat, vatBaseSum);
  if (list.some((x) => x.vatRate)) add({ id: "vat", side: "to", usd: vat, rate: vatRate, vat: true, recoverable: tax.recoverable !== false, source: T0?.vatSource || tax.source });
  const costUsd = goods + freight + ins + duty + extras + fees + broker + dest;
  const o = (u) => convert(u, "USD", outCur);
  const anyPref = known.some((x) => x.T.pref !== null && x.T.pref !== void 0 && x.T.pref < x.T.mfn);
  return {
    lines,
    currency: outCur,
    warnings,
    goods: o(goods),
    cost: o(costUsd),
    cash: o(costUsd + vat),
    vat: o(vat),
    perUnit: qty ? o(costUsd) / qty : 0,
    goodsPerUnit: qty ? o(goods) / qty : 0,
    ftaApplies,
    ftaSaved: o(ftaSavedUsd),
    rate,
    mfn: T?.mfn ?? null,
    pref: T?.pref ?? null,
    prefName: T?.prefName,
    // ftaGain: FTA 로 실제로 줄어드는 관세가 있음 / mfnZero: 일반 관세가 이미 0% (모든 품목) / originNonKr: 한국산이 아닌 품목이 있어 그 품목은 일반 세율
    ftaGain: ftaSavedUsd > 5e-3,
    ftaAny: anyPref,
    mfnZero: known.length > 0 && known.every((x) => x.T.mfn === 0),
    originNonKr: list.some((x) => x.nonKr),
    items: list.map((x) => ({
      hs: x.hs,
      qty: x.qty,
      rate: x.rate,
      mfn: x.T?.mfn ?? null,
      pref: x.T?.pref ?? null,
      prefName: x.T?.prefName || "",
      fta: x.prefOk,
      nonKr: x.nonKr,
      duty: o(x.duty + x.extras),
      saved: o(x.saved),
      known: !!x.T
    })),
    tariffKnown: allKnown,
    alerts: [...new Set(known.flatMap((x) => x.T.alerts || []))],
    note: T0?.note,
    needsCheck: !allKnown || known.some((x) => !!x.T.needsCheck) || lines.some((l) => l.needsCheck),
    transitDays: lane?.days || null,
    laneSource: lane?.source,
    dutyBase: base
  };
}

// frontend_react/src/workspace/data/fx.js
var ECB_CCY = ["USD", "KRW", "JPY", "CNY", "MXN", "CAD", "GBP", "THB", "IDR", "TRY", "INR", "PLN", "CZK", "HUF", "SEK", "DKK", "RON", "BGN", "SGD"];
var ECB_URL = `https://data-api.ecb.europa.eu/service/data/EXR/D.${ECB_CCY.join("+")}.EUR.SP00.A?lastNObservations=1&format=jsondata`;
function applyFxRates(rows = []) {
  let n5 = 0;
  const used = /* @__PURE__ */ new Map();
  for (const r of rows || []) {
    const v = Number(r.per_usd);
    if (!r.currency || !(v > 0)) continue;
    FX.perUSD[r.currency] = v;
    n5++;
    used.set(r.source_title.split(" ")[0] === "ECB" ? "ECB" : r.currency, r);
  }
  if (!n5) return 0;
  const dates = [...used.values()].map((r) => String(r.as_of).slice(0, 10)).sort();
  FX.asOf = dates[dates.length - 1];
  const ecb = used.get("ECB");
  FX.source = {
    title: `${[...used.values()].map((r) => r.source_title).join(" \xB7 ")}: official central bank rates`,
    url: ecb ? ecb.source_url : [...used.values()][0].source_url
  };
  FX.official = true;
  return n5;
}
export {
  DEST,
  FREIGHT,
  TARIFF,
  applyFreightIndex,
  applyFxRates,
  applyOfficialRates,
  applyTariffChanges,
  convert,
  landedCost
};
