import * as esbuild from "esbuild";
import { copy } from 'esbuild-plugin-copy';
import { zipFolder } from "../../libraries/zip-folder-node/index.js";
import fs from 'node:fs';

const isDev = process.env.NODE_ENV === 'development';

const buildOptions = {
  entryPoints: ["./src/index.ts", "./src/background.ts", "./src/welcome.ts"],
  bundle: true,
  minify: !isDev,
  outdir: "./dist",
  metafile: !isDev, // only want to know the final size
  logLevel: 'debug',
  plugins: [
    copy({
      assets: [
        { from: './public/**', to: './' }
      ]
    })
  ],
}

if (isDev) {
  const context = await esbuild.context(buildOptions);
  await context.watch();
} else {
  const result = await esbuild.build(buildOptions);
  fs.writeFileSync('meta.json', JSON.stringify(result.metafile));
  zipFolder("/dist", "/webstore/sorozatbarat");
}