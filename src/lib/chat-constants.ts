export const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/mibalanza-chat";

export const OPEN_CHAT_EVENT = "mibalanza-open-chat";
export const PRESET_SELECTOR_EVENT = "mibalanza-preset-selector";

export function openMiBalanzaChat(prompt?: string): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(OPEN_CHAT_EVENT, { detail: { prompt } }));
}

export function scrollToSelector(preset?: { useCase?: string }): void {
  if (typeof window === "undefined") return;
  if (preset) {
    window.dispatchEvent(new CustomEvent(PRESET_SELECTOR_EVENT, { detail: preset }));
  }
  const el = document.getElementById("selector");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    window.location.href = "/selector/";
  }
}
