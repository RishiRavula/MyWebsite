import React from 'react';
import { History } from './interface';

export const useHistory = (defaultValue: Array<History>) => {
  const [history, setHistoryState] =
    React.useState<Array<History>>(defaultValue);
  const [command, setCommand] = React.useState<string>('');
  const [lastCommandIndex, setLastCommandIndex] = React.useState<number>(0);

  const setHistory = React.useCallback(
    (value: string, cmdOverride?: string) => {
      setHistoryState((prev) => [
        ...prev,
        {
          id: prev.length,
          date: new Date(),
          command: cmdOverride !== undefined ? cmdOverride : command,
          output: value,
        },
      ]);
    },
    [command],
  );

  const clearHistory = React.useCallback(() => setHistoryState([]), []);

  return {
    history,
    command,
    lastCommandIndex,
    setHistory,
    setCommand,
    setLastCommandIndex,
    clearHistory,
  };
};
