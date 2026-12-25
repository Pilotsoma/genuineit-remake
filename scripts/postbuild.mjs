// Post-build steps for the static export (out/):
//  - copy the Apache .htaccess (redirects, headers) into out/, or on Vercel leave out the
//    Apache/PHP files, which would otherwise be served as plain text
//  - verify every LCA PDF referenced by content exists in out/
import { copyFileSync, existsSync, readFileSync, rmSync } from "node:fs";
import { join } from "node:path";

const out = "out";
if (!existsSync(out)) {
  console.error("postbuild: out/ not found");
  process.exit(1);
}
if (process.env.VERCEL) {
  rmSync(join(out, "api"), { recursive: true, force: true });
  console.log("postbuild: Vercel build, Apache/PHP files left out");
} else if (existsSync("deploy/apache/.htaccess")) {
  copyFileSync("deploy/apache/.htaccess", join(out, ".htaccess"));
  console.log("postbuild: copied .htaccess");
}
const lca = JSON.parse(readFileSync("src/content/compliance/lca-records.json", "utf8"));
const missing = lca.filter((r) => r.document?.available && !existsSync(join(out, decodeURI(r.document.path))));
if (missing.length) {
  console.error("postbuild: LCA documents missing from export:", missing.map((m) => m.document.path));
  process.exit(1);
}
console.log(`postbuild: ${lca.length} LCA records, all available documents present`);
