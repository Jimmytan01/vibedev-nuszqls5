
interface StatusPanelProps {
  currentTotal: number;
  timeClear: number | null;
  verdict: string;
  now: number;
}

const MAX_GAUGE_MG = 200; // Value for full gauge

export function StatusPanel({ currentTotal, timeClear, verdict, now }: StatusPanelProps) {
  // Format countdown
  let countdownText = '--:--:--';
  if (timeClear && timeClear > now) {
    const diff = timeClear - now;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    countdownText = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  } else if (timeClear && timeClear <= now) {
    countdownText = '00:00:00';
  }

  // Gauge calculation
  const gaugePercentage = Math.min(100, Math.max(0, (currentTotal / MAX_GAUGE_MG) * 100));
  
  // Decide gauge color based on level
  let gaugeColor = 'bg-amber-400';
  if (currentTotal > 150) {
    gaugeColor = 'bg-rust-500';
  } else if (currentTotal < 20) {
    gaugeColor = 'bg-espresso-400';
  }

  return (
    <div className="bg-espresso-800 rounded-2xl p-6 shadow-xl border border-espresso-700/50 flex flex-col items-center justify-center text-center space-y-6">
      
      {/* Current Total */}
      <div className="space-y-1">
        <h2 className="text-espresso-400 text-sm font-medium uppercase tracking-wider">Current Caffeine Level</h2>
        <div className="flex items-baseline justify-center space-x-2">
          <span className="text-5xl font-bold tracking-tight">{currentTotal.toFixed(1)}</span>
          <span className="text-xl text-espresso-400 font-medium">mg</span>
        </div>
      </div>

      {/* Visual Gauge */}
      <div className="w-full max-w-sm space-y-2">
        <div className="h-4 w-full bg-espresso-900 rounded-full overflow-hidden border border-espresso-700 shadow-inner">
          <div 
            className={`h-full ${gaugeColor} transition-all duration-1000 ease-out shadow-[0_0_10px_rgba(251,191,36,0.3)]`}
            style={{ width: `${gaugePercentage}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-espresso-400 font-medium px-1">
          <span>0mg</span>
          <span>{MAX_GAUGE_MG}mg+</span>
        </div>
      </div>

      {/* Countdown & Verdict */}
      <div className="space-y-2">
        <div className="text-3xl font-mono tracking-widest text-espresso-100 drop-shadow-sm">
          {countdownText}
        </div>
        <p className="text-espresso-400 text-sm max-w-xs mx-auto min-h-[2.5rem]">
          {verdict}
        </p>
      </div>

    </div>
  );
}
