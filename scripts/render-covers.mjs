// Draws every book cover as SVG and saves it to public/covers/*.webp.
// Run with `npm run covers`. Needs Playwright (global or local) and its Chromium.
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const W = 900;
const H = 1194;

const b64 = (p) => readFileSync(path.join(root, p)).toString("base64");
const face = (family, file, weight, style = "normal") =>
  `@font-face{font-family:"${family}";font-weight:${weight};font-style:${style};src:url(data:font/woff2;base64,${b64(`node_modules/${file}`)})}`;
const fonts = [
  face("IT", "@fontsource-variable/inter-tight/files/inter-tight-latin-wght-normal.woff2", "100 900"),
  face("IT", "@fontsource-variable/inter-tight/files/inter-tight-latin-wght-italic.woff2", "100 900", "italic"),
  face("IS", "@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2", 400),
  face("CG", "@fontsource/cormorant-garamond/files/cormorant-garamond-latin-700-normal.woff2", 700),
].join("");

const range = (n) => Array.from({ length: n }, (_, i) => i);
const text = (lines, { x = 84, y, size, lh = 0.92, fill, font = "IT", weight = 600, ls = -0.045, style = "normal" }) =>
  lines
    .map(
      (l, i) =>
        `<text x="${x}" y="${y + i * size * lh}" font-family="${font}" font-size="${size}" font-weight="${weight}" font-style="${style}" letter-spacing="${size * ls}" fill="${fill}">${l}</text>`,
    )
    .join("");
const author = (fill, y = 1130) => text(["Mondher Hentati"], { y, size: 36, fill, weight: 500, ls: -0.01 });

// Pointed prayer-niche arch, the shape in the Islam Channel logo.
const arch = (cx, base, w, h) => {
  const l = cx - w / 2;
  const r = cx + w / 2;
  const s = base - h + w * 0.62;
  return `M${l} ${base}V${s}C${l} ${s - w * 0.36} ${cx - w * 0.2} ${s - w * 0.46} ${cx} ${base - h}C${cx + w * 0.2} ${s - w * 0.46} ${r} ${s - w * 0.36} ${r} ${s}V${base}Z`;
};
const box = (x, y, s, top, left, right) => {
  const h = s * 0.5;
  return `<path d="M${x} ${y}l${s} ${h}l${-s} ${h}l${-s} ${-h}z" fill="${top}"/><path d="M${x - s} ${y + h}l${s} ${h}v${s}l${-s} ${-h}z" fill="${left}"/><path d="M${x + s} ${y + h}l${-s} ${h}v${s}l${s} ${-h}z" fill="${right}"/>`;
};

const covers = {
  "takaful-web": () => {
    const ink = "#0A1A14";
    return `<rect width="900" height="1194" fill="#00C685"/>
      ${[430, 340, 250].map((r, i) => `<path d="M${450 - r} 1010a${r} ${r} 0 0 1 ${2 * r} 0z" fill="${["#22D79B", "#5BE6B8", "#A9F5DA"][i]}"/>`).join("")}
      <path d="M450 800l150 118h-34v92H334v-92h-34z" fill="${ink}"/><rect x="418" y="926" width="64" height="84" fill="#FFE28A"/>
      <rect y="1010" width="900" height="184" fill="${ink}"/>
      ${text(["Takaful", "Web"], { y: 250, size: 250, lh: 0.86, fill: ink, font: "IS", weight: 400, ls: -0.03 })}${author("#A9F5DA")}`;
  },
  "takaful-dashboard": () => {
    const rows = range(5).map((i) => {
      const on = i === 1;
      const x = on ? 190 : 84;
      const y = 520 + i * 108;
      const fg = on ? "#0A1A14" : "#4C7564";
      return `<rect x="${x}" y="${y}" width="900" height="88" rx="22" fill="${on ? "#00C685" : "#16332A"}"/><circle cx="${x + 48}" cy="${y + 44}" r="18" fill="${fg}"/><rect x="${x + 88}" y="${y + 34}" width="${[230, 300, 180, 260, 210][i]}" height="20" rx="10" fill="${fg}"/><rect x="${x + 520}" y="${y + 34}" width="90" height="20" rx="10" fill="${fg}"/>`;
    });
    return `<rect width="900" height="1194" fill="#0A1A14"/>${rows.join("")}
      ${text(["Takaful", "Dash-", "board"], { y: 190, size: 150, lh: 0.88, fill: "#F2FBF7" })}${author("#8FB8A8")}`;
  },
  "ic-streaming": () => `<rect width="900" height="1194" fill="#FFC800"/>
      <path d="${arch(450, 1194, 640, 740)}" fill="#131015"/>
      <path d="M385 790v210a16 16 0 0 0 25 13l165-105a16 16 0 0 0 0-26L410 777a16 16 0 0 0-25 13z" fill="#FFC800"/>
      ${text(["IC", "Streaming"], { y: 206, size: 196, lh: 0.78, fill: "#131015", font: "CG", weight: 700, ls: -0.045 })}<text x="450" y="1130" text-anchor="middle" font-family="IT" font-size="36" font-weight="500" fill="#FFE58A">Mondher Hentati</text>`,
  "ic-mobile": () => `<rect width="900" height="1194" fill="#131015"/>
      ${[740, 640, 540].map((w, i) => `<path d="${arch(450, 1260, w, 860 - i * 62)}" fill="none" stroke="#FFC800" stroke-width="${[5, 8, 12][i]}"/>`).join("")}
      <clipPath id="a"><path d="${arch(450, 1194, 440, 612)}"/></clipPath>
      <g clip-path="url(#a)"><image href="data:image/webp;base64,${b64("public/work/ic-mobile-phone-2.webp")}" x="230" y="560" width="440" height="952"/></g>
      ${text(["IC Mobile", "App"], { y: 176, size: 176, lh: 0.8, fill: "#FFFFFF", font: "CG", weight: 700, ls: -0.04 })}`,
  rightgive: () => `<rect width="900" height="1194" fill="#D7DF58"/>
      <rect x="262" y="478" width="376" height="66" rx="26" fill="#06382B"/>
      <path d="M290 560h320c0 60 90 70 90 170v290a80 80 0 0 1-80 80H280a80 80 0 0 1-80-80V730c0-100 90-110 90-170z" fill="#EEF2B8" stroke="#06382B" stroke-width="20"/>
      <circle cx="450" cy="970" r="112" fill="#037A44"/><circle cx="450" cy="970" r="88" fill="none" stroke="#D7DF58" stroke-width="8"/>
      <text x="450" y="1024" text-anchor="middle" font-family="IS" font-size="160" fill="#EEF2B8">£</text>
      <path d="M262 760v190" stroke="#fff" stroke-width="20" stroke-linecap="round"/>
      ${text(["Right-", "Give"], { y: 226, size: 232, lh: 0.8, fill: "#06382B", font: "IS", weight: 400, ls: -0.03 })}${author("#06382B", 1156)}`,
  nexumus: () => `<rect width="900" height="1194" fill="#1A2145"/>
      <path d="M450 420L826 600H74z" fill="#E9ECF8"/><circle cx="450" cy="536" r="30" fill="#2F4BFF"/>
      <rect x="74" y="622" width="752" height="34" fill="#E9ECF8"/>
      ${range(5).map((i) => `<rect x="${108 + i * 150}" y="680" width="84" height="300" fill="${i === 3 ? "#2F4BFF" : "#E9ECF8"}"/>${range(3).map((j) => `<rect x="${124 + i * 150 + j * 22}" y="696" width="8" height="268" fill="#1A2145" opacity="${i === 3 ? 0.35 : 0.22}"/>`).join("")}`).join("")}
      <rect x="74" y="1000" width="752" height="40" fill="#E9ECF8"/>
      ${text(["Nexumus"], { y: 236, size: 196, fill: "#fff", font: "CG", weight: 700, ls: -0.035 })}${author("#A9B2DA")}`,
  "mergers-united": () => `<rect width="900" height="1194" fill="#2B3FF5"/>
      <clipPath id="m"><circle cx="330" cy="760" r="270"/></clipPath>
      <circle cx="330" cy="760" r="270" fill="#C9D0FF"/><circle cx="600" cy="760" r="270" fill="#FF8A5C"/>
      <circle cx="600" cy="760" r="270" fill="#10155E" clip-path="url(#m)"/>
      ${text(["Mergers", "United"], { y: 206, size: 190, lh: 0.88, fill: "#fff" })}${author("#D5DAFF")}`,
  "hezli-app": () => `<rect width="900" height="1194" fill="#FFCF1F"/>
      <path d="M690 380C150 460 180 720 480 780S800 1040 600 1300" fill="none" stroke="#1D1D2B" stroke-width="210"/>
      <path d="M690 380C150 460 180 720 480 780S800 1040 600 1300" fill="none" stroke="#FFCF1F" stroke-width="12" stroke-dasharray="58 44"/>
      <circle cx="690" cy="380" r="105" fill="#1D1D2B"/><circle cx="690" cy="380" r="44" fill="#fff"/>
      ${text(["Hezli"], { x: 70, y: 226, size: 260, fill: "#1D1D2B", weight: 850, style: "italic", ls: -0.05 })}${text(["Mobile app"], { y: 312, size: 62, fill: "#1D1D2B", ls: -0.03 })}${author("#1D1D2B")}`,
  "hezli-dashboard": () => `<rect width="900" height="1194" fill="#1D1D2B"/>
      ${range(13).map((i) => { const a = Math.PI + (i / 12) * Math.PI; const c = Math.cos(a); const s = Math.sin(a); return `<path d="M${450 + c * 250} ${930 + s * 250}L${450 + c * 370} ${930 + s * 370}" stroke="${i < 9 ? "#FFCF1F" : "#4A4A60"}" stroke-width="40" stroke-linecap="round"/>`; }).join("")}
      <path d="M450 930L585 750" stroke="#fff" stroke-width="26" stroke-linecap="round"/><circle cx="450" cy="930" r="52" fill="#fff"/>
      ${text(["Hezli"], { x: 70, y: 226, size: 260, fill: "#FFCF1F", weight: 850, style: "italic", ls: -0.05 })}${text(["Dashboard"], { y: 312, size: 62, fill: "#fff", ls: -0.03 })}${author("#A9A9BD")}`,
  "hezli-website": () => `<rect width="900" height="1194" fill="#EFE2BE"/>
      ${box(260, 740, 170, "#FFDF62", "#FFCF1F", "#DDAE00")}${box(620, 740, 170, "#3A3A50", "#1D1D2B", "#2A2A3B")}${box(440, 480, 170, "#FFF6D2", "#FFE58A", "#F2CB45")}
      ${text(["Hezli"], { x: 70, y: 226, size: 260, fill: "#1D1D2B", weight: 850, style: "italic", ls: -0.05 })}${text(["Website"], { y: 312, size: 62, fill: "#1D1D2B", ls: -0.03 })}${author("#1D1D2B", 1146)}`,
  sheelni: () => `<rect width="900" height="1194" fill="#F57E1F"/>
      <g stroke="#FFA65C" fill="none" stroke-width="40"><path d="M-40 520L940 380M-40 860L940 700M120 330L320 1240M560 330L820 1240"/><path d="M-40 1080C300 1000 500 1120 940 960" stroke-width="66"/></g>
      <path d="M450 1040C330 880 240 790 240 660a210 210 0 0 1 420 0c0 130-90 220-210 380z" fill="#14305A"/><circle cx="450" cy="660" r="88" fill="#fff"/>
      ${text(["Sheelni"], { x: 74, y: 230, size: 216, fill: "#14305A", weight: 800, style: "italic", ls: -0.045 })}${author("#14305A")}`,
  "true-gaming": () => `<rect width="900" height="1194" fill="#DA2A2E"/>
      <path d="M170 560h120v130h130v120H290v130H170V810H40V690h130z" fill="#150C0D"/>
      ${[[670, 580], [560, 690], [780, 690], [670, 800]].map(([x, y], i) => `<circle cx="${x}" cy="${y + 60}" r="66" fill="${i === 3 ? "#150C0D" : "#fff"}"/>`).join("")}
      ${text(["True", "Gaming"], { y: 210, size: 216, lh: 0.84, fill: "#fff", weight: 800, ls: -0.05 })}${author("#fff")}`,
  "4wardly": () => `<rect width="900" height="1194" fill="#2F74F5"/>
      <path d="M90 1010C260 1080 420 1010 400 880S190 800 250 940 520 960 590 760" fill="none" stroke="#BFD6FF" stroke-width="12" stroke-dasharray="36 30" stroke-linecap="round"/>
      <path d="M810 420L330 640l170 62z" fill="#fff"/><path d="M810 420L500 702l20 150 74-108z" fill="#BFD6FF"/><path d="M810 420L594 744l116 48z" fill="#fff"/>
      ${text(["4Wardly"], { y: 226, size: 204, fill: "#fff", weight: 700 })}${author("#DCE8FF")}`,
};

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H } });
const only = process.argv.slice(2);
for (const [id, draw] of Object.entries(covers)) {
  if (only.length && !only.includes(id)) continue;
  await page.setContent(
    `<style>${fonts}*{margin:0}svg{display:block}</style><svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${draw()}</svg>`,
  );
  await page.evaluate(() => document.fonts.ready);
  const png = (await page.screenshot({ type: "png" })).toString("base64");
  const webp = await page.evaluate(async (src) => {
    const img = new Image();
    img.src = `data:image/png;base64,${src}`;
    await img.decode();
    const c = Object.assign(document.createElement("canvas"), { width: 720, height: 955 });
    const ctx = c.getContext("2d");
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, 0, 0, 720, 955);
    return c.toDataURL("image/webp", 0.88).split(",")[1];
  }, png);
  writeFileSync(path.join(root, "public/covers", `${id}.webp`), Buffer.from(webp, "base64"));
}
await browser.close();
