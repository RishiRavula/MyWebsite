import React from 'react';
import { History as HistoryInterface } from './interface';
import { Ps1 } from '../Ps1';

export const History: React.FC<{ history: Array<HistoryInterface> }> = ({
  history,
}) => {
  return (
    <>
      {history.map((entry: HistoryInterface, index: number) => (
        <div key={entry.command + index} className="min-w-0">
          {entry.command !== '' && (
            <div className="flex flex-row flex-wrap items-baseline gap-x-2">
              <div className="flex-shrink-0">
                <Ps1 />
              </div>

              <div className="flex-grow min-w-0 break-words">
                {entry.command}
              </div>
            </div>
          )}

          <div
            className="whitespace-pre-wrap break-words overflow-x-auto mb-3"
            style={{ lineHeight: '1.5' }}
            dangerouslySetInnerHTML={{ __html: entry.output }}
          />
        </div>
      ))}
    </>
  );
};

export default History;
