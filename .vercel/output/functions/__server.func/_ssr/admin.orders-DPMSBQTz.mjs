import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { d as useOrders } from "./router-CNCz6dqX.mjs";
import "../_libs/sonner.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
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
import "../_libs/zustand.mjs";
const statuses = ["received", "preparing", "ready", "completed"];
function AdminOrders() {
  const {
    orders,
    updateStatus
  } = useOrders();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl font-semibold mb-6", children: "Orders" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-2xl overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-secondary/50 text-left text-xs uppercase tracking-wider text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3", children: "ID" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "Customer" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "Channel" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "Items" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "Total" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "Status" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: orders.map((o) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-border", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-mono", children: o.id }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: o.customer }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "capitalize", children: o.channel }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "text-muted-foreground max-w-xs truncate", children: o.items.map((i) => `${i.qty}× ${i.name}`).join(", ") }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "font-medium", children: [
          "₹",
          o.total
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx("select", { value: o.status, onChange: (e) => updateStatus(o.id, e.target.value), className: "bg-secondary rounded-md px-2 py-1 text-xs capitalize", children: statuses.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsx("option", { value: s, children: s }, s)) }) })
      ] }, o.id)) })
    ] }) })
  ] });
}
export {
  AdminOrders as component
};
