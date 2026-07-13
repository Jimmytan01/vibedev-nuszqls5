import React, { useState, useEffect } from 'react';
import { DRINK_LIST } from '../drinkConfig';
import type { DrinkType, DrinkLogEntry } from '../types';

interface LogFormProps {
  onAdd: (entry: DrinkLogEntry) => void;
}

export function LogForm({ onAdd }: LogFormProps) {
  const [type, setType] = useState<DrinkType>('drip');
  const [quantity, setQuantity] = useState<string>('1');
  const [time, setTime] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  // Initialize time to current local time on mount
  useEffect(() => {
    const now = new Date();
    // Format for datetime-local: YYYY-MM-DDThh:mm
    const tzOffset = now.getTimezoneOffset() * 60000; // offset in milliseconds
    const localISOTime = (new Date(Date.now() - tzOffset)).toISOString().slice(0, 16);
    setTime(localISOTime);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const parsedQty = parseInt(quantity, 10);
    if (isNaN(parsedQty) || parsedQty < 1) {
      setError('Quantity must be a valid number ≥ 1.');
      return;
    }

    if (!time) {
      setError('Please provide a valid consumption time.');
      return;
    }

    const parsedTime = new Date(time).getTime();
    if (isNaN(parsedTime)) {
      setError('The provided time is malformed.');
      return;
    }

    const newEntry: DrinkLogEntry = {
      id: crypto.randomUUID(),
      type,
      quantity: parsedQty,
      consumedAt: parsedTime
    };

    onAdd(newEntry);
    
    // Reset quantity to 1 for convenience, keep time near what it was
    setQuantity('1');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-espresso-800 p-5 rounded-2xl border border-espresso-700/50 space-y-4">
      <div>
        <h3 className="text-lg font-semibold text-espresso-100 mb-4">Log a Drink</h3>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-xs font-medium text-espresso-400 uppercase tracking-wider block">Drink Type</label>
          <select 
            value={type}
            onChange={(e) => setType(e.target.value as DrinkType)}
            className="w-full bg-espresso-900 border border-espresso-700 rounded-lg px-3 py-2.5 text-sm text-espresso-100 focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 outline-none transition-colors appearance-none"
          >
            {DRINK_LIST.map(drink => (
              <option key={drink.id} value={drink.id}>
                {drink.name} ({drink.caffeineMg}mg)
              </option>
            ))}
          </select>
        </div>
        
        <div className="space-y-1">
          <label className="text-xs font-medium text-espresso-400 uppercase tracking-wider block">Quantity</label>
          <input 
            type="number" 
            min="1"
            step="1"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="w-full bg-espresso-900 border border-espresso-700 rounded-lg px-3 py-2 text-sm text-espresso-100 focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 outline-none transition-colors"
          />
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-xs font-medium text-espresso-400 uppercase tracking-wider block">Time Consumed</label>
        <input 
          type="datetime-local" 
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="w-full bg-espresso-900 border border-espresso-700 rounded-lg px-3 py-2 text-sm text-espresso-100 focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 outline-none transition-colors [color-scheme:dark]"
        />
      </div>

      {error && (
        <div className="text-rust-500 text-sm font-medium">
          {error}
        </div>
      )}

      <button 
        type="submit"
        className="w-full bg-amber-500 hover:bg-amber-400 text-espresso-900 font-bold rounded-lg px-4 py-3 transition-colors shadow-lg shadow-amber-500/20"
      >
        Add Drink
      </button>
    </form>
  );
}
