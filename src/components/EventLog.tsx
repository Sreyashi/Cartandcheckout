import { useEffect, useState } from 'react';
import { onTrackEvent } from '../analytics';

interface LogEntry {
  id: number;
  name: string;
  data: Record<string, unknown>;
  ts: number;
}

let seq = 0;

export default function EventLog() {
  const [entries, setEntries] = useState<LogEntry[]>([]);

  useEffect(() => {
    return onTrackEvent((name, data) => {
      const entry: LogEntry = { id: ++seq, name, data, ts: Date.now() };
      setEntries((prev) => [entry, ...prev].slice(0, 8));
    });
  }, []);

  if (entries.length === 0) return null;

  return (
    <div className="fixed bottom-4 left-4 z-[9999] w-80 space-y-2 pointer-events-none">
      {entries.map((e, i) => (
        <div
          key={e.id}
          className="bg-gray-900 text-white rounded-xl px-4 py-3 shadow-xl transition-opacity duration-500"
          style={{ opacity: Math.max(0.35, 1 - i * 0.18) }}
        >
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
            <span className="text-xs font-mono font-semibold text-emerald-300">{e.name}</span>
          </div>
          <pre className="text-[10px] text-gray-300 leading-relaxed whitespace-pre-wrap break-all">
            {JSON.stringify(e.data, null, 2)}
          </pre>
        </div>
      ))}
    </div>
  );
}
