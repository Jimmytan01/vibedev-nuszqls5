import type { DrinkLogEntry } from './types';
import { DRINKS } from './drinkConfig';

const HALF_LIFE_HOURS = 5;

/**
 * Calculates remaining caffeine for a single drink dose after a given time.
 * @param doseMg Initial caffeine amount in mg
 * @param timeElapsedMs Time elapsed since consumption in milliseconds
 * @returns Remaining caffeine in mg
 */
export function calculateRemaining(doseMg: number, timeElapsedMs: number): number {
  if (timeElapsedMs < 0 || doseMg <= 0 || isNaN(timeElapsedMs) || isNaN(doseMg)) {
    return 0; // Future drinks haven't been consumed yet, or invalid input
  }
  const hoursElapsed = timeElapsedMs / (1000 * 60 * 60);
  return doseMg * Math.pow(0.5, hoursElapsed / HALF_LIFE_HOURS);
}

/**
 * Calculates total remaining caffeine from all logged drinks at a specific timestamp.
 * @param log Array of logged drinks
 * @param targetTimeMs The timestamp to calculate the total for
 * @returns Total remaining caffeine in mg
 */
export function calculateTotalAtTime(log: DrinkLogEntry[], targetTimeMs: number): number {
  if (!log || log.length === 0) return 0;

  return log.reduce((total, entry) => {
    const config = DRINKS[entry.type];
    const doseMg = (config ? config.caffeineMg : 0) * entry.quantity;
    const timeElapsedMs = targetTimeMs - entry.consumedAt;
    
    // Only count drinks that have been consumed by the target time
    if (timeElapsedMs >= 0) {
      total += calculateRemaining(doseMg, timeElapsedMs);
    }
    return total;
  }, 0);
}

/**
 * Finds the timestamp when total caffeine drops below the threshold.
 * Uses binary search because the sum of exponentials has no simple closed-form inverse.
 * @param log Array of logged drinks
 * @param thresholdMg The target threshold (e.g., 20mg)
 * @param currentTimeMs Current timestamp
 * @returns Timestamp when caffeine drops below threshold, or null if already below.
 */
export function findTimeThresholdCrossed(
  log: DrinkLogEntry[],
  thresholdMg: number,
  currentTimeMs: number
): number | null {
  if (log.length === 0) return null;

  // The function is only guaranteed to be strictly decreasing after the LAST drink is consumed.
  // So we start our search from the later of (now, time of last future drink).
  const lastDrinkTime = Math.max(...log.map(entry => entry.consumedAt));
  const finalPeakTime = Math.max(currentTimeMs, lastDrinkTime);

  const peakCaffeine = calculateTotalAtTime(log, finalPeakTime);
  
  // If even at the latest peak we're below threshold, we're already clear.
  if (peakCaffeine <= thresholdMg) {
    return null; 
  }

  // Binary search bounds
  let low = finalPeakTime;
  // 72 hours should be enough for any survivable amount of caffeine to drop below 20mg.
  // 10,000mg * 0.5^(72/5) = 10,000 * 0.5^14.4 = 0.46mg.
  let high = finalPeakTime + 72 * 60 * 60 * 1000; 

  // Search for the time with 1-second precision
  while (high - low > 1000) {
    const mid = Math.floor((low + high) / 2);
    const midCaffeine = calculateTotalAtTime(log, mid);

    if (midCaffeine > thresholdMg) {
      low = mid; // Still above threshold, search later
    } else {
      high = mid; // Below threshold, search earlier
    }
  }

  return high;
}
