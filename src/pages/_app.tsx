import '../../faust.config';
import React from 'react';
import { useRouter } from 'next/router';
import { FaustProvider } from '@faustwp/core';
import type { AppProps } from 'next/app';
import { ThemeProvider } from 'next-themes';
import '../styles/globals.css';

export default function MyApp({ Component, pageProps }: AppProps) {
  const router = useRouter();

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <FaustProvider pageProps={pageProps}>
        <Component {...pageProps} key={router?.asPath || 'default'} />
      </FaustProvider>
    </ThemeProvider>
  );
}
