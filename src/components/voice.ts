import { useSyncExternalStore } from "react";
let session: boolean | undefined;
export function voiceEnabled() {
  if (session !== undefined) return session;
  try {
    return localStorage.getItem("tagveda-voice") !== "off";
  } catch {
    return true;
  }
}
export function rememberVoice(on: boolean) {
  session = on;
  try {
    localStorage.setItem("tagveda-voice", on ? "on" : "off");
  } catch {
    /* Private mode */
  }
  window.dispatchEvent(new Event("tagveda-voice"));
}
function subscribe(fn: () => void) {
  window.addEventListener("tagveda-voice", fn);
  return () => window.removeEventListener("tagveda-voice", fn);
}
export function useVoice() {
  return useSyncExternalStore(subscribe, voiceEnabled, () => true);
}
