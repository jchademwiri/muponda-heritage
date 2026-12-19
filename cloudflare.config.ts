import { defineConfig } from "cf/config";

export default defineConfig(({ mode }) => {
  const isStaging = mode === "staging";
  return {
    worker: {
      name: isStaging ? "muponda-heritage2-website-dev" : "muponda-heritage2-website",
      compatibilityDate: "2026-12-18",
      assets: {
        directory: "./dist",
      },
      domains: isStaging ? ["dev-test2.playhousemedia.net"] : ["test2.playhousemedia.net"],
    },
  };
});
