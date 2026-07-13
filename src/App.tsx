import { useCaffeineClock } from './hooks/useCaffeineClock';
import { StatusPanel } from './components/StatusPanel';
import { LogForm } from './components/LogForm';
import { DrinkLog } from './components/DrinkLog';

function App() {
  const { log, now, currentTotal, timeClear, verdict, addDrink, removeDrink } = useCaffeineClock();

  return (
    <div className="min-h-screen p-4 md:p-8 flex flex-col max-w-5xl mx-auto font-sans">
      
      {/* Header */}
      <header className="mb-8 mt-4 text-center">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-espresso-100 flex items-center justify-center gap-3">
          <svg className="w-8 h-8 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          Half-Life Clock
        </h1>
        <p className="text-espresso-400 mt-2 text-sm md:text-base max-w-md mx-auto">
          Track your caffeine levels and know exactly when you'll be clear to sleep.
        </p>
      </header>

      <main className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column (or Top on Mobile) - Status Panel is the focal point */}
        <div className="lg:col-span-7 space-y-6 lg:sticky lg:top-8">
          <StatusPanel 
            currentTotal={currentTotal} 
            timeClear={timeClear} 
            verdict={verdict} 
            now={now} 
          />
          
          <div className="hidden lg:block bg-espresso-800/50 p-4 rounded-xl border border-espresso-700/30">
            <p className="text-xs text-espresso-400 text-center">
              Assuming a standard 5-hour half-life. Metabolism varies by individual. <br/>
              Target clear threshold: <strong>20mg</strong>.
            </p>
          </div>
        </div>

        {/* Right Column (or Bottom on Mobile) */}
        <div className="lg:col-span-5 space-y-6 flex flex-col h-full">
          <LogForm onAdd={addDrink} />
          <DrinkLog log={log} onRemove={removeDrink} />
        </div>

      </main>

    </div>
  );
}

export default App;
