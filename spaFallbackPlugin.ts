import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import type { Plugin } from "vite";

export async function copyIndexTo404(outDir: string): Promise<void> {
  const indexPath = join(outDir, "index.html");
  let indexContent: string;

  try {
    indexContent = await readFile(indexPath, "utf8");
  } catch (error) {
    if (
      error &&
      typeof error === "object" &&
      "code" in error &&
      error.code === "ENOENT"
    ) {
      throw new Error(
        `Cannot create 404.html: ${indexPath} does not exist`,
        { cause: error },
      );
    }

    throw error;
  }

  await writeFile(join(outDir, "404.html"), indexContent);
}

export function spaFallbackPlugin(): Plugin {
  let outDir: string;

  return {
    name: "spa-fallback",
    apply: "build",
    configResolved(config) {
      outDir = config.build.outDir;
    },
    async closeBundle() {
      await copyIndexTo404(outDir);
    },
  };
}
