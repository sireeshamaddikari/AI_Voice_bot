import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { S as SiteHeader } from "./SiteHeader-Czpc3u8B.mjs";
import { R as Route$d, d as useOrders } from "./router-CNCz6dqX.mjs";
import "../_libs/sonner.mjs";
import { R as Receipt, a as ChefHat, B as Bike, b as CircleCheck } from "../_libs/lucide-react.mjs";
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
const steps = [{
  key: "received",
  label: "Received",
  Icon: Receipt
}, {
  key: "preparing",
  label: "In the Kitchen",
  Icon: ChefHat
}, {
  key: "ready",
  label: "Ready",
  Icon: Bike
}, {
  key: "completed",
  label: "Completed",
  Icon: CircleCheck
}];
function TrackPage() {
  const {
    id
  } = Route$d.useSearch();
  const [query, setQuery] = reactExports.useState(id);
  const orders = useOrders((s) => s.orders);
  const order = orders.find((o) => o.id.toLowerCase() === query.toLowerCase());
  const stepIdx = order ? steps.findIndex((s) => s.key === order.status) : -1;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteHeader, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-3xl px-4 sm:px-6 py-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl font-semibold", children: "Track your order" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 flex gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("input", { value: query, onChange: (e) => setQuery(e.target.value), placeholder: "Order ID e.g. ORD-1042", className: "flex-1 px-4 py-3 rounded-xl border border-border bg-card focus:outline-none focus:ring-2 focus:ring-ring" }) }),
      order ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 bg-card border border-border rounded-2xl p-6 sm:p-8", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between flex-wrap gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Order" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-2xl font-semibold", children: order.id })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs uppercase tracking-wider px-3 py-1 rounded-full bg-primary/10 text-primary font-semibold", children: order.channel })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-5 left-5 right-5 h-0.5 bg-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-full bg-primary transition-all", style: {
            width: `${stepIdx / (steps.length - 1) * 100}%`
          } }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative grid grid-cols-4 gap-2", children: steps.map((s, i) => {
            const done = i <= stepIdx;
            return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center text-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `size-10 rounded-full grid place-items-center transition ${done ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(s.Icon, { className: "size-5" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `mt-2 text-xs font-medium ${done ? "text-foreground" : "text-muted-foreground"}`, children: s.label })
            ] }, s.key);
          }) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 border-t border-border pt-6 space-y-2", children: [
          order.items.map((it, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              it.qty,
              " × ",
              it.name
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
              "₹",
              it.qty * it.price
            ] })
          ] }, idx)),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-semibold pt-3 border-t border-border mt-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
              "₹",
              order.total
            ] })
          ] })
        ] })
      ] }) : query ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 text-center text-muted-foreground py-12", children: "No order found with that ID." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-10 text-center text-muted-foreground py-12", children: "Enter an order ID to start tracking." })
    ] })
  ] });
}
export {
  TrackPage as component
};
