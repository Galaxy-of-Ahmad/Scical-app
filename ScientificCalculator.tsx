import React from 'react';
import CalculatorButton from './CalculatorButton';

interface ScientificCalculatorProps {
  angleMode: 'deg' | 'rad';
  onAngleModeChange: (mode: 'deg' | 'rad') => void;
  onSine: () => void;
  onCosine: () => void;
  onTangent: () => void;
  onArcsine: () => void;
  onArccosine: () => void;
  onArctangent: () => void;
  onLog: () => void;
  onLn: () => void;
  onExp: () => void;
  onSqrt: () => void;
  onCubeRoot: () => void;
  onFactorial: () => void;
  onReciprocal: () => void;
  onAbsolute: () => void;
  onPower: (exp: number) => void;
}

export default function ScientificCalculator({
  angleMode,
  onAngleModeChange,
  onSine,
  onCosine,
  onTangent,
  onArcsine,
  onArccosine,
  onArctangent,
  onLog,
  onLn,
  onExp,
  onSqrt,
  onCubeRoot,
  onFactorial,
  onReciprocal,
  onAbsolute,
  onPower,
}: ScientificCalculatorProps) {
  return (
    <div className="space-y-4">
      {/* Angle Mode Toggle */}
      <div className="flex gap-2 bg-card border border-border rounded-lg p-3">
        <button
          onClick={() => onAngleModeChange('deg')}
          className={`flex-1 py-2 px-3 rounded text-sm font-body font-semibold transition-all ${
            angleMode === 'deg'
              ? 'bg-accent text-accent-foreground border border-accent'
              : 'bg-secondary text-foreground border border-border hover:bg-secondary/80'
          }`}
        >
          DEG
        </button>
        <button
          onClick={() => onAngleModeChange('rad')}
          className={`flex-1 py-2 px-3 rounded text-sm font-body font-semibold transition-all ${
            angleMode === 'rad'
              ? 'bg-accent text-accent-foreground border border-accent'
              : 'bg-secondary text-foreground border border-border hover:bg-secondary/80'
          }`}
        >
          RAD
        </button>
      </div>

      {/* Trigonometric Functions */}
      <div>
        <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider mb-2">
          Trigonometry
        </h3>
        <div className="grid grid-cols-3 gap-2">
          <CalculatorButton onClick={onSine} variant="function">
            sin
          </CalculatorButton>
          <CalculatorButton onClick={onCosine} variant="function">
            cos
          </CalculatorButton>
          <CalculatorButton onClick={onTangent} variant="function">
            tan
          </CalculatorButton>
          <CalculatorButton onClick={onArcsine} variant="function">
            asin
          </CalculatorButton>
          <CalculatorButton onClick={onArccosine} variant="function">
            acos
          </CalculatorButton>
          <CalculatorButton onClick={onArctangent} variant="function">
            atan
          </CalculatorButton>
        </div>
      </div>

      {/* Logarithmic & Exponential Functions */}
      <div>
        <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider mb-2">
          Logarithmic
        </h3>
        <div className="grid grid-cols-3 gap-2">
          <CalculatorButton onClick={onLog} variant="function">
            log₁₀
          </CalculatorButton>
          <CalculatorButton onClick={onLn} variant="function">
            ln
          </CalculatorButton>
          <CalculatorButton onClick={onExp} variant="function">
            eˣ
          </CalculatorButton>
        </div>
      </div>

      {/* Root & Power Functions */}
      <div>
        <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider mb-2">
          Roots & Powers
        </h3>
        <div className="grid grid-cols-3 gap-2">
          <CalculatorButton onClick={onSqrt} variant="function">
            √x
          </CalculatorButton>
          <CalculatorButton onClick={onCubeRoot} variant="function">
            ∛x
          </CalculatorButton>
          <CalculatorButton onClick={() => onPower(2)} variant="function">
            x²
          </CalculatorButton>
        </div>
      </div>

      {/* Other Functions */}
      <div>
        <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider mb-2">
          Other
        </h3>
        <div className="grid grid-cols-3 gap-2">
          <CalculatorButton onClick={onFactorial} variant="function">
            n!
          </CalculatorButton>
          <CalculatorButton onClick={onReciprocal} variant="function">
            1/x
          </CalculatorButton>
          <CalculatorButton onClick={onAbsolute} variant="function">
            |x|
          </CalculatorButton>
        </div>
      </div>
    </div>
  );
}
