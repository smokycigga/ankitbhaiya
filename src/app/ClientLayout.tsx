"use client";

import { ThemeProvider } from '@mui/material/styles';
import { CacheProvider } from "@emotion/react";
import createCache from "@emotion/cache";
import theme from "../theme/theme";
import ToasterProvider from "./providers/ToasterProvider";

const createEmotionCache = () => {
  return createCache({
    key: "mui",
    prepend: true,
  });
};

const emotionCache = createEmotionCache();

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <CacheProvider value={emotionCache}>
      <ThemeProvider theme={theme}>
        {children}
        <ToasterProvider />
      </ThemeProvider>
    </CacheProvider>
  );
}