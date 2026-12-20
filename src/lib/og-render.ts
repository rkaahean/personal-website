import { Resvg } from "@resvg/resvg-js";
import { readFile } from "node:fs/promises";
import path from "node:path";
import satori from "satori";
import { OG_HEIGHT, OG_WIDTH, ogCard } from "./og";

const WEIGHTS = [400, 500, 700] as const;

let fonts: Promise<
  { name: string; data: Buffer; weight: (typeof WEIGHTS)[number]; style: "normal" }[]
> | null = null;

// satori reads WOFF/TTF/OTF (not WOFF2); fontsource ships WOFF alongside WOFF2.
function loadFonts() {
  fonts ??= Promise.all(
    WEIGHTS.map(async (weight) => ({
      name: "Inter",
      weight,
      style: "normal" as const,
      data: await readFile(
        path.join(
          process.cwd(),
          "node_modules/@fontsource/inter/files",
          `inter-latin-${weight}-normal.woff`
        )
      ),
    }))
  );
  return fonts;
}

export async function renderOgPng(post: {
  title: string;
  description: string;
  date: Date;
}): Promise<Uint8Array> {
  const svg = await satori(ogCard(post) as Parameters<typeof satori>[0], {
    width: OG_WIDTH,
    height: OG_HEIGHT,
    fonts: await loadFonts(),
  });
  const png = new Resvg(svg, { fitTo: { mode: "width", value: OG_WIDTH } })
    .render()
    .asPng();
  return new Uint8Array(png);
}
