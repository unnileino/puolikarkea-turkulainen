import fs from "node:fs";
import { HtmlBasePlugin } from "@11ty/eleventy";
import { eleventyImageTransformPlugin } from "@11ty/eleventy-img";

const rows = (t) => String(Array.isArray(t) ? t.join("\n") : t ?? "")
  .split(/\r?\n/).map((r) => r.replace(/^\s*(?:[-•*]|\d+[.)])\s+/, "").trim()).filter(Boolean);
const AMOUNT = /^((?:noin |n\. ?)?[\d½¼¾⅓⅔][\d.,\/–\-½¼¾⅓⅔ ]*(?:\s?(?:kg|g|dl|ml|cl|l|rkl|tl|mm|kpl|pkt|prk|tlk|rs|ps)(?=\s|$))?)\s*(.*)$/i;

export default function (cfg) {
  cfg.addPlugin(HtmlBasePlugin);
  // Big phone photos are resized automatically. A broken photo does not stop the site.
  cfg.addPlugin(eleventyImageTransformPlugin, {
    formats: ["webp", "jpeg"], widths: [480, 960, 1600], failOnError: false, fixOrientation: true,
    htmlOptions: { imgAttributes: { loading: "lazy", decoding: "async" } },
  });
  cfg.addPassthroughCopy({ "src/tyyli": "tyyli",
    "node_modules/@fontsource/caveat-brush/files/caveat-brush-latin-400-normal.woff2": "tyyli/sivellin.woff2",
    "node_modules/@fontsource-variable/source-serif-4/files/source-serif-4-latin-wght-normal.woff2": "tyyli/serif.woff2",
    "node_modules/@fontsource-variable/source-serif-4/files/source-serif-4-latin-wght-italic.woff2": "tyyli/serif-kursiivi.woff2",
    "node_modules/@fontsource-variable/josefin-sans/files/josefin-sans-latin-wght-normal.woff2": "tyyli/josefin.woff2",
    "node_modules/@fontsource/raleway/files/raleway-latin-700-normal.woff2": "tyyli/raleway.woff2" });

  cfg.addCollection("reseptit", (c) => c.getFilteredByGlob("src/reseptit/*.md")
    .sort((a, b) => b.date - a.date || b.inputPath.localeCompare(a.inputPath)));

  // One ingredient or step per line. A line that ends with ":" becomes a subheading.
  cfg.addFilter("rivit", (t) => rows(t).map((r) => {
    if (r.endsWith(":")) return { otsikko: r.slice(0, -1) };
    const m = r.match(AMOUNT);
    return m && m[2] ? { maara: m[1].trim(), teksti: m[2] } : { teksti: r };
  }));
  cfg.addFilter("vaiheet", (t) => rows(t).map((r) => r.endsWith(":") ? { otsikko: r.slice(0, -1) } : { teksti: r }));
  cfg.addFilter("pvm", (d) => new Intl.DateTimeFormat("fi-FI", { timeZone: "UTC" }).format(d));
  cfg.addFilter("luokat", (list) => [...new Set(list.map((r) => r.data.luokka).filter(Boolean))].sort((a, b) => a.localeCompare(b, "fi")));
  const onkoKuva = (k) => typeof k === "string" && k.startsWith("/kuvat/") && fs.existsSync("src" + k);
  cfg.addFilter("onkoKuva", onkoKuva);
  // The round photo on the front page. If it is not set there, the photo from "Minusta" is used.
  cfg.addFilter("profiilikuva", (kuva, sivut) => [kuva, sivut.find((s) => s.url === "/minusta/")?.data.kuva].find(onkoKuva));
  // Extra photos: each is a photo with an optional caption. A plain path also works.
  cfg.addFilter("kuvalista", (k) => [k ?? []].flat()
    .map((x) => (typeof x === "string" ? { kuva: x } : x ?? {})).filter((x) => onkoKuva(x.kuva)));


  return { dir: { input: "src", output: "_site" }, markdownTemplateEngine: false, htmlTemplateEngine: "njk", pathPrefix: process.env.PATH_PREFIX || "/" };
}
