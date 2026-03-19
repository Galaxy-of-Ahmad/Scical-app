import React, { useState, useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

type FunctionType = 'sin' | 'cos' | 'tan' | 'sqrt' | 'log' | 'exp' | 'x2' | 'x3' | 'abs';

interface GraphingCalculatorProps {
  angleMode: 'deg' | 'rad';
}

export default function GraphingCalculator({ angleMode }: GraphingCalculatorProps) {
  const [functionType, setFunctionType] = useState<FunctionType>('sin');
  const [xMin, setXMin] = useState('-10');
  const [xMax, setXMax] = useState('10');
  const [scale, setScale] = useState('1');

  const functions = {
    sin: (x: number) => Math.sin(angleMode === 'deg' ? (x * Math.PI) / 180 : x),
    cos: (x: number) => Math.cos(angleMode === 'deg' ? (x * Math.PI) / 180 : x),
    tan: (x: number) => Math.tan(angleMode === 'deg' ? (x * Math.PI) / 180 : x),
    sqrt: (x: number) => (x >= 0 ? Math.sqrt(x) : NaN),
    log: (x: number) => (x > 0 ? Math.log10(x) : NaN),
    exp: (x: number) => Math.exp(x),
    x2: (x: number) => x * x,
    x3: (x: number) => x * x * x,
    abs: (x: number) => Math.abs(x),
  };

  const data = useMemo(() => {
    const min = parseFloat(xMin) || -10;
    const max = parseFloat(xMax) || 10;
    const s = parseFloat(scale) || 1;
    const step = (max - min) / 100;
    const func = functions[functionType];

    const points = [];
    for (let x = min; x <= max; x += step) {
      const y = func(x);
      if (isFinite(y)) {
        points.push({
          x: parseFloat(x.toFixed(2)),
          y: parseFloat((y * s).toFixed(4)),
        });
      }
    }
    return points;
  }, [functionType, xMin, xMax, scale]);

  const functionLabels = {
    sin: 'sin(x)',
    cos: 'cos(x)',
    tan: 'tan(x)',
    sqrt: '√x',
    log: 'log₁₀(x)',
    exp: 'eˣ',
    x2: 'x²',
    x3: 'x³',
    abs: '|x|',
  };

  return (
    <div className="space-y-4">
      {/* Function Selection */}
      <div className="grid grid-cols-3 gap-2">
        {(Object.keys(functions) as FunctionType[]).map((func) => (
          <button
            key={func}
            onClick={() => setFunctionType(func)}
            className={`py-2 px-3 rounded-md text-sm font-body font-semibold transition-all ${
              functionType === func
                ? 'bg-accent text-accent-foreground border border-accent'
                : 'bg-secondary text-foreground border border-border hover:bg-secondary/80'
            }`}
          >
            {functionLabels[func]}
          </button>
        ))}
      </div>

      {/* Graph */}
      <div className="bg-card border border-border rounded-lg p-4">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.25 0.02 0)" />
            <XAxis
              dataKey="x"
              stroke="oklch(0.65 0.01 0)"
              style={{ fontSize: '12px' }}
            />
            <YAxis
              stroke="oklch(0.65 0.01 0)"
              style={{ fontSize: '12px' }}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: 'oklch(0.18 0.01 0)',
                border: '1px solid oklch(0.25 0.02 0)',
                borderRadius: '0.5rem',
                color: 'oklch(0.92 0.01 0)',
              }}
              formatter={(value) => {
                if (typeof value === 'number') return value.toFixed(4);
                return value;
              }}
            />
            <Legend wrapperStyle={{ color: 'oklch(0.92 0.01 0)' }} />
            <Line
              type="monotone"
              dataKey="y"
              stroke="oklch(0.65 0.25 200)"
              dot={false}
              isAnimationActive={false}
              name={functionLabels[functionType]}
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Graph Controls */}
      <div className="grid grid-cols-3 gap-3">
        <div className="space-y-1">
          <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
            X Min
          </label>
          <input
            type="number"
            value={xMin}
            onChange={(e) => setXMin(e.target.value)}
            className="w-full bg-input border border-border rounded-md px-3 py-2 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
            X Max
          </label>
          <input
            type="number"
            value={xMax}
            onChange={(e) => setXMax(e.target.value)}
            className="w-full bg-input border border-border rounded-md px-3 py-2 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
            Scale
          </label>
          <input
            type="number"
            value={scale}
            onChange={(e) => setScale(e.target.value)}
            className="w-full bg-input border border-border rounded-md px-3 py-2 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
            step="0.1"
          />
        </div>
      </div>
    </div>
  );
}
