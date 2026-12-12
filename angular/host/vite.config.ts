import { federation } from "@module-federation/vite";
import { ngp } from "@push-based/vite-plugin-ngp";
import { defineConfig } from "vite";
import packageJson from "./package.json" with { type: "json" };

const { dependencies } = packageJson;
const shared = Object.fromEntries(
  ["@angular/common", "@angular/core", "@angular/platform-browser", "rxjs", "tslib"].map((pkg) => [
    pkg,
    {
      singleton: true,
      requiredVersion: dependencies[pkg as keyof typeof dependencies],
    },
  ])
);

// https://vitejs.dev/config/
export default defineConfig(() => ({
  build: {
    target: "chrome89",
  },
  plugins: [
    federation({
      dts: false,
      dev: {
        remoteHmr: true,
      },
      name: "host",
      remotes: {
        remote: {
          type: "module",
          name: "remote",
          entry: "http://localhost:4174/remoteEntry.js",
          entryGlobalName: "remote",
          shareScope: "default",
        },
      },
      exposes: {},
      filename: "remoteEntry.js",
      shared,
    }),
    ngp(),
  ],
}));
