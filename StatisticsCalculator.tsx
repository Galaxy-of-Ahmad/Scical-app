import React, { useState } from 'react';
import CalculatorEngine from '@/lib/calculatorEngine';

export default function StatisticsCalculator() {
  const engine = new CalculatorEngine();

  const [inputValues, setInputValues] = useState('1, 2, 3, 4, 5');
  const [stats, setStats] = useState<{
    mean: number;
    median: number;
    mode: number[];
    stdDev: number;
    variance: number;
    count: number;
    sum: number;
    min: number;
    max: number;
  } | null>(null);

  const parseNumbers = (input: string): number[] => {
    return input
      .split(',')
      .map((s) => parseFloat(s.trim()))
      .filter((n) => !isNaN(n));
  };

  const calculate = () => {
    const numbers = parseNumbers(inputValues);
    if (numbers.length === 0) return;

    const mean = engine.mean(numbers);
    const median = engine.median(numbers);
    const mode = engine.mode(numbers);
    const stdDev = engine.standardDeviation(numbers);
    const variance = engine.variance(numbers);

    setStats({
      mean,
      median,
      mode,
      stdDev,
      variance,
      count: numbers.length,
      sum: numbers.reduce((a, b) => a + b, 0),
      min: Math.min(...numbers),
      max: Math.max(...numbers),
    });
  };

  return (
    <div className="space-y-4">
      {/* Input */}
      <div className="space-y-2">
        <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
          Data Points (comma-separated)
        </label>
        <textarea
          value={inputValues}
          onChange={(e) => setInputValues(e.target.value)}
          className="w-full bg-input border border-border rounded-md px-3 py-2 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 font-body resize-none"
          rows={4}
          placeholder="Enter numbers separated by commas"
        />
      </div>

      {/* Calculate Button */}
      <button
        onClick={calculate}
        className="w-full py-2 px-4 bg-accent hover:bg-accent/90 text-accent-foreground rounded-md font-body font-semibold transition-all border border-accent/50"
      >
        Calculate Statistics
      </button>

      {/* Results */}
      {stats && (
        <div className="space-y-3 bg-card border border-border rounded-lg p-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Count</p>
              <p className="font-display text-lg text-accent">{stats.count}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Sum</p>
              <p className="font-display text-lg text-accent">{stats.sum.toFixed(4)}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-border">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Mean</p>
              <p className="font-display text-sm text-accent">{stats.mean.toFixed(4)}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Median</p>
              <p className="font-display text-sm text-accent">{stats.median.toFixed(4)}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-border">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Min</p>
              <p className="font-display text-sm text-accent">{stats.min.toFixed(4)}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Max</p>
              <p className="font-display text-sm text-accent">{stats.max.toFixed(4)}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-border">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Std Dev</p>
              <p className="font-display text-sm text-accent">{stats.stdDev.toFixed(4)}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Variance</p>
              <p className="font-display text-sm text-accent">{stats.variance.toFixed(4)}</p>
            </div>
          </div>

          {stats.mode.length > 0 && (
            <div className="pt-3 border-t border-border">
              <p className="text-xs text-muted-foreground mb-1">Mode</p>
              <p className="font-display text-sm text-accent">
                {stats.mode.map((m) => m.toFixed(4)).join(', ')}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
