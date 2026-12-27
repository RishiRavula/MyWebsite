import Head from 'next/head';
import React from 'react';
import { Input } from '../components/input';
import { useHistory } from '../components/history/hook';
import { History } from '../components/history/History';
import { banner } from '../utils/bin';
import { shell } from '../utils/shell';

interface IndexPageProps {
  inputRef: React.MutableRefObject<HTMLInputElement>;
}

const QUICK_COMMANDS = [
  'sumfetch',
  'research',
  'experience',
  'projects',
  'resume',
  'github',
  'linkedin',
  'clear',
];

const IndexPage: React.FC<IndexPageProps> = ({ inputRef }) => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const {
    history,
    command,
    lastCommandIndex,
    setCommand,
    setHistory,
    clearHistory,
    setLastCommandIndex,
  } = useHistory([]);

  const runQuickCommand = React.useCallback(
    async (cmd: string) => {
      setLastCommandIndex(0);
      await shell(cmd, setHistory, clearHistory, setCommand);
      if (containerRef.current) {
        containerRef.current.scrollTo(0, containerRef.current.scrollHeight);
      }
    },
    [clearHistory, setCommand, setHistory, setLastCommandIndex],
  );

  React.useEffect(() => {
    setHistory(banner(), '');

    const params = new URLSearchParams(window.location.search);
    const initialCmd = params.get('cmd');
    if (initialCmd) {
      shell(initialCmd, setHistory, clearHistory, setCommand);
    }
  }, []);

  React.useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
    if (
      inputRef.current &&
      typeof window !== 'undefined' &&
      window.matchMedia('(pointer: fine)').matches
    ) {
      inputRef.current.focus({ preventScroll: true });
    }
  }, [history, inputRef]);

  return (
    <>
      <Head>
        <title>Rishi Ravula — AI Research Software Engineer</title>
        <meta
          name="description"
          content="Rishi Ravula — AI Research Software Engineer at Google Cloud Security (prev. Coinbase, Capital One). Applied AI research, security fine-tuning, evals, token efficiency, and production agentic systems."
        />
        <link rel="canonical" href="https://www.rishiravula.fyi/" />
        <meta
          property="og:title"
          content="Rishi Ravula — AI Research Software Engineer"
        />
        <meta
          property="og:description"
          content="Applied AI research, security fine-tuning, token-efficient inputs, evals & benchmarks, and production agentic systems."
        />
        <meta property="og:url" content="https://www.rishiravula.fyi/" />
        <meta property="og:type" content="website" />
      </Head>

      <div className="flex flex-col p-3 sm:p-6 md:p-8 overflow-hidden h-full border-2 rounded border-light-yellow dark:border-dark-yellow">
        <div
          ref={containerRef}
          className="flex-1 overflow-y-auto overflow-x-hidden min-h-0 pr-1"
        >
          <History history={history} />

          <Input
            inputRef={inputRef}
            containerRef={containerRef}
            command={command}
            history={history}
            lastCommandIndex={lastCommandIndex}
            setCommand={setCommand}
            setHistory={setHistory}
            setLastCommandIndex={setLastCommandIndex}
            clearHistory={clearHistory}
          />
        </div>

        <nav
          aria-label="Quick commands"
          className="mt-3 pt-2.5 border-t border-light-gray/30 dark:border-dark-gray/40 flex flex-wrap items-center gap-1.5 sm:gap-2 flex-shrink-0"
        >
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => runQuickCommand(cmd)}
              className="px-2.5 py-1 text-xs sm:text-sm rounded border border-light-gray/40 dark:border-dark-gray/60 text-light-yellow dark:text-dark-yellow hover:border-light-green dark:hover:border-dark-green hover:text-light-green dark:hover:text-dark-green whitespace-nowrap flex-shrink-0 transition-colors"
            >
              {cmd}
            </button>
          ))}
        </nav>
      </div>
    </>
  );
};

export default IndexPage;
