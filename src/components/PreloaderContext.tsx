"use client";

import { createContext, useContext } from "react";

export type PreloaderPhase = "loading" | "exiting" | "done";

export interface PreloaderContextValue {
  preloaderPhase: PreloaderPhase;
  preloaderFinished: boolean;
  reportHeroMediaReady: () => void;
}

export const PreloaderContext = createContext<PreloaderContextValue>({
  preloaderPhase: "done",
  preloaderFinished: true,
  reportHeroMediaReady: () => {},
});

export function usePreloader() {
  return useContext(PreloaderContext);
}
