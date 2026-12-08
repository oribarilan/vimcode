import type { Action, HandlerResult, KeyEvent, PromptAccess, VimState } from "./types";
import { isEscape, PASS } from "./util";

export function handleInsertKey(state: VimState, _key: string, ev: KeyEvent, prompt: PromptAccess): HandlerResult {
  if (isEscape(ev)) {
    state.mode = "normal";
    const actions: Action[] = [];
    // Vim moves cursor one left when leaving insert mode,
    // unless at position 0 or start of line.
    const offset = prompt.getCursorOffset();
    if (offset > 0 && prompt.getPlainText()[offset - 1] !== "\n") {
      actions.push({ type: "cursorTo", offset: offset - 1 });
    }
    actions.push({ type: "mode", mode: "normal" });
    return { consume: true, actions };
  }
  if (ev.name === "return" && ev.ctrl) {
    return { consume: true, actions: [{ type: "cmd", cmd: "input.submit" }] };
  }
  if (ev.name === "return") {
    // The insertEnterSubmits option makes plain Enter submit the prompt,
    // matching real vim where Enter in insert mode submits the buffer.
    if (state.insertEnterSubmits) {
      return { consume: true, actions: [{ type: "cmd", cmd: "input.submit" }] };
    }
    return { consume: true, actions: [{ type: "cmd", cmd: "input.newline" }] };
  }
  if (ev.name === "tab") {
    return { consume: true, actions: [{ type: "insertText", text: "\t" }] };
  }
  if (ev.name === "o" && ev.ctrl) {
    state.mode = "normal";
    state.oneShotNormal = true;
    return { consume: true, actions: [{ type: "mode", mode: "(insert)" }] };
  }
  return PASS;
}
