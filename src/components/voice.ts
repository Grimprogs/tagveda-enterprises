export function voiceEnabled() {
  try {
    return localStorage.getItem("tagveda-voice") !== "off";
  } catch {
    return true;
  }
}
export function rememberVoice(on: boolean) {
  try {
    localStorage.setItem("tagveda-voice", on ? "on" : "off");
  } catch {
    /* Storage may be disabled. */
  }
}
