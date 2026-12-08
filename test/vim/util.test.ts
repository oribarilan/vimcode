import { describe, expect, it } from "bun:test";
import { isEscape, translateKey } from "../../src/vim";
import { ev } from "../support";

// ── isEscape ───────────────────────────────────────────────

describe("isEscape", () => {
  it("matches the Escape key", () => {
    expect(isEscape(ev("escape"))).toBe(true);
  });

  it("matches Ctrl+[ (kitty keyboard protocol escape chord)", () => {
    expect(isEscape(ev("[", { ctrl: true }))).toBe(true);
  });

  it("does not match plain [", () => {
    expect(isEscape(ev("["))).toBe(false);
  });

  it("does not match other ctrl chords", () => {
    expect(isEscape(ev("x", { ctrl: true }))).toBe(false);
  });
});

// ── translateKey ────────────────────────────────────────────

describe("translateKey", () => {
  it("lowercase passes through", () => {
    expect(translateKey(ev("h"))).toBe("h");
  });

  it("shift+letter uppercases", () => {
    expect(translateKey(ev("g", { shift: true }))).toBe("G");
  });

  it("shift+4 → $", () => {
    expect(translateKey(ev("4", { shift: true }))).toBe("$");
  });

  it("shift+6 → ^", () => {
    expect(translateKey(ev("6", { shift: true }))).toBe("^");
  });

  it("shift+[ → {", () => {
    expect(translateKey(ev("[", { shift: true }))).toBe("{");
  });

  it("shift+] → }", () => {
    expect(translateKey(ev("]", { shift: true }))).toBe("}");
  });
});
