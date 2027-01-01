import fs from "node:fs";
const slug = (f) => f.replace(/\.md$/, "").replace(/^\d{4}-\d{2}-\d{2}-/, "");
export default {
  layout: "resepti.njk",
  permalink: ({ page }) => {
    // Two recipes with the same name: the newer one gets its date in the address.
    const me = page.inputPath.split("/").pop();
    const same = fs.readdirSync("src/reseptit").filter((f) => f.endsWith(".md") && slug(f) === slug(me)).sort();
    return `/reseptit/${same[0] === me ? slug(me) : me.replace(/\.md$/, "")}/`;
  },
};
