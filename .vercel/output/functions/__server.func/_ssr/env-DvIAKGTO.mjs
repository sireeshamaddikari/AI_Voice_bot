import { T as TSS_SERVER_FUNCTION } from "./server-B_nBl6eh.mjs";
var createServerRpc = (serverFnMeta, splitImportFn) => {
  const url = "/_serverFn/" + serverFnMeta.id;
  return Object.assign(splitImportFn, {
    url,
    serverFnMeta,
    [TSS_SERVER_FUNCTION]: true
  });
};
const __vite_import_meta_env__ = { "BASE_URL": "/", "DEV": false, "MODE": "production", "PROD": true, "SSR": true, "TSS_DEV_SERVER": "false", "TSS_DEV_SSR_STYLES_BASEPATH": "/", "TSS_DEV_SSR_STYLES_ENABLED": "true", "TSS_DISABLE_CSRF_MIDDLEWARE_WARNING": "false", "TSS_INLINE_CSS_ENABLED": "false", "TSS_ROUTER_BASEPATH": "", "TSS_SERVER_FN_BASE": "/_serverFn/", "VITE_DEEPGRAM_API_KEY": "45a75fb27dd07c871a600291c0ba06b09e3d8ac7", "VITE_GEMINI_API_KEY": "AIzaSyBUm2MbUNetfBED2DozaoaLnD6OtJLsHFQ", "VITE_SARVAM_API_KEY": "sk_1ssbhn6o_VbJMSxm6Aw3R912dvGFPyLoo" };
function serverEnv(...keys) {
  const metaEnv = __vite_import_meta_env__;
  for (const key of keys) {
    const value = process.env[key]?.trim();
    if (value) return value;
    const viteValue = metaEnv[key]?.trim();
    if (viteValue) return viteValue;
  }
  return "";
}
export {
  createServerRpc as c,
  serverEnv as s
};
