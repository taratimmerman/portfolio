import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { copyIndexTo404 } from "./spaFallbackPlugin";

describe("copyIndexTo404", () => {
  let outDir: string | undefined;

  afterEach(async () => {
    if (outDir) {
      await rm(outDir, { recursive: true, force: true });
      outDir = undefined;
    }
  });

  it("copies index.html to 404.html", async () => {
    outDir = await mkdtemp(join(tmpdir(), "spa-fallback-"));
    const indexContent = "<!doctype html><html></html>";
    await writeFile(join(outDir, "index.html"), indexContent);

    await copyIndexTo404(outDir);

    await expect(readFile(join(outDir, "404.html"), "utf8")).resolves.toBe(
      indexContent,
    );
  });

  it("throws a clear error when index.html is missing", async () => {
    outDir = await mkdtemp(join(tmpdir(), "spa-fallback-"));

    await expect(copyIndexTo404(outDir)).rejects.toThrow(
      `Cannot create 404.html: ${join(outDir, "index.html")} does not exist`,
    );
  });
});
