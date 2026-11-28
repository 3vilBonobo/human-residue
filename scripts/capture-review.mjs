import { chromium } from "playwright";
import { mkdir, writeFile, readFile, stat } from "node:fs/promises";
import { join, resolve, extname, sep } from "node:path";

const out = join(process.cwd(), "qa", "morphology-review");
const baseUrl=process.env.CAPTURE_BASE_URL ?? "http://127.0.0.1:5180";
const root=resolve(process.cwd(),"dist-lab");
await mkdir(join(out, "families"), { recursive: true });
await mkdir(join(out, "specimens"), { recursive: true });
await mkdir(join(out, "screenshots"), { recursive: true });
const browser = await chromium.launch({
  headless: true,
  executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
});
const page = await browser.newPage({ viewport: { width: 1440, height: 1100 }, deviceScaleFactor: 1 });
await page.route(`${baseUrl}/**`,async route=>{
  try {
    const url=new URL(route.request().url());
    const requested=decodeURIComponent(url.pathname==="/"?"/lab.html":url.pathname);
    const file=resolve(root,`.${requested}`);
    if(file!==root&&!file.startsWith(root+sep)) return route.fulfill({status:403,body:"Forbidden"});
    if(!(await stat(file)).isFile()) return route.fulfill({status:404,body:"Not found"});
    const mime={".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".json":"application/json",".woff2":"font/woff2",".svg":"image/svg+xml",".png":"image/png"}[extname(file)]??"application/octet-stream";
    await route.fulfill({status:200,contentType:mime,body:await readFile(file)});
  } catch { await route.fulfill({status:404,body:"Not found"}); }
});
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
await page.goto(`${baseUrl}/lab.html`, { waitUntil: "load" });
await page.screenshot({ path: join(out, "screenshots", "laboratory-desktop.png"), fullPage: true });
await page.setViewportSize({ width: 390, height: 844 });
await page.screenshot({ path: join(out, "screenshots", "laboratory-mobile.png"), fullPage: true });
const manifest = await page.evaluate(async () => {
  const { createGenome, families, materials } = await import("/capture-engine/genome.js");
  const { renderOrganism } = await import("/capture-engine/render.js");
  const defs = [];
  for (const [familyIndex,family] of families.entries())
    for (let i = 0; i < (familyIndex<4?17:16); i++) {
      const seed = 20261128 + family.length * 1000 + i * 37;
      const g = createGenome(seed, family, materials[(i + family.length) % materials.length]);
      defs.push({ ...g, id: `${family.toLowerCase()}-${String(i + 1).padStart(2, "0")}` });
    }
  function draw(g, size = 260, phase = 0) {
    const c = document.createElement("canvas");
    c.width = size;
    c.height = Math.round(size * 0.82);
    const ctx = c.getContext("2d");
    ctx.fillStyle = "#080d0c";
    ctx.fillRect(0, 0, c.width, c.height);
    renderOrganism(ctx, g, 1, phase);
    return c;
  }
  function sheet(items, cols, cell = 260) {
    const rows = Math.ceil(items.length / cols),
      c = document.createElement("canvas");
    c.width = cols * cell;
    c.height = rows * (cell + 34);
    const x = c.getContext("2d");
    x.fillStyle = "#080d0c";
    x.fillRect(0, 0, c.width, c.height);
    items.forEach((g, i) => {
      const tile = draw(g, cell);
      const px = (i % cols) * cell,
        py = Math.floor(i / cols) * (cell + 34);
      x.drawImage(tile, px, py);
      x.fillStyle = "#dadbd1";
      x.font = "12px monospace";
      x.fillText(`${g.family} · ${g.material} · ${g.seed}`, px + 9, py + cell + 22);
    });
    return c.toDataURL("image/png");
  }
  return {
    defs,
    all: sheet(defs, 10, 240),
    sheets: Object.fromEntries(
      families.map((f) => [f, sheet(defs.filter((g) => g.family === f).slice(0, 12), 4, 300)]),
    ),
    specimens: defs
      .filter((g, i) => i % 9 === 0)
      .slice(0, 12)
      .map((g) => ({ g, png: draw(g, 1200).toDataURL("image/png") })),
  };
});
const save = (path, url) => writeFile(path, Buffer.from(url.split(",")[1], "base64"));
await save(join(out, "contact-sheet-100.png"), manifest.all);
for (const [f, url] of Object.entries(manifest.sheets))
  await save(join(out, "families", `${f.toLowerCase()}-12.png`), url);
for (const { g, png } of manifest.specimens) await save(join(out, "specimens", `${g.id}-${g.seed}.png`), png);
await writeFile(
  join(out, "manifest.json"),
  JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
    source: `Laboratory build served at ${baseUrl}/lab.html`,
      baseline: "Historical pre-edit baseline unavailable",
      specimens: manifest.defs.map(({ id, ...g }) => ({ id, ...g })),
    },
    null,
    2,
  ),
);
await writeFile(join(out, "capture-errors.json"), JSON.stringify(errors, null, 2));
console.log(
  JSON.stringify(
    { out, specimens: manifest.defs.length, selected: manifest.specimens.map((x) => x.g.id), errors },
    null,
    2,
  ),
);
await browser.close();
