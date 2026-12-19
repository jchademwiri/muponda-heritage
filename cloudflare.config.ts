// Managed by Apex Cloud - zero external imports so npx cf deploy works in any repo
export default ({ mode }: { mode?: string } = {}) => {
  const isStaging = mode === "staging";
  return {
    worker: {
      name: isStaging ? "muponda-heritage2-website-dev" : "muponda-heritage2-website",
      compatibilityDate: "2026-12-18",
      assets: {
        notFoundHandling: "404-page",
      },
      domains: isStaging ? ["dev-test2.playhousemedia.net"] : ["test2.playhousemedia.net"],
    },
  };
};
