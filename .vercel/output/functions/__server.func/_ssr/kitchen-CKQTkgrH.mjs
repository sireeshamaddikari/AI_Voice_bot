import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { S as SiteHeader } from "./SiteHeader-Czpc3u8B.mjs";
import { d as useOrders } from "./router-CNCz6dqX.mjs";
import "../_libs/sonner.mjs";
import { G as Globe, M as MessageCircle, m as Phone } from "../_libs/lucide-react.mjs";
import "../_libs/tanstack__react-router.mjs";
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
const channelIcon = {
  voice: Phone,
  whatsapp: MessageCircle,
  web: Globe
};
const next = {
  received: "preparing",
  preparing: "ready",
  ready: "completed",
  completed: null
};
const colors = {
  received: "bg-saffron/20 text-foreground border-saffron/40",
  preparing: "bg-primary/10 text-primary border-primary/30",
  ready: "bg-success/15 text-success border-success/30",
  completed: "bg-muted text-muted-foreground border-border"
};
function KitchenPage() {
  const {
    orders,
    updateStatus
  } = useOrders();
  const buckets = ["received", "preparing", "ready", "completed"];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteHeader, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 py-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl sm:text-4xl font-semibold", children: "Kitchen Display" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Drag orders down the line as they progress." })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "size-2 rounded-full bg-success animate-pulse" }),
          " Live"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid md:grid-cols-2 xl:grid-cols-4 gap-4", children: buckets.map((b) => {
        const list = orders.filter((o) => o.status === b);
        return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-secondary/40 rounded-2xl p-3 min-h-[300px]", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between px-2 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display font-semibold capitalize", children: b }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs px-2 py-0.5 rounded-full bg-card border border-border", children: list.length })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            list.map((o) => {
              const Ch = channelIcon[o.channel];
              return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-xl p-4 border border-border shadow-soft", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-mono text-xs text-muted-foreground", children: o.id }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full border ${colors[o.status]}`, children: o.status })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mt-1.5 text-sm", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Ch, { className: "size-3.5 text-muted-foreground" }),
                  " ",
                  o.customer
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "mt-3 space-y-1 text-sm", children: o.items.map((it, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx("li", { className: "flex justify-between", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                  it.qty,
                  " × ",
                  it.name
                ] }) }, idx)) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-3 flex items-center justify-between text-xs text-muted-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: o.placedAt }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-foreground", children: [
                    "₹",
                    o.total
                  ] })
                ] }),
                next[o.status] && /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: () => updateStatus(o.id, next[o.status]), className: "mt-3 w-full rounded-lg bg-primary text-primary-foreground py-2 text-sm font-medium hover:scale-[1.01] transition", children: [
                  "Mark ",
                  next[o.status]
                ] })
              ] }, o.id);
            }),
            list.length === 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground text-center py-6", children: "Nothing here." })
          ] })
        ] }, b);
      }) })
    ] })
  ] });
}
export {
  KitchenPage as component
};
