import { readFile, writeFile } from "node:fs/promises";

const { categories } = JSON.parse(await readFile("content/portfolio.json", "utf8"));
const slugs = new Set(categories.map(({ slug }) => slug));
const rules = [
  "/admin https://app.pagescms.org/ 302",
  "/admin/ https://app.pagescms.org/ 302",
];

// O link antigo continua útil mesmo se o fotógrafo reorganizar as categorias.
if (!slugs.has("eventos")) {
  const target = slugs.has("ensaios") ? "/portfolio/ensaios" : "/portfolio";
  rules.push(`/portfolio/eventos ${target} 302`, `/portfolio/eventos/ ${target} 302`);
}

await writeFile("out/_redirects", `${rules.join("\n")}\n`);
