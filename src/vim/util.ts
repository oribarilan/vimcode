import type { Action, HandlerResult, KeyEvent } from "./types";

export const PASS: HandlerResult = { consume: false, actions: [] };

// The Escape key and Ctrl+[ are equivalent in vim. Terminals using the kitty
// keyboard protocol (enabled by OpenCode) deliver Ctrl+[ as a distinct chord
// instead of the raw ESC byte, so handlers must match it explicitly.
export function isEscape(ev: KeyEvent): boolean {
  return ev.name === "escape" || (ev.name === "[" && ev.ctrl === true);
}

export function translateKey(ev: KeyEvent): string {
  let key = ev.name;
  if (ev.shift && ev.name.length === 1) {
    if (/[a-z]/.test(ev.name)) key = ev.name.toUpperCase();
    else if (ev.name === "4") key = "$";
    else if (ev.name === "6") key = "^";
    else if (ev.name === "[") key = "{";
    else if (ev.name === "]") key = "}";
  }
  return key;
}

export function pushN(actions: Action[], cmd: string, n: number) {
  for (let i = 0; i < n; i++) actions.push({ type: "cmd", cmd });
}
