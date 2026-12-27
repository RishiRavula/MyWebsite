import React from 'react';
import '../styles/global.css';
import Head from 'next/head';

const App = ({ Component, pageProps }) => {
  const inputRef = React.useRef<HTMLInputElement>(null);

  const onClickAnywhere = (event: React.MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement | null;
    if (target && target.closest('a, button, input')) {
      return;
    }
    if (typeof window !== 'undefined' && window.getSelection()?.toString()) {
      return;
    }
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: fine)').matches
    ) {
      inputRef.current?.focus();
    }
  };

  return (
    <>
      <Head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0"
          key="viewport"
        />
      </Head>

      <div
        className="text-light-foreground dark:text-dark-foreground w-full min-w-0 h-full text-sm sm:text-base overflow-x-hidden"
        onClick={onClickAnywhere}
      >
        <main className="bg-light-background dark:bg-dark-background w-full h-full p-2 sm:p-3">
          <Component {...pageProps} inputRef={inputRef} />
        </main>
      </div>
    </>
  );
};

export default App;
