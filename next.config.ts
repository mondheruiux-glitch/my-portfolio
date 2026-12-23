import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import type { NextConfig } from "next";

// Gives each new CV its own address, so browsers never show a kept copy of the old one.
const cv = createHash("md5").update(readFileSync("public/Mondher-Hentati-CV.pdf")).digest("hex").slice(0, 8);

const config: NextConfig = {
  output: "export",
  env: { NEXT_PUBLIC_CV_VERSION: cv },
  trailingSlash: true,
  images: { unoptimized: true },
};

export default config;
