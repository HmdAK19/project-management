import { useCallback, useMemo, useRef, useState } from "react";
import { ColorModeContext } from "@app/providers/mui/colorModeContext";
import type { ColorMode } from "@/app/theme";

const THEME_STORAGE_KEY = "color-mode";

const getInitialMode = (): ColorMode => {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === "dark" || stored === "light") return stored;
  } catch {
    // localStorage may be unavailable
  }
  return "light";
};

export const ColorModeProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [mode, setMode] = useState<ColorMode>(getInitialMode);
  const originRef = useRef({ x: 0, y: 0 });

  const updateMode = useCallback((next: ColorMode) => {
    setMode(next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // ignore
    }
  }, []);

  const toggleColorMode = useCallback(() => {
    setMode((prev) => (prev === "light" ? "dark" : "light"));
  }, []);

  const toggleColorModeWithAnimation = useCallback(
    (x: number, y: number) => {
      originRef.current = { x, y };
      const next = mode === "light" ? "dark" : "light";

      // Use View Transitions API for circular clip-path reveal
      const transition = document.startViewTransition?.(() => {
        updateMode(next);
      });

      if (transition) {
        transition.ready.then(() => {
          const { x, y } = originRef.current;
          document.documentElement.style.setProperty("--theme-x", `${x}px`);
          document.documentElement.style.setProperty("--theme-y", `${y}px`);
          document.documentElement.classList.add("theme-transition-active");
          transition.finished.then(() => {
            document.documentElement.classList.remove(
              "theme-transition-active",
            );
          });
        });
      } else {
        // Fallback: instant change without animation
        updateMode(next);
      }
    },
    [mode, updateMode],
  );

  const value = useMemo(
    () => ({ mode, toggleColorMode, toggleColorModeWithAnimation }),
    [mode, toggleColorMode, toggleColorModeWithAnimation],
  );

  return (
    <ColorModeContext.Provider value={value}>
      {children}
    </ColorModeContext.Provider>
  );
};
