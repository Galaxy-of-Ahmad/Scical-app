import React, { useState } from 'react';
import CalculatorEngine, { ComplexNumber } from '@/lib/calculatorEngine';

export default function ComplexCalculator() {
  const engine = new CalculatorEngine();

  const [num1, setNum1] = useState({ real: '1', imag: '0' });
  const [num2, setNum2] = useState({ real: '2', imag: '0' });
  const [operation, setOperation] = useState<'add' | 'subtract' | 'multiply' | 'divide'>('add');
  const [result, setResult] = useState<ComplexNumber | null>(null);

  const parseComplex = (real: string, imag: string): ComplexNumber => ({
    real: parseFloat(real) || 0,
    imag: parseFloat(imag) || 0,
  });

  const calculate = () => {
    const c1 = parseComplex(num1.real, num1.imag);
    const c2 = parseComplex(num2.real, num2.imag);

    let res: ComplexNumber | null = null;
    switch (operation) {
      case 'add':
        res = engine.addComplex(c1, c2);
        break;
      case 'subtract':
        res = engine.subtractComplex(c1, c2);
        break;
      case 'multiply':
        res = engine.multiplyComplex(c1, c2);
        break;
      case 'divide':
        res = engine.divideComplex(c1, c2);
        break;
    }
    setResult(res);
  };

  const getMagnitude = (c: ComplexNumber): number => engine.complexMagnitude(c);
  const getPhase = (c: ComplexNumber): number => engine.complexPhase(c);

  const formatComplex = (c: ComplexNumber | null): string => {
    if (!c) return '';
    const sign = c.imag >= 0 ? '+' : '';
    return `${c.real.toFixed(4)} ${sign} ${c.imag.toFixed(4)}i`;
  };

  return (
    <div className="space-y-4">
      {/* First Complex Number */}
      <div className="space-y-2">
        <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
          Complex Number 1
        </label>
        <div className="flex gap-2">
          <div className="flex-1">
            <input
              type="number"
              value={num1.real}
              onChange={(e) => setNum1({ ...num1, real: e.target.value })}
              placeholder="Real"
              className="w-full bg-input border border-border rounded-md px-3 py-2 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
            />
          </div>
          <div className="flex-1">
            <input
              type="number"
              value={num1.imag}
              onChange={(e) => setNum1({ ...num1, imag: e.target.value })}
              placeholder="Imaginary"
              className="w-full bg-input border border-border rounded-md px-3 py-2 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
            />
          </div>
          <span className="flex items-center text-muted-foreground">i</span>
        </div>
      </div>

      {/* Operation Selection */}
      <div className="space-y-2">
        <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
          Operation
        </label>
        <div className="grid grid-cols-4 gap-2">
          {(['add', 'subtract', 'multiply', 'divide'] as const).map((op) => (
            <button
              key={op}
              onClick={() => setOperation(op)}
              className={`py-2 px-3 rounded-md text-sm font-body font-semibold transition-all ${
                operation === op
                  ? 'bg-accent text-accent-foreground border border-accent'
                  : 'bg-secondary text-foreground border border-border hover:bg-secondary/80'
              }`}
            >
              {op === 'add' && '+'}
              {op === 'subtract' && '−'}
              {op === 'multiply' && '×'}
              {op === 'divide' && '÷'}
            </button>
          ))}
        </div>
      </div>

      {/* Second Complex Number */}
      <div className="space-y-2">
        <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
          Complex Number 2
        </label>
        <div className="flex gap-2">
          <div className="flex-1">
            <input
              type="number"
              value={num2.real}
              onChange={(e) => setNum2({ ...num2, real: e.target.value })}
              placeholder="Real"
              className="w-full bg-input border border-border rounded-md px-3 py-2 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
            />
          </div>
          <div className="flex-1">
            <input
              type="number"
              value={num2.imag}
              onChange={(e) => setNum2({ ...num2, imag: e.target.value })}
              placeholder="Imaginary"
              className="w-full bg-input border border-border rounded-md px-3 py-2 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
            />
          </div>
          <span className="flex items-center text-muted-foreground">i</span>
        </div>
      </div>

      {/* Calculate Button */}
      <button
        onClick={calculate}
        className="w-full py-2 px-4 bg-accent hover:bg-accent/90 text-accent-foreground rounded-md font-body font-semibold transition-all border border-accent/50"
      >
        Calculate
      </button>

      {/* Result */}
      {result && (
        <div className="space-y-3 bg-card border border-border rounded-lg p-4">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Result</p>
            <p className="font-display text-lg text-accent">{formatComplex(result)}</p>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-border">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Magnitude</p>
              <p className="font-display text-sm text-accent">
                {getMagnitude(result).toFixed(4)}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Phase (rad)</p>
              <p className="font-display text-sm text-accent">
                {getPhase(result).toFixed(4)}
              </p>
            </div>
          </div>

          <div>
            <p className="text-xs text-muted-foreground mb-1">Conjugate</p>
            <p className="font-display text-sm text-accent">
              {formatComplex(engine.complexConjugate(result))}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
