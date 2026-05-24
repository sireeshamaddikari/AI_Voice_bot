import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { e as useRouterState, L as Link, O as Outlet } from "../_libs/tanstack__react-router.mjs";
import { u as useAuth } from "./router-CNCz6dqX.mjs";
import "../_libs/sonner.mjs";
import { F as Flame, f as LayoutDashboard, c as ClipboardList, v as UtensilsCrossed, C as ChartColumn, u as Users, j as Mic, M as MessageCircle, i as LogOut } from "../_libs/lucide-react.mjs";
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
const nav = [{
  to: "/admin",
  label: "Overview",
  icon: LayoutDashboard,
  exact: true
}, {
  to: "/admin/orders",
  label: "Orders",
  icon: ClipboardList
}, {
  to: "/admin/menu",
  label: "Menu",
  icon: UtensilsCrossed
}, {
  to: "/admin/analytics",
  label: "Analytics",
  icon: ChartColumn
}, {
  to: "/admin/staff",
  label: "Staff",
  icon: Users
}, {
  to: "/admin/voice",
  label: "Voice AI",
  icon: Mic
}, {
  to: "/admin/whatsapp",
  label: "WhatsApp",
  icon: MessageCircle
}];
function AdminLayout() {
  const path = useRouterState({
    select: (s) => s.location.pathname
  });
  const {
    name,
    logout
  } = useAuth();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-[260px_1fr] min-h-screen", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "bg-sidebar text-sidebar-foreground p-4 lg:sticky lg:top-0 lg:h-screen flex flex-col", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "flex items-center gap-2 px-2 py-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-9 rounded-xl bg-gradient-hero grid place-items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "size-5 text-primary-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-lg font-semibold", children: "Tandoor.ai" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "mt-6 space-y-1 flex-1", children: nav.map((n) => {
        const active = n.exact ? path === n.to : path.startsWith(n.to);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: n.to, className: `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition ${active ? "bg-sidebar-primary text-sidebar-primary-foreground font-medium" : "text-sidebar-foreground/80 hover:bg-sidebar-accent"}`, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(n.icon, { className: "size-4" }),
          " ",
          n.label
        ] }, n.to);
      }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "border-t border-sidebar-border pt-3 mt-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 py-2 text-xs text-sidebar-foreground/60", children: "Signed in as" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 text-sm font-medium", children: name || "Admin" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: logout, className: "mt-3 w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-sidebar-foreground/80 hover:bg-sidebar-accent", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(LogOut, { className: "size-4" }),
          " Sign out"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "p-6 lg:p-10 overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}) })
  ] }) });
}
export {
  AdminLayout as component
};
