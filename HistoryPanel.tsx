import React from 'react';
import { Trash2 } from 'lucide-react';

interface HistoryEntry {
  expression: string;
  result: string;
  timestamp: number;
}

interface HistoryPanelProps {
  history: HistoryEntry[];
  onClearHistory: () => void;
  onSelectResult: (value: string) => void;
}

export default function HistoryPanel({
  history,
  onClearHistory,
  onSelectResult,
}: HistoryPanelProps) {
  const formatTime = (timestamp: number): string => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - timestamp;

    if (diff < 60000) return 'Just now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;

    return date.toLocaleDateString();
  };

  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <h3 className="text-sm font-display text-foreground">Calculation History</h3>
        {history.length > 0 && (
          <button
            onClick={onClearHistory}
            className="p-1.5 hover:bg-destructive/10 rounded-md transition-all text-destructive"
            title="Clear history"
          >
            <Trash2 size={16} />
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground text-sm">
          No calculations yet
        </div>
      ) : (
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {history.map((entry, index) => (
            <button
              key={index}
              onClick={() => onSelectResult(entry.result)}
              className="w-full text-left px-3 py-2 rounded-md bg-card border border-border hover:bg-secondary hover:border-accent/50 transition-all group"
            >
              <div className="flex justify-between items-start gap-2">
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-muted-foreground truncate font-body">
                    {entry.expression}
                  </p>
                  <p className="text-sm font-display text-accent font-semibold">
                    {entry.result}
                  </p>
                </div>
                <span className="text-xs text-muted-foreground whitespace-nowrap ml-2">
                  {formatTime(entry.timestamp)}
                </span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
