import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { e as useRouterState, L as Link } from "../_libs/tanstack__react-router.mjs";
import { b as useCart, u as useAuth } from "./router-CNCz6dqX.mjs";
import { F as Flame, q as ShoppingBag, U as User } from "../_libs/lucide-react.mjs";
function SiteHeader() {
  const items = useCart((s) => s.items);
  const auth = useAuth();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [mounted, setMounted] = reactExports.useState(false);
  reactExports.useEffect(() => setMounted(true), []);
  const cartCount = mounted ? items.reduce((n, i) => n + i.qty, 0) : 0;
  const role = mounted ? auth.role : null;
  const name = mounted ? auth.name : "";
  const nav = [
    { to: "/", label: "Home" },
    { to: "/menu", label: "Menu" },
    { to: "/voice", label: "Voice Order" },
    { to: "/track", label: "Track Order" }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("header", { className: "sticky top-0 z-40 backdrop-blur-xl bg-background/80 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/", className: "flex items-center gap-2 group", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-9 rounded-xl bg-gradient-hero grid place-items-center shadow-warm group-hover:scale-105 transition", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Flame, { className: "size-5 text-primary-foreground" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-display text-xl font-semibold tracking-tight", children: [
        "Tandoor",
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "." }),
        "ai"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("nav", { className: "hidden md:flex items-center gap-1", children: nav.map((n) => /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: n.to, className: `px-4 py-2 rounded-lg text-sm font-medium transition ${path === n.to ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground"}`, children: n.label }, n.to)) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/cart", className: "relative inline-flex items-center gap-2 rounded-lg px-3 py-2 hover:bg-secondary transition", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "size-5" }),
        cartCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -top-1 -right-1 size-5 rounded-full bg-primary text-primary-foreground text-[11px] font-semibold grid place-items-center", children: cartCount })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: role ? role === "chef" ? "/kitchen" : "/admin" : "/login", className: "inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium hover:bg-secondary transition", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "size-4" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "hidden sm:inline", children: role ? name : "Staff Login" })
      ] })
    ] })
  ] }) });
}
export {
  SiteHeader as S
};
