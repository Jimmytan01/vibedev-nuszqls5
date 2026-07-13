import { useState, useEffect, useMemo } from 'react';
import type { DrinkLogEntry } from '../types';
import { calculateTotalAtTime, findTimeThresholdCrossed } from '../caffeineMath';

const THRESHOLD_MG = 20;

export function useCaffeineClock() {
  const [log, setLog] = useState<DrinkLogEntry[]>([]);
  // Use Date.now() on every tick to be drift-safe when tab is backgrounded
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(Date.now());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Compute derived state using useMemo so it only recalculates when log or time changes
  const { currentTotal, timeClear, verdict } = useMemo(() => {
    const current = calculateTotalAtTime(log, now);
    const clear = findTimeThresholdCrossed(log, THRESHOLD_MG, now);

    let currentVerdict = '';
    if (log.length === 0) {
      currentVerdict = "Your system is clear. Ready for a boost?";
    } else if (clear === null) {
      if (current <= THRESHOLD_MG) {
        currentVerdict = "You're below the 20mg threshold. Safe to sleep!";
      } else {
        // This case shouldn't realistically happen with current logic, but just in case
        currentVerdict = "You're clear!";
      }
    } else {
      const msUntilClear = clear - now;
      const hoursUntilClear = msUntilClear / (1000 * 60 * 60);

      if (current <= THRESHOLD_MG) {
         currentVerdict = "Currently clear, but a future drink is logged.";
      } else if (hoursUntilClear > 10) {
         currentVerdict = "You're wired! It's going to be a long wait.";
      } else if (hoursUntilClear > 4) {
         currentVerdict = "Still buzzing. Might want to hold off on more.";
      } else {
         currentVerdict = "Levels are dropping. Almost there.";
      }
    }

    return {
      currentTotal: current,
      timeClear: clear,
      verdict: currentVerdict
    };
  }, [log, now]);

  const addDrink = (entry: DrinkLogEntry) => {
    setLog(prev => [...prev, entry]);
  };

  const removeDrink = (id: string) => {
    setLog(prev => prev.filter(entry => entry.id !== id));
  };

  return {
    log,
    now,
    currentTotal,
    timeClear,
    verdict,
    addDrink,
    removeDrink
  };
}
