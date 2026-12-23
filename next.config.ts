import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import type { NextConfig } from "next";

// New files get a new address, so browsers never show a kept copy of an old CV or cover.
const version = (files: string[]) => files.reduce((h, f) => h.update(readFileSync(f)), createHash("md5")).digest("hex").slice(0, 8);
const covers = readdirSync("public/covers").sort().map((f) => `public/covers/${f}`);

const config: NextConfig = {
  output: "export",
  env: {
    NEXT_PUBLIC_CV_VERSION: version(["public/Mondher-Hentati-CV.pdf"]),
    NEXT_PUBLIC_ART_VERSION: version([...covers, "public/with-claude.webp", "public/og.jpg"]),
  },
  trailingSlash: true,
  images: { unoptimized: true },
};

export default config;
