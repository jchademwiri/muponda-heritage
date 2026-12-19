import { defineConfig } from "cf/config";

export default defineConfig(({ mode }) => {
  const isStaging = mode === "staging";
  return {
    worker: {
      name: isStaging ? "muponda-heritage-dev" : "muponda-heritage",
      compatibilityDate: "2026-12-18",
      assets: {
        directory: "./dist",
      },
      domains: isStaging ? ["dev-test.playhousemedia.net"] : ["test.playhousemedia.net"],
    },
  };
});
