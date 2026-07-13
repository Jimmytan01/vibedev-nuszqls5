import type { DrinkLogEntry } from '../types';
import { DRINKS } from '../drinkConfig';

interface DrinkLogProps {
  log: DrinkLogEntry[];
  onRemove: (id: string) => void;
}

export function DrinkLog({ log, onRemove }: DrinkLogProps) {
  if (log.length === 0) {
    return (
      <div className="bg-espresso-800 p-5 rounded-2xl border border-espresso-700/50 flex items-center justify-center h-full min-h-[12rem]">
        <p className="text-espresso-400 text-sm text-center">No drinks logged yet.<br/>Log one above to start tracking.</p>
      </div>
    );
  }

  // Sort log entries: most recent first
  const sortedLog = [...log].sort((a, b) => b.consumedAt - a.consumedAt);

  return (
    <div className="bg-espresso-800 p-5 rounded-2xl border border-espresso-700/50 max-h-[24rem] overflow-y-auto custom-scrollbar">
      <h3 className="text-lg font-semibold text-espresso-100 mb-4 sticky top-0 bg-espresso-800 pb-2">Your Log</h3>
      <div className="space-y-3">
        {sortedLog.map((entry) => {
          const config = DRINKS[entry.type];
          const totalMg = (config?.caffeineMg || 0) * entry.quantity;
          
          // Format date/time
          const date = new Date(entry.consumedAt);
          const timeString = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          const dateString = date.toLocaleDateString([], { month: 'short', day: 'numeric' });

          return (
            <div key={entry.id} className="flex items-center justify-between p-3 bg-espresso-900 rounded-xl border border-espresso-700/50 group hover:border-espresso-700 transition-colors">
              <div className="flex flex-col">
                <span className="text-sm font-medium text-espresso-100">
                  {entry.quantity}x {config?.name || 'Unknown Drink'}
                </span>
                <span className="text-xs text-espresso-400">
                  {dateString} at {timeString} • <span className="text-amber-500/80 font-medium">{totalMg}mg total</span>
                </span>
              </div>
              <button 
                onClick={() => onRemove(entry.id)}
                className="text-espresso-400 hover:text-rust-500 p-2 -mr-2 transition-colors focus:outline-none"
                aria-label="Delete drink"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
