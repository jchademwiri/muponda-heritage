// Managed by Apex Cloud - zero external imports so npx cf deploy works in any repo
export default ({ mode }: { mode?: string } = {}) => {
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
};
