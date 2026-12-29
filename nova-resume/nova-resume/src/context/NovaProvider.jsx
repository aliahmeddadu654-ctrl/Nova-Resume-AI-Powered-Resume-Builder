import React, { createContext, useMemo, useState } from "react";
import { createEngine } from "nova-core";

export const NovaContext = createContext(null);

export function NovaProvider({ children }) {
  const [resume, setResume] = useState({});
  const engine = useMemo(() => createEngine({ locale: "en-IN" }), []);
  const update = (key, value) => setResume((r) => ({ ...r, [key]: value }));
  return (
    <NovaContext.Provider value={{ resume, update, engine }}>
      {children}
    </NovaContext.Provider>
  );
}
