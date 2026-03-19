import React from 'react';
import { CONSTANTS } from '@/lib/calculatorEngine';

interface ConstantsPanelProps {
  onConstantSelect: (value: number) => void;
}

export default function ConstantsPanel({ onConstantSelect }: ConstantsPanelProps) {
  const constantGroups = {
    'Mathematical Constants': [
      { name: 'π (Pi)', value: CONSTANTS.PI },
      { name: 'e (Euler\'s Number)', value: CONSTANTS.E },
      { name: 'φ (Golden Ratio)', value: CONSTANTS.GOLDEN_RATIO },
      { name: '√2', value: CONSTANTS.SQRT2 },
      { name: '√3', value: CONSTANTS.SQRT3 },
      { name: 'ln(2)', value: CONSTANTS.LN2 },
      { name: 'ln(10)', value: CONSTANTS.LN10 },
      { name: 'log₂(e)', value: CONSTANTS.LOG2E },
      { name: 'log₁₀(e)', value: CONSTANTS.LOG10E },
    ],
    'Physical Constants': [
      { name: 'Planck Constant (h)', value: CONSTANTS.PLANCK },
      { name: 'Avogadro\'s Number', value: CONSTANTS.AVOGADRO },
      { name: 'Boltzmann Constant (k)', value: CONSTANTS.BOLTZMANN },
      { name: 'Speed of Light (c)', value: CONSTANTS.SPEED_OF_LIGHT },
      { name: 'Gravitational Constant (G)', value: CONSTANTS.GRAVITATIONAL_CONSTANT },
    ],
  };

  return (
    <div className="space-y-4">
      {Object.entries(constantGroups).map(([groupName, constants]) => (
        <div key={groupName}>
          <h3 className="text-xs font-display text-muted-foreground uppercase tracking-wider mb-2">
            {groupName}
          </h3>
          <div className="space-y-1">
            {constants.map((constant) => (
              <button
                key={constant.name}
                onClick={() => onConstantSelect(constant.value)}
                className="w-full text-left px-3 py-2 rounded-md bg-card border border-border hover:bg-secondary hover:border-accent/50 transition-all"
              >
                <div className="flex justify-between items-center">
                  <span className="text-sm font-body text-foreground">{constant.name}</span>
                  <span className="text-xs font-display text-accent font-semibold">
                    {constant.value.toExponential(3)}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
