import React from 'react';

interface CalculatorDisplayProps {
  display: string;
}

export default function CalculatorDisplay({ display }: CalculatorDisplayProps) {
  // Format display for better readability
  const formatDisplay = (value: string): string => {
    try {
      const num = parseFloat(value);
      if (isNaN(num)) return value;
      if (!isFinite(num)) return value;

      // Use exponential notation for very large or very small numbers
      if (Math.abs(num) > 1e10 || (Math.abs(num) < 1e-10 && num !== 0)) {
        return num.toExponential(10);
      }

      return value;
    } catch {
      return value;
    }
  };

  return (
    <div className="relative bg-card border border-border rounded-lg p-6 mb-6 overflow-hidden">
      {/* Subtle glow effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-accent/5 to-transparent pointer-events-none rounded-lg" />

      <div className="relative z-10">
        <div className="text-right">
          <div className="font-display text-5xl text-accent break-words leading-tight">
            {formatDisplay(display)}
          </div>
        </div>
      </div>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-30" />
    </div>
  );
}
