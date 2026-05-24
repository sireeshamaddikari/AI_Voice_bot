import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { M as MessageCircle } from "../_libs/lucide-react.mjs";
function WhatsApp() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl font-semibold", children: "WhatsApp Bot" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-2", children: "Take orders directly inside WhatsApp." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 grid lg:grid-cols-[360px_1fr] gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-[#075E54] rounded-3xl p-3 shadow-warm", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-[#ECE5DD] rounded-2xl h-[520px] p-4 flex flex-col gap-2 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Msg, { me: false, children: [
          "Hi! 👋 Welcome to Tandoor. Reply ",
          /* @__PURE__ */ jsxRuntimeExports.jsx("b", { children: "MENU" }),
          " to see today's menu."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Msg, { me: true, children: "menu" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Msg, { me: false, children: [
          "🍛 Mains",
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
          "1. Butter Chicken — ₹420",
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
          "2. Paneer Butter Masala — ₹360",
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
          "3. Biryani — ₹380",
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
          "Reply with item numbers."
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Msg, { me: true, children: "1, 3 and 2 naans" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Msg, { me: false, children: [
          "Got it ✅",
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
          "1× Butter Chicken",
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
          "1× Biryani",
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
          "2× Naan",
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
          "Total: ₹880",
          /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
          "Pay → upi://pay?…"
        ] })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-10 rounded-xl bg-success/15 text-success grid place-items-center mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(MessageCircle, { className: "size-5" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold", children: "Connect WhatsApp Business" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Link your Meta WhatsApp Business number to start taking orders. Supports text and voice notes." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "mt-4 rounded-xl bg-success text-white px-4 py-2.5 text-sm font-medium", children: "Connect (coming up)" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl p-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-lg font-semibold", children: "Auto-replies" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("ul", { className: "mt-3 space-y-2 text-sm text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "· Send menu on first message" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "· Confirm order with summary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "· Send UPI/payment link" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("li", { children: "· Push status updates: Preparing → Ready → Out for delivery" })
          ] })
        ] })
      ] })
    ] })
  ] });
}
function Msg({
  me = false,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `max-w-[80%] px-3 py-2 rounded-lg shadow-sm ${me ? "ml-auto bg-[#DCF8C6]" : "bg-white"}`, children });
}
export {
  WhatsApp as component
};
