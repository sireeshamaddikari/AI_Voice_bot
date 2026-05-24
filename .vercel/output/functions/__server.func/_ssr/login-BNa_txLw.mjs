import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { u as useNavigate } from "../_libs/tanstack__react-router.mjs";
import { S as SiteHeader } from "./SiteHeader-Czpc3u8B.mjs";
import { u as useAuth } from "./router-CNCz6dqX.mjs";
import "../_libs/sonner.mjs";
import { a as ChefHat, p as Shield } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "node:stream";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/zustand.mjs";
function LoginPage() {
  const login = useAuth((s) => s.login);
  const nav = useNavigate();
  function go(role) {
    login(role, role === "chef" ? "Chef Ramesh" : "Owner");
    nav({
      to: role === "chef" ? "/kitchen" : "/admin"
    });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteHeader, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-3xl px-4 py-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl font-semibold text-center", children: "Staff sign-in" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-muted-foreground mt-2", children: "Demo mode — pick a role to enter the dashboard." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 grid sm:grid-cols-2 gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => go("chef"), className: "group bg-card border border-border rounded-2xl p-8 text-left hover:shadow-warm hover:-translate-y-0.5 transition", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-12 rounded-xl bg-primary/10 text-primary grid place-items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChefHat, { className: "size-6" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-5 font-display text-2xl font-semibold", children: "Kitchen / Chef" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Live order board, status updates." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => go("admin"), className: "group bg-card border border-border rounded-2xl p-8 text-left hover:shadow-warm hover:-translate-y-0.5 transition", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-12 rounded-xl bg-saffron/30 text-foreground grid place-items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "size-6" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-5 font-display text-2xl font-semibold", children: "Admin / Owner" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Analytics, menu, staff, AI workflows." })
        ] })
      ] })
    ] })
  ] });
}
export {
  LoginPage as component
};
