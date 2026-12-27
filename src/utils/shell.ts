import React from 'react';
import * as bin from './bin';

export const shell = async (
  command: string,
  setHistory: (value: string, cmdOverride?: string) => void,
  clearHistory: () => void,
  setCommand: React.Dispatch<React.SetStateAction<string>>,
) => {
  const trimmed = command.trim();
  const args = trimmed ? trimmed.split(/\s+/) : [''];
  args[0] = args[0].toLowerCase();

  if (args[0] === 'clear') {
    clearHistory();
  } else if (trimmed === '') {
    setHistory('', '');
  } else if (Object.keys(bin).indexOf(args[0]) === -1) {
    setHistory(
      `shell: command not found: ${args[0]}. Try 'help' or tap a command below.`,
      trimmed,
    );
  } else {
    const output = await bin[args[0]](args.slice(1));
    setHistory(output, trimmed);
  }

  setCommand('');
};
