import { useEffect } from 'react';

interface UseKeyboardCalculatorProps {
  onNumber: (num: string) => void;
  onDecimal: () => void;
  onOperation: (op: string) => void;
  onEquals: () => void;
  onBackspace: () => void;
  onClear: () => void;
  onToggleSign: () => void;
}

export function useKeyboardCalculator({
  onNumber,
  onDecimal,
  onOperation,
  onEquals,
  onBackspace,
  onClear,
  onToggleSign,
}: UseKeyboardCalculatorProps) {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key;

      // Number keys
      if (key >= '0' && key <= '9') {
        event.preventDefault();
        onNumber(key);
        return;
      }

      // Decimal point
      if (key === '.' || key === ',') {
        event.preventDefault();
        onDecimal();
        return;
      }

      // Operations
      if (key === '+') {
        event.preventDefault();
        onOperation('+');
        return;
      }

      if (key === '-') {
        event.preventDefault();
        onOperation('-');
        return;
      }

      if (key === '*') {
        event.preventDefault();
        onOperation('×');
        return;
      }

      if (key === '/') {
        event.preventDefault();
        onOperation('÷');
        return;
      }

      // Equals
      if (key === 'Enter' || key === '=') {
        event.preventDefault();
        onEquals();
        return;
      }

      // Backspace
      if (key === 'Backspace') {
        event.preventDefault();
        onBackspace();
        return;
      }

      // Clear
      if (key === 'Escape' || (event.ctrlKey && key === 'a')) {
        event.preventDefault();
        onClear();
        return;
      }

      // Toggle sign
      if (key === 'ArrowUp') {
        event.preventDefault();
        onToggleSign();
        return;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onNumber, onDecimal, onOperation, onEquals, onBackspace, onClear, onToggleSign]);
}
