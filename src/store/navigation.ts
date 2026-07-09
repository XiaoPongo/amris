import { create } from "zustand";

export type ViewKey = "home" | "drupati-vasthra" | "crochet";

interface NavigationState {
  view: ViewKey;
  hasLoaded: boolean;
  setView: (view: ViewKey) => void;
  setLoaded: (loaded: boolean) => void;
  goHome: () => void;
}

export const useNavigation = create<NavigationState>((set) => ({
  view: "home",
  hasLoaded: false,
  setView: (view) => {
    set({ view });
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  },
  setLoaded: (loaded) => set({ hasLoaded: loaded }),
  goHome: () => {
    set({ view: "home" });
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  },
}));
