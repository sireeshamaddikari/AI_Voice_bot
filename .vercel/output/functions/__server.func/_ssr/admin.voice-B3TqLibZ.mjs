import { j as jsxRuntimeExports } from "../_libs/react.mjs";
import { j as Mic, L as Languages, n as PhoneForwarded, s as Sparkles } from "../_libs/lucide-react.mjs";
function VoiceAI() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-4xl", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl font-semibold", children: "Voice AI" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mt-2", children: "Configure how AI answers your restaurant phone." }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 grid sm:grid-cols-2 gap-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { icon: Mic, title: "Voice persona", desc: "Warm, female, Indian English" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { icon: Languages, title: "Languages", desc: "English · हिंदी · తెలుగు" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { icon: PhoneForwarded, title: "Fallback to human", desc: "Transfer after 2 unclear attempts" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Card, { icon: Sparkles, title: "Upselling", desc: "Suggest dessert + drinks" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-8 bg-card border border-border rounded-2xl p-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold mb-4", children: "Live transcript" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 text-sm font-mono", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Bubble, { who: "ai", children: "Namaste! Welcome to Tandoor. Aap kya order karna chahenge?" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Bubble, { who: "caller", children: "Mujhe do butter chicken aur teen garlic naan chahiye." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Bubble, { who: "ai", children: "Ji bilkul. Kya aap ke saath koi dessert? Aaj gulab jamun special hai." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Bubble, { who: "caller", children: "Haan, ek plate gulab jamun bhi." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Bubble, { who: "ai", children: "Total ₹1,180. UPI link bhej diya hai. Dhanyavaad!" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 p-4 rounded-xl bg-primary/5 border border-primary/20 text-sm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { className: "text-primary", children: "Setup needed:" }),
        " connect Twilio + ElevenLabs to take real calls. Ask in chat to wire it up."
      ] })
    ] })
  ] });
}
function Card({
  icon: Icon,
  title,
  desc
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl p-5 flex items-start gap-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "size-10 rounded-xl bg-primary/10 text-primary grid place-items-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "size-5" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "font-medium", children: title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-sm text-muted-foreground", children: desc })
    ] })
  ] });
}
function Bubble({
  who,
  children
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `flex ${who === "ai" ? "justify-start" : "justify-end"}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `max-w-md px-4 py-2.5 rounded-2xl ${who === "ai" ? "bg-secondary" : "bg-primary text-primary-foreground"}`, children }) });
}
export {
  VoiceAI as component
};
