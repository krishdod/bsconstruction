import { spawnSync } from "node:child_process";
import { readdir, rm, stat } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const siteDirectory = fileURLToPath(new URL("../", import.meta.url));
const nextBin = fileURLToPath(
  new URL("../node_modules/next/dist/bin/next", import.meta.url),
);
const build = spawnSync(process.execPath, [nextBin, "build"], {
  cwd: siteDirectory,
  env: { ...process.env, CF_PAGES: "1" },
  stdio: "inherit",
});

if (build.error) throw build.error;
if (build.status !== 0) process.exit(build.status ?? 1);

const outputDirectory = join(siteDirectory, "out");
// The unused original exceeds Pages' limit. Keep the source in public intact.
await rm(join(outputDirectory, "logo-animation.mp4"), { force: true });

async function checkAssetSizes(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const assetPath = join(directory, entry.name);
    if (entry.isDirectory()) {
      await checkAssetSizes(assetPath);
    } else if ((await stat(assetPath)).size > 25 * 1024 * 1024) {
      throw new Error(`Cloudflare Pages assets must be at most 25 MiB: ${assetPath}`);
    }
  }
}

await checkAssetSizes(outputDirectory);
console.log("Cloudflare Pages export ready in out/; all assets fit the 25 MiB limit.");
