import React from 'react';
import CalculatorButton from './CalculatorButton';

interface StandardCalculatorProps {
  onNumber: (num: string) => void;
  onDecimal: () => void;
  onOperation: (op: string) => void;
  onEquals: () => void;
  onClear: () => void;
  onClearEntry: () => void;
  onBackspace: () => void;
  onToggleSign: () => void;
}

export default function StandardCalculator({
  onNumber,
  onDecimal,
  onOperation,
  onEquals,
  onClear,
  onClearEntry,
  onBackspace,
  onToggleSign,
}: StandardCalculatorProps) {
  return (
    <div className="grid grid-cols-4 gap-2">
      {/* Row 1: Clear buttons */}
      <CalculatorButton onClick={onClear} variant="clear" className="col-span-2">
        AC
      </CalculatorButton>
      <CalculatorButton onClick={onClearEntry} variant="clear">
        CE
      </CalculatorButton>
      <CalculatorButton onClick={onBackspace} variant="clear">
        ⌫
      </CalculatorButton>

      {/* Row 2: Division, Multiply, Subtract */}
      <CalculatorButton onClick={() => onOperation('÷')} variant="operation">
        ÷
      </CalculatorButton>
      <CalculatorButton onClick={() => onOperation('×')} variant="operation">
        ×
      </CalculatorButton>
      <CalculatorButton onClick={() => onOperation('-')} variant="operation">
        −
      </CalculatorButton>
      <CalculatorButton onClick={onToggleSign} variant="function">
        +/−
      </CalculatorButton>

      {/* Row 3: 7, 8, 9, Add */}
      <CalculatorButton onClick={() => onNumber('7')} variant="number">
        7
      </CalculatorButton>
      <CalculatorButton onClick={() => onNumber('8')} variant="number">
        8
      </CalculatorButton>
      <CalculatorButton onClick={() => onNumber('9')} variant="number">
        9
      </CalculatorButton>
      <CalculatorButton onClick={() => onOperation('+')} variant="operation" className="row-span-2">
        +
      </CalculatorButton>

      {/* Row 4: 4, 5, 6 */}
      <CalculatorButton onClick={() => onNumber('4')} variant="number">
        4
      </CalculatorButton>
      <CalculatorButton onClick={() => onNumber('5')} variant="number">
        5
      </CalculatorButton>
      <CalculatorButton onClick={() => onNumber('6')} variant="number">
        6
      </CalculatorButton>

      {/* Row 5: 1, 2, 3 */}
      <CalculatorButton onClick={() => onNumber('1')} variant="number">
        1
      </CalculatorButton>
      <CalculatorButton onClick={() => onNumber('2')} variant="number">
        2
      </CalculatorButton>
      <CalculatorButton onClick={() => onNumber('3')} variant="number">
        3
      </CalculatorButton>
      <CalculatorButton onClick={onEquals} variant="equals" className="row-span-2">
        =
      </CalculatorButton>

      {/* Row 6: 0, Decimal */}
      <CalculatorButton onClick={() => onNumber('0')} variant="number" className="col-span-2">
        0
      </CalculatorButton>
      <CalculatorButton onClick={onDecimal} variant="number">
        .
      </CalculatorButton>
    </div>
  );
}
