import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { S as SiteHeader } from "./SiteHeader-Czpc3u8B.mjs";
import { m as menu } from "./router-CNCz6dqX.mjs";
import "../_libs/sonner.mjs";
import { s as Sparkles, A as ArrowRight, j as Mic, a as ChefHat, m as Phone, M as MessageCircle, G as Globe, C as ChartColumn } from "../_libs/lucide-react.mjs";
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
const heroImg = "/assets/hero-food-DGqwpbAR.jpg";
function Landing() {
  const popular = menu.filter((m) => m.popular).slice(0, 3);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteHeader, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-warm" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative mx-auto max-w-7xl px-4 sm:px-6 pt-16 pb-24 grid lg:grid-cols-2 gap-12 items-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 rounded-full border border-border bg-card/60 backdrop-blur px-3 py-1 text-xs font-medium", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "size-3.5 text-primary" }),
            " Now with multilingual Voice AI"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "mt-6 font-display text-5xl sm:text-6xl lg:text-7xl font-semibold leading-[1.05] text-balance", children: [
            "Your kitchen.",
            /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "On autopilot." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-6 text-lg text-muted-foreground max-w-lg text-balance", children: "Tandoor.ai answers every call, every WhatsApp, and every tap on your menu — taking orders in English, हिंदी and తెలుగు, then dropping them straight into the kitchen." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 flex flex-wrap gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/menu", className: "inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-primary-foreground font-medium shadow-warm hover:scale-[1.02] transition", children: [
              "Order now ",
              /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "size-4" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/voice", className: "inline-flex items-center gap-2 rounded-xl border border-border bg-card px-6 py-3 font-medium hover:bg-secondary transition", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Mic, { className: "size-4" }),
              " Try Voice AI"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/login", className: "inline-flex items-center gap-2 rounded-xl px-6 py-3 font-medium text-muted-foreground hover:text-foreground transition", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(ChefHat, { className: "size-4" }),
              " Staff login"
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-10 grid grid-cols-3 gap-6 max-w-md", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { n: "98%", label: "Order accuracy" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { n: "<2s", label: "AI response" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Stat, { n: "3×", label: "Throughput" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "aspect-[4/3] rounded-3xl overflow-hidden shadow-warm ring-1 ring-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("img", { src: heroImg, alt: "Spread of dishes", width: 1536, height: 1024, className: "w-full h-full object-cover" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -bottom-6 -left-6 bg-card border border-border rounded-2xl p-4 shadow-soft w-64 hidden sm:block", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-10 rounded-full bg-success/15 grid place-items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Mic, { className: "size-5 text-success" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Live order" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm font-medium", children: '"Two butter chicken, one naan…"' })
            ] })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute -top-6 -right-6 bg-card border border-border rounded-2xl p-4 shadow-soft hidden sm:block", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground", children: "Tonight's revenue" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-2xl font-semibold", children: "₹ 41,820" })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "mx-auto max-w-7xl px-4 sm:px-6 py-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-4xl sm:text-5xl font-semibold text-balance max-w-2xl", children: [
        "Three ways to order. ",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "One smart kitchen." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-12 grid md:grid-cols-3 gap-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChannelCard, { icon: Phone, title: "Voice AI Calls", desc: "Customers call your number. AI answers, takes the order, confirms, and books a slot.", tint: "bg-primary/10 text-primary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChannelCard, { icon: MessageCircle, title: "WhatsApp Bot", desc: "Send the menu, accept text & voice notes, share UPI links and live order updates.", tint: "bg-success/10 text-success" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChannelCard, { icon: Globe, title: "Web Ordering", desc: "A blazing-fast menu site with cart, checkout and tracking — your customers will love it.", tint: "bg-saffron/20 text-foreground" })
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-secondary/40 border-y border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 py-20", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end justify-between mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl font-semibold", children: "Tonight's favourites" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/menu", className: "text-sm font-medium text-primary inline-flex items-center gap-1", children: [
          "View full menu ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "size-4" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-5", children: popular.map((m) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "group bg-card border border-border rounded-2xl p-6 hover:shadow-warm transition", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-5xl", children: m.emoji }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-4 font-display text-xl font-semibold", children: m.name }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: m.description }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-4 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold", children: [
            "₹",
            m.price
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/menu", className: "text-sm text-primary font-medium", children: "Order →" })
        ] })
      ] }, m.id)) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "mx-auto max-w-7xl px-4 sm:px-6 py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid lg:grid-cols-2 gap-12 items-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs font-medium", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ChartColumn, { className: "size-3.5 text-primary" }),
          " For restaurant owners"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "mt-6 font-display text-4xl sm:text-5xl font-semibold text-balance", children: "Run a tighter kitchen with AI in the loop." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-5 text-muted-foreground text-lg", children: "Real-time order board, daily revenue, peak hour heatmaps, and a kitchen view chefs can actually use during a Friday rush." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 grid sm:grid-cols-2 gap-4", children: ["Real-time KDS", "Multi-channel orders", "Voice analytics", "UPI / Card / WhatsApp Pay"].map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 rounded-xl border border-border bg-card p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-2 rounded-full bg-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-medium", children: f })
        ] }, f)) })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-3xl bg-charcoal text-cream p-8 shadow-warm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs uppercase tracking-widest text-cream/60", children: "Live kitchen feed" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-6 space-y-3", children: [{
          id: "ORD-1042",
          name: "Butter Chicken ×1, Naan ×2",
          chan: "WA"
        }, {
          id: "ORD-1041",
          name: "Hyderabadi Biryani ×2",
          chan: "Voice"
        }, {
          id: "ORD-1040",
          name: "Paneer Tikka, Lassi ×2",
          chan: "Web"
        }].map((o) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between bg-white/5 rounded-xl p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-xs text-cream/60", children: [
              o.id,
              " · ",
              o.chan
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: o.name })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-2 rounded-full bg-saffron animate-pulse" })
        ] }, o.id)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/admin", className: "mt-8 inline-flex items-center gap-2 text-saffron font-medium", children: [
          "Open admin dashboard ",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "size-4" })
        ] })
      ] })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("footer", { className: "border-t border-border py-10 text-center text-sm text-muted-foreground", children: [
      "© ",
      (/* @__PURE__ */ new Date()).getFullYear(),
      " Tandoor.ai · Built for restaurants that move fast"
    ] })
  ] });
}
function Stat({
  n,
  label
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-display text-3xl font-semibold", children: n }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-xs text-muted-foreground mt-1", children: label })
  ] });
}
function ChannelCard({
  icon: Icon,
  title,
  desc,
  tint
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "group bg-card border border-border rounded-2xl p-7 hover:shadow-warm hover:-translate-y-0.5 transition", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `size-12 rounded-xl grid place-items-center ${tint}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "size-6" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "mt-5 font-display text-2xl font-semibold", children: title }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-muted-foreground", children: desc })
  ] });
}
export {
  Landing as component
};
