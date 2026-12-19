// Managed by Apex Cloud - zero external imports so npx cf deploy works in any repo
export default ({ mode }: { mode?: string } = {}) => {
  const isStaging = mode === "staging";
  return {
    worker: {
      name: isStaging ? "muponda-heritage3-website-dev" : "muponda-heritage3-website",
      compatibilityDate: "2026-12-18",
      assets: {
        notFoundHandling: "404-page",
      },
      domains: isStaging ? [] : [],
    },
  };
};
