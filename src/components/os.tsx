"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Os = "mac" | "windows";
const OsContext = createContext<{ os: Os; setOs: (o: Os) => void }>({
  os: "mac",
  setOs: () => {},
});

export function OsProvider({ children }: { children: ReactNode }) {
  const [os, setOsState] = useState<Os>("mac");

  useEffect(() => {
    const saved = localStorage.getItem("launchpad-os") as Os | null;
    const detected: Os = /Win/i.test(navigator.userAgent) ? "windows" : "mac";
    // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate from the browser once
    setOsState(saved ?? detected);
  }, []);

  const setOs = (o: Os) => {
    localStorage.setItem("launchpad-os", o);
    setOsState(o);
  };

  return <OsContext.Provider value={{ os, setOs }}>{children}</OsContext.Provider>;
}

export function useOs() {
  return useContext(OsContext);
}
