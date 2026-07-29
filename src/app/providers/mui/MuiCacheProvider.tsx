import type { ReactNode } from "react";

import { CacheProvider } from "@emotion/react";
import createCache from "@emotion/cache";
import rtlPlugin from "@mui/stylis-plugin-rtl";
import { prefixer } from "stylis";

interface Props {
  children: ReactNode;
  direction: "rtl" | "ltr";
}

const createEmotionCache = (direction: "rtl" | "ltr" = "ltr") => {
  return createCache({
    key: direction === "rtl" ? "mui-rtl" : "mui",
    stylisPlugins: direction === "rtl" ? [prefixer, rtlPlugin] : [],
  });
};

export const MuiCacheProvider = ({ children, direction }: Props) => {
  const clientSideEmotionCache = createEmotionCache(direction);

  return (
    <CacheProvider value={clientSideEmotionCache}>{children}</CacheProvider>
  );
};
