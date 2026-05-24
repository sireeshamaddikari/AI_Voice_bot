import { j as jsxRuntimeExports } from "../_libs/react.mjs";
const staff = [{
  name: "Ramesh K.",
  role: "Head Chef",
  shift: "Evening",
  status: "active"
}, {
  name: "Anita S.",
  role: "Sous Chef",
  shift: "Evening",
  status: "active"
}, {
  name: "Vikram J.",
  role: "Kitchen Helper",
  shift: "Morning",
  status: "off"
}, {
  name: "Priya M.",
  role: "Order Manager",
  shift: "Full day",
  status: "active"
}];
function Staff() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl font-semibold mb-6", children: "Staff" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-2xl overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { className: "bg-secondary/50 text-left text-xs uppercase tracking-wider text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3", children: "Name" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "Role" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "Shift" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { children: "Status" })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: staff.map((s) => /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-t border-border", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium", children: s.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: s.role }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: s.shift }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: `text-xs px-2 py-0.5 rounded-full capitalize ${s.status === "active" ? "bg-success/15 text-success" : "bg-muted text-muted-foreground"}`, children: s.status }) })
      ] }, s.name)) })
    ] }) })
  ] });
}
export {
  Staff as component
};
