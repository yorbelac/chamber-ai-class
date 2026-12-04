"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Os = "mac" | "windows";
/** Which coding assistant the student uses: Claude Code (default) or OpenAI's Codex. */
export type Ai = "claude" | "codex";

export const AI_NAME: Record<Ai, string> = { claude: "Claude", codex: "Codex" };

const OsContext = createContext<{ os: Os; setOs: (o: Os) => void; ai: Ai; setAi: (a: Ai) => void }>({
  os: "mac",
  setOs: () => {},
  ai: "claude",
  setAi: () => {},
});

export function OsProvider({ children }: { children: ReactNode }) {
  const [os, setOsState] = useState<Os>("mac");
  const [ai, setAiState] = useState<Ai>("claude");

  useEffect(() => {
    const saved = localStorage.getItem("launchpad-os") as Os | null;
    const detected: Os = /Win/i.test(navigator.userAgent) ? "windows" : "mac";
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate from the browser once
    setOsState(saved ?? detected);
    if (localStorage.getItem("launchpad-ai") === "codex") setAiState("codex");
  }, []);

  const setOs = (o: Os) => {
    localStorage.setItem("launchpad-os", o);
    setOsState(o);
  };

  const setAi = (a: Ai) => {
    localStorage.setItem("launchpad-ai", a);
    setAiState(a);
  };

  return <OsContext.Provider value={{ os, setOs, ai, setAi }}>{children}</OsContext.Provider>;
}

export function useOs() {
  return useContext(OsContext);
}
