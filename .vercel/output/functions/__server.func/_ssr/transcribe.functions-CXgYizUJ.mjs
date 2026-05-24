import { c as createServerRpc, s as serverEnv } from "./env-DvIAKGTO.mjs";
import { a as createServerFn } from "./server-B_nBl6eh.mjs";
import "../_libs/seroval.mjs";
import "../_libs/react.mjs";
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
import "../_libs/tanstack__react-router.mjs";
import "../_libs/react-dom.mjs";
import "util";
import "crypto";
import "async_hooks";
import "stream";
import "../_libs/isbot.mjs";
async function transcribeWithElevenLabs(apiKey, blob, ext) {
  const form = new FormData();
  form.append("file", blob, `audio.${ext}`);
  form.append("model_id", "scribe_v2");
  form.append("tag_audio_events", "false");
  const res = await fetch("https://api.elevenlabs.io/v1/speech-to-text", {
    method: "POST",
    headers: {
      "xi-api-key": apiKey
    },
    body: form
  });
  if (!res.ok) {
    const t = await res.text();
    throw new Error(`ElevenLabs (${res.status}): ${t.slice(0, 200)}`);
  }
  const json = await res.json();
  return (json.text ?? "").trim();
}
async function transcribeWithDeepgram(apiKey, blob, mimeType) {
  const res = await fetch("https://api.deepgram.com/v1/listen?model=nova-2&smart_format=true&language=en-IN", {
    method: "POST",
    headers: {
      Authorization: `Token ${apiKey}`,
      "Content-Type": mimeType || "audio/webm"
    },
    body: blob
  });
  if (!res.ok) {
    const t = await res.text();
    throw new Error(`Deepgram (${res.status}): ${t.slice(0, 200)}`);
  }
  const json = await res.json();
  return (json.results?.channels?.[0]?.alternatives?.[0]?.transcript ?? "").trim();
}
const transcribeAudio_createServerFn_handler = createServerRpc({
  id: "7414201e9de641bebfd30e9a1109fd8339c882748cef319f5d843b2d1a9cea55",
  name: "transcribeAudio",
  filename: "src/utils/transcribe.functions.ts"
}, (opts) => transcribeAudio.__executeServer(opts));
const transcribeAudio = createServerFn({
  method: "POST"
}).inputValidator((input) => input).handler(transcribeAudio_createServerFn_handler, async ({
  data
}) => {
  const elevenKey = serverEnv("ELEVENLABS_API_KEY");
  const deepgramKey = serverEnv("DEEPGRAM_API_KEY", "VITE_DEEPGRAM_API_KEY");
  if (!elevenKey && !deepgramKey) {
    throw new Error("No speech-to-text API key configured (ELEVENLABS or DEEPGRAM)");
  }
  const bin = Uint8Array.from(atob(data.audioBase64), (c) => c.charCodeAt(0));
  const ext = data.mimeType.includes("mp4") ? "mp4" : data.mimeType.includes("ogg") ? "ogg" : data.mimeType.includes("wav") ? "wav" : "webm";
  const blob = new Blob([bin], {
    type: data.mimeType
  });
  const errors = [];
  const providers = [];
  if (deepgramKey) {
    providers.push(() => transcribeWithDeepgram(deepgramKey, blob, data.mimeType));
  }
  if (elevenKey) {
    providers.push(() => transcribeWithElevenLabs(elevenKey, blob, ext));
  }
  for (const transcribe of providers) {
    try {
      const text = await transcribe();
      if (text) return {
        text
      };
    } catch (e) {
      errors.push(e instanceof Error ? e.message : String(e));
    }
  }
  throw new Error(errors.length > 0 ? `Transcription failed: ${errors.join("; ")}` : "Couldn't hear you clearly.");
});
export {
  transcribeAudio_createServerFn_handler
};
