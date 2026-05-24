import { Q as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { Q as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { b as createRouter, a as createRootRouteWithContext, d as useRouter, L as Link, O as Outlet, H as HeadContent, S as Scripts, c as createFileRoute, l as lazyRouteComponent } from "../_libs/tanstack__react-router.mjs";
import { H as redirect } from "../_libs/tanstack__router-core.mjs";
import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { T as Toaster$1 } from "../_libs/sonner.mjs";
import { c as create, p as persist } from "../_libs/zustand.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "node:stream";
import "../_libs/isbot.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
const Toaster = ({ ...props }) => {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    Toaster$1,
    {
      className: "toaster group",
      toastOptions: {
        classNames: {
          toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-muted-foreground",
          actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
        }
      },
      ...props
    }
  );
};
const appCss = "/assets/styles-CMFZ9qWf.css";
function NotFoundComponent() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-7xl font-bold", children: "404" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "This page is off the menu." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", className: "mt-6 inline-flex rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground", children: "Go home" })
  ] }) });
}
function ErrorComponent({ error, reset }) {
  const router2 = useRouter();
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex min-h-screen items-center justify-center bg-background px-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-md text-center", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-semibold", children: "Something burned in the kitchen" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: error.message }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { onClick: () => {
      router2.invalidate();
      reset();
    }, className: "mt-6 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground", children: "Try again" })
  ] }) });
}
const Route$f = createRootRouteWithContext()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Tandoor.ai — AI Restaurant Ordering: Voice, WhatsApp & Web" },
      { name: "description", content: "Automate restaurant ordering with Voice AI calls, WhatsApp bots, and a beautiful web menu. Real-time kitchen, analytics & payments." },
      { name: "author", content: "Tandoor.ai" },
      { property: "og:title", content: "Tandoor.ai — AI Restaurant Ordering: Voice, WhatsApp & Web" },
      { property: "og:description", content: "Automate restaurant ordering with Voice AI calls, WhatsApp bots, and a beautiful web menu. Real-time kitchen, analytics & payments." },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: "Tandoor.ai — AI Restaurant Ordering: Voice, WhatsApp & Web" },
      { name: "twitter:description", content: "Automate restaurant ordering with Voice AI calls, WhatsApp bots, and a beautiful web menu. Real-time kitchen, analytics & payments." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/325d965f-e013-4552-a5b4-a71ad13bfc48/id-preview-62815ef5--9c6ea3a4-e7bb-480c-9e80-aff68dd56731.lovable.app-1778150005939.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/325d965f-e013-4552-a5b4-a71ad13bfc48/id-preview-62815ef5--9c6ea3a4-e7bb-480c-9e80-aff68dd56731.lovable.app-1778150005939.png" },
      { name: "twitter:card", content: "summary_large_image" }
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&display=swap" }
    ]
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent
});
function RootShell({ children }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("html", { lang: "en", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("head", { children: /* @__PURE__ */ jsxRuntimeExports.jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("body", { children: [
      children,
      /* @__PURE__ */ jsxRuntimeExports.jsx(Scripts, {})
    ] })
  ] });
}
function RootComponent() {
  const { queryClient } = Route$f.useRouteContext();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(QueryClientProvider, { client: queryClient, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Outlet, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Toaster, { richColors: true, position: "top-right" })
  ] });
}
const $$splitComponentImporter$e = () => import("./voice-DIyOpsyM.mjs");
const Route$e = createFileRoute("/voice")({
  head: () => ({
    meta: [{
      title: "Voice Ordering — Tandoor.ai"
    }, {
      name: "description",
      content: "Order your meal by voice. Just speak — Tara, our AI host, takes care of the rest."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$e, "component")
});
const $$splitComponentImporter$d = () => import("./track-CF4fFQ4B.mjs");
const Route$d = createFileRoute("/track")({
  validateSearch: (s) => ({
    id: s.id ?? ""
  }),
  head: () => ({
    meta: [{
      title: "Track Order — Tandoor.ai"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$d, "component")
});
const $$splitComponentImporter$c = () => import("./menu-BA2poZxW.mjs");
const Route$c = createFileRoute("/menu")({
  head: () => ({
    meta: [{
      title: "Menu — Tandoor.ai"
    }, {
      name: "description",
      content: "Browse our full menu and order in seconds."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$c, "component")
});
const $$splitComponentImporter$b = () => import("./login-BNa_txLw.mjs");
const Route$b = createFileRoute("/login")({
  head: () => ({
    meta: [{
      title: "Staff Login — Tandoor.ai"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$b, "component")
});
const categories = ["Starters", "Mains", "Biryani", "Breads", "Desserts", "Drinks"];
const menu = [
  { id: "1", name: "Paneer Tikka", description: "Char-grilled cottage cheese, mint chutney", price: 280, category: "Starters", emoji: "🧀", popular: true, veg: true },
  { id: "2", name: "Chicken 65", description: "Crispy fried chicken, curry leaves, chillies", price: 320, category: "Starters", spicy: true, emoji: "🍗", veg: false },
  { id: "3", name: "Veg Manchurian", description: "Indo-Chinese street favourite", price: 240, category: "Starters", emoji: "🥦", veg: true },
  { id: "4", name: "Butter Chicken", description: "Slow-cooked tomato cream, fenugreek", price: 420, category: "Mains", popular: true, emoji: "🍛", veg: false },
  { id: "5", name: "Paneer Butter Masala", description: "Rich tomato gravy, kasuri methi", price: 360, category: "Mains", emoji: "🍲", veg: true },
  { id: "6", name: "Dal Makhani", description: "24-hour slow simmered black lentils", price: 280, category: "Mains", emoji: "🥣", veg: true },
  { id: "7", name: "Hyderabadi Chicken Biryani", description: "Dum-cooked basmati, saffron, raita", price: 380, category: "Biryani", popular: true, spicy: true, emoji: "🍚", veg: false },
  { id: "8", name: "Veg Dum Biryani", description: "Aromatic spices, fried onions", price: 320, category: "Biryani", emoji: "🍛", veg: true },
  { id: "9", name: "Garlic Naan", description: "Tandoor baked, butter brushed", price: 80, category: "Breads", emoji: "🫓", veg: true },
  { id: "10", name: "Butter Roti", description: "Whole wheat, tandoor", price: 40, category: "Breads", emoji: "🫓", veg: true },
  { id: "11", name: "Gulab Jamun", description: "Warm milk dumplings, rose syrup", price: 140, category: "Desserts", emoji: "🍮", veg: true },
  { id: "12", name: "Mango Lassi", description: "Alphonso mango, hung curd", price: 120, category: "Drinks", popular: true, emoji: "🥭", veg: true },
  { id: "13", name: "Masala Chai", description: "Cardamom, ginger, full cream milk", price: 60, category: "Drinks", emoji: "☕", veg: true }
];
const sampleOrders = [
  { id: "ORD-1042", customer: "Anjali (WhatsApp)", channel: "whatsapp", items: [{ name: "Butter Chicken", qty: 1, price: 420 }, { name: "Garlic Naan", qty: 2, price: 80 }], total: 580, status: "preparing", placedAt: "2 min ago" },
  { id: "ORD-1041", customer: "Voice +91••892", channel: "voice", items: [{ name: "Hyderabadi Biryani", qty: 2, price: 380 }], total: 760, status: "received", placedAt: "4 min ago" },
  { id: "ORD-1040", customer: "Rahul (Web)", channel: "web", items: [{ name: "Paneer Tikka", qty: 1, price: 280 }, { name: "Mango Lassi", qty: 2, price: 120 }], total: 520, status: "ready", placedAt: "12 min ago" },
  { id: "ORD-1039", customer: "Priya (Web)", channel: "web", items: [{ name: "Dal Makhani", qty: 1, price: 280 }, { name: "Butter Roti", qty: 4, price: 40 }], total: 440, status: "completed", placedAt: "32 min ago" }
];
const salesData = [
  { day: "Mon", revenue: 18400, orders: 64 },
  { day: "Tue", revenue: 21200, orders: 71 },
  { day: "Wed", revenue: 19800, orders: 66 },
  { day: "Thu", revenue: 24600, orders: 82 },
  { day: "Fri", revenue: 32400, orders: 108 },
  { day: "Sat", revenue: 41800, orders: 142 },
  { day: "Sun", revenue: 38200, orders: 128 }
];
const channelData = [
  { name: "Voice AI", value: 38 },
  { name: "WhatsApp", value: 42 },
  { name: "Web", value: 20 }
];
const useCart = create()(
  persist(
    (set, get) => ({
      items: [],
      add: (item) => set((s) => {
        const existing = s.items.find((i) => i.id === item.id);
        if (existing) return { items: s.items.map((i) => i.id === item.id ? { ...i, qty: i.qty + 1 } : i) };
        return { items: [...s.items, { ...item, qty: 1 }] };
      }),
      remove: (id) => set((s) => ({ items: s.items.filter((i) => i.id !== id) })),
      setQty: (id, qty) => set((s) => ({
        items: qty <= 0 ? s.items.filter((i) => i.id !== id) : s.items.map((i) => i.id === id ? { ...i, qty } : i)
      })),
      clear: () => set({ items: [] }),
      total: () => get().items.reduce((s, i) => s + i.price * i.qty, 0)
    }),
    { name: "tandoor-cart" }
  )
);
const useAuth = create()(
  persist(
    (set) => ({
      role: null,
      name: "",
      login: (role, name) => set({ role, name }),
      logout: () => set({ role: null, name: "" })
    }),
    { name: "tandoor-auth" }
  )
);
const useOrders = create()(
  persist(
    (set) => ({
      orders: sampleOrders,
      add: (o) => set((s) => ({ orders: [o, ...s.orders] })),
      updateStatus: (id, status) => set((s) => ({
        orders: s.orders.map((o) => o.id === id ? { ...o, status } : o)
      }))
    }),
    { name: "tandoor-orders" }
  )
);
const $$splitComponentImporter$a = () => import("./kitchen-CKQTkgrH.mjs");
const Route$a = createFileRoute("/kitchen")({
  head: () => ({
    meta: [{
      title: "Kitchen — Tandoor.ai"
    }]
  }),
  beforeLoad: () => {
    const role = useAuth.getState().role;
    if (!role) throw redirect({
      to: "/login"
    });
  },
  component: lazyRouteComponent($$splitComponentImporter$a, "component")
});
const $$splitComponentImporter$9 = () => import("./cart-Dbj6NDMK.mjs");
const Route$9 = createFileRoute("/cart")({
  head: () => ({
    meta: [{
      title: "Your Cart — Tandoor.ai"
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
const $$splitComponentImporter$8 = () => import("./admin-DbBeIRkX.mjs");
const Route$8 = createFileRoute("/admin")({
  head: () => ({
    meta: [{
      title: "Admin — Tandoor.ai"
    }]
  }),
  beforeLoad: () => {
    const {
      role
    } = useAuth.getState();
    if (role !== "admin") throw redirect({
      to: "/login"
    });
  },
  component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
const $$splitComponentImporter$7 = () => import("./index-BmnOmFVi.mjs");
const Route$7 = createFileRoute("/")({
  head: () => ({
    meta: [{
      title: "Tandoor.ai — AI Restaurant Ordering: Voice, WhatsApp & Web"
    }, {
      name: "description",
      content: "Let AI take orders 24/7 across phone calls, WhatsApp and your web menu. Sync with the kitchen in real time."
    }]
  }),
  component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
const $$splitComponentImporter$6 = () => import("./admin.index-VmqfNdNG.mjs");
const Route$6 = createFileRoute("/admin/")({
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
const $$splitComponentImporter$5 = () => import("./admin.whatsapp-CN-Cc0_p.mjs");
const Route$5 = createFileRoute("/admin/whatsapp")({
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./admin.voice-B3TqLibZ.mjs");
const Route$4 = createFileRoute("/admin/voice")({
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./admin.staff-BuarMKVB.mjs");
const Route$3 = createFileRoute("/admin/staff")({
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./admin.orders-DPMSBQTz.mjs");
const Route$2 = createFileRoute("/admin/orders")({
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./admin.menu-BhP-bbAa.mjs");
const Route$1 = createFileRoute("/admin/menu")({
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./admin.analytics-CQSYgCvO.mjs");
const Route = createFileRoute("/admin/analytics")({
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const VoiceRoute = Route$e.update({
  id: "/voice",
  path: "/voice",
  getParentRoute: () => Route$f
});
const TrackRoute = Route$d.update({
  id: "/track",
  path: "/track",
  getParentRoute: () => Route$f
});
const MenuRoute = Route$c.update({
  id: "/menu",
  path: "/menu",
  getParentRoute: () => Route$f
});
const LoginRoute = Route$b.update({
  id: "/login",
  path: "/login",
  getParentRoute: () => Route$f
});
const KitchenRoute = Route$a.update({
  id: "/kitchen",
  path: "/kitchen",
  getParentRoute: () => Route$f
});
const CartRoute = Route$9.update({
  id: "/cart",
  path: "/cart",
  getParentRoute: () => Route$f
});
const AdminRoute = Route$8.update({
  id: "/admin",
  path: "/admin",
  getParentRoute: () => Route$f
});
const IndexRoute = Route$7.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$f
});
const AdminIndexRoute = Route$6.update({
  id: "/",
  path: "/",
  getParentRoute: () => AdminRoute
});
const AdminWhatsappRoute = Route$5.update({
  id: "/whatsapp",
  path: "/whatsapp",
  getParentRoute: () => AdminRoute
});
const AdminVoiceRoute = Route$4.update({
  id: "/voice",
  path: "/voice",
  getParentRoute: () => AdminRoute
});
const AdminStaffRoute = Route$3.update({
  id: "/staff",
  path: "/staff",
  getParentRoute: () => AdminRoute
});
const AdminOrdersRoute = Route$2.update({
  id: "/orders",
  path: "/orders",
  getParentRoute: () => AdminRoute
});
const AdminMenuRoute = Route$1.update({
  id: "/menu",
  path: "/menu",
  getParentRoute: () => AdminRoute
});
const AdminAnalyticsRoute = Route.update({
  id: "/analytics",
  path: "/analytics",
  getParentRoute: () => AdminRoute
});
const AdminRouteChildren = {
  AdminAnalyticsRoute,
  AdminMenuRoute,
  AdminOrdersRoute,
  AdminStaffRoute,
  AdminVoiceRoute,
  AdminWhatsappRoute,
  AdminIndexRoute
};
const AdminRouteWithChildren = AdminRoute._addFileChildren(AdminRouteChildren);
const rootRouteChildren = {
  IndexRoute,
  AdminRoute: AdminRouteWithChildren,
  CartRoute,
  KitchenRoute,
  LoginRoute,
  MenuRoute,
  TrackRoute,
  VoiceRoute
};
const routeTree = Route$f._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const queryClient = new QueryClient();
  const router2 = createRouter({
    routeTree,
    context: { queryClient },
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  Route$d as R,
  channelData as a,
  useCart as b,
  categories as c,
  useOrders as d,
  menu as m,
  router as r,
  salesData as s,
  useAuth as u
};
