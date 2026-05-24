import { r as reactExports, j as jsxRuntimeExports } from "../_libs/react.mjs";
import { S as SiteHeader } from "./SiteHeader-Czpc3u8B.mjs";
import { a as createServerFn, T as TSS_SERVER_FUNCTION, g as getServerFnById } from "./server-B_nBl6eh.mjs";
import { b as useCart, m as menu } from "./router-CNCz6dqX.mjs";
import { L as Link } from "../_libs/tanstack__react-router.mjs";
import { t as toast } from "../_libs/sonner.mjs";
import "../_libs/seroval.mjs";
import { s as Sparkles, j as Mic, k as MicOff, h as LoaderCircle, V as Volume2, q as ShoppingBag } from "../_libs/lucide-react.mjs";
import "node:async_hooks";
import "../_libs/h3-v2.mjs";
import "../_libs/rou3.mjs";
import "../_libs/srvx.mjs";
import "node:stream";
import "../_libs/tanstack__router-core.mjs";
import "../_libs/tanstack__history.mjs";
import "../_libs/cookie-es.mjs";
import "../_libs/seroval-plugins.mjs";
import "node:stream/web";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
import "../_libs/tanstack__query-core.mjs";
import "../_libs/tanstack__react-query.mjs";
import "../_libs/zustand.mjs";
var createSsrRpc = (functionId) => {
  const url = "/_serverFn/" + functionId;
  const serverFnMeta = { id: functionId };
  const fn = async (...args) => {
    return (await getServerFnById(functionId))(...args);
  };
  return Object.assign(fn, {
    url,
    serverFnMeta,
    [TSS_SERVER_FUNCTION]: true
  });
};
const voiceOrderChat = createServerFn({
  method: "POST"
}).inputValidator((input) => input).handler(createSsrRpc("6ce698d8409a22b927642e491a4cda8bc164eaa917f8d97869ce3181650f6b34"));
const transcribeAudio = createServerFn({
  method: "POST"
}).inputValidator((input) => input).handler(createSsrRpc("7414201e9de641bebfd30e9a1109fd8339c882748cef319f5d843b2d1a9cea55"));
function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onloadend = () => {
      const s = String(r.result || "");
      resolve(s.split(",")[1] || "");
    };
    r.onerror = reject;
    r.readAsDataURL(blob);
  });
}
function VoicePage() {
  const [listening, setListening] = reactExports.useState(false);
  const [thinking, setThinking] = reactExports.useState(false);
  const [speaking, setSpeaking] = reactExports.useState(false);
  const [messages, setMessages] = reactExports.useState([{
    role: "assistant",
    content: "Hi! I'm Tara from Tandoor. What would you like to order tonight?"
  }]);
  const mediaRecorderRef = reactExports.useRef(null);
  const chunksRef = reactExports.useRef([]);
  const streamRef = reactExports.useRef(null);
  const cartAdd = useCart((s) => s.add);
  const cartRemove = useCart((s) => s.remove);
  const cartClear = useCart((s) => s.clear);
  const cartItems = useCart((s) => s.items);
  const cartCount = cartItems.reduce((n, i) => n + i.qty, 0);
  reactExports.useEffect(() => {
    speak("Hi! I'm Tara from Tandoor. What would you like to order tonight?");
    return () => {
      window.speechSynthesis?.cancel();
      streamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, []);
  function speak(text) {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-IN";
    u.rate = 1.05;
    u.onstart = () => setSpeaking(true);
    u.onend = () => setSpeaking(false);
    window.speechSynthesis.speak(u);
  }
  async function startRecording() {
    try {
      window.speechSynthesis?.cancel();
      setSpeaking(false);
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true
      });
      streamRef.current = stream;
      const mime = MediaRecorder.isTypeSupported("audio/webm;codecs=opus") ? "audio/webm;codecs=opus" : MediaRecorder.isTypeSupported("audio/webm") ? "audio/webm" : MediaRecorder.isTypeSupported("audio/mp4") ? "audio/mp4" : "";
      const mr = mime ? new MediaRecorder(stream, {
        mimeType: mime
      }) : new MediaRecorder(stream);
      chunksRef.current = [];
      mr.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };
      mr.onstop = async () => {
        const type = mr.mimeType || "audio/webm";
        const blob = new Blob(chunksRef.current, {
          type
        });
        streamRef.current?.getTracks().forEach((t) => t.stop());
        streamRef.current = null;
        if (chunksRef.current.length === 0 || blob.size < 500) {
          toast.error("Didn't catch that. Hold the mic a moment longer and try again.");
          return;
        }
        await processAudio(blob, type);
      };
      mr.start(250);
      mediaRecorderRef.current = mr;
      setListening(true);
    } catch (e) {
      toast.error(e?.message || "Microphone permission denied");
    }
  }
  function stopRecording() {
    setListening(false);
    try {
      mediaRecorderRef.current?.stop();
    } catch {
    }
  }
  async function processAudio(blob, mime) {
    setThinking(true);
    try {
      const audioBase64 = await blobToBase64(blob);
      const {
        text
      } = await transcribeAudio({
        data: {
          audioBase64,
          mimeType: mime
        }
      });
      if (!text) {
        toast.error("Couldn't hear you clearly.");
        return;
      }
      const next = [...messages, {
        role: "user",
        content: text
      }];
      setMessages(next);
      const {
        reply,
        actions
      } = await voiceOrderChat({
        data: {
          messages: next
        }
      });
      if (Array.isArray(actions)) {
        for (const a of actions) {
          if (a.type === "clear") {
            cartClear();
            continue;
          }
          if (!a.id) continue;
          const item = menu.find((m) => m.id === String(a.id));
          if (!item) continue;
          if (a.type === "add") {
            const qty = Math.max(1, Number(a.qty ?? 1));
            for (let i = 0; i < qty; i++) cartAdd(item);
            toast.success(`Added ${qty} × ${item.name}`);
          } else if (a.type === "remove") {
            cartRemove(item.id);
            toast.success(`Removed ${item.name}`);
          }
        }
      }
      setMessages((m) => [...m, {
        role: "assistant",
        content: reply
      }]);
      speak(reply);
    } catch (e) {
      toast.error(e?.message ?? "Something went wrong");
    } finally {
      setThinking(false);
    }
  }
  function toggleMic() {
    if (thinking) return;
    if (listening) stopRecording();
    else startRecording();
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(SiteHeader, {}),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-auto max-w-3xl px-4 sm:px-6 py-12", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center mb-10", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "size-3.5 text-primary" }),
          " Voice AI · powered by ElevenLabs + Gemini"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "mt-5 font-display text-4xl sm:text-5xl font-semibold", children: "Just speak your order." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "mt-3 text-muted-foreground", children: "Tap the mic, say what you want — Tara will take care of the rest." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-warm", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("button", { onClick: toggleMic, disabled: thinking, className: `relative size-32 rounded-full grid place-items-center transition-all ${listening ? "bg-primary text-primary-foreground scale-110" : "bg-secondary hover:bg-secondary/70"} disabled:opacity-50`, children: [
            listening && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute inset-0 rounded-full bg-primary/30 animate-ping" }),
            listening ? /* @__PURE__ */ jsxRuntimeExports.jsx(Mic, { className: "size-12 relative" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(MicOff, { className: "size-12 relative" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-6 text-sm text-muted-foreground", children: thinking ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "size-4 animate-spin" }),
            " Thinking…"
          ] }) : speaking ? /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Volume2, { className: "size-4" }),
            " Tara is speaking…"
          ] }) : listening ? "Recording… tap mic to send" : "Tap the mic to start" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-8 space-y-3 max-h-96 overflow-y-auto pr-1", children: messages.map((m, i) => /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `flex ${m.role === "user" ? "justify-end" : "justify-start"}`, children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: `max-w-[80%] rounded-2xl px-4 py-2.5 text-sm ${m.role === "user" ? "bg-primary text-primary-foreground" : "bg-secondary"}`, children: m.content }) }, i)) })
      ] }),
      cartItems.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mt-6 rounded-2xl border border-border bg-card p-4 flex items-center justify-between", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "size-4 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-medium", children: [
            cartCount,
            " item",
            cartCount === 1 ? "" : "s",
            " in cart"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground hidden sm:inline", children: cartItems.map((i) => `${i.qty}× ${i.name}`).join(", ") })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/cart", className: "rounded-lg bg-primary px-4 py-2 text-primary-foreground text-sm font-medium", children: "Checkout" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-center text-xs text-muted-foreground mt-6", children: "Speech is transcribed by ElevenLabs / Deepgram. Replies generated by Gemini." })
    ] })
  ] });
}
export {
  VoicePage as component
};
