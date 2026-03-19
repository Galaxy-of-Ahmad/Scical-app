import { useState, useCallback } from 'react';
import CalculatorEngine, { CalculatorState, ComplexNumber, Matrix, CONSTANTS } from '@/lib/calculatorEngine';

interface UseCalculatorReturn {
  display: string;
  history: any[];
  angleMode: 'deg' | 'rad';
  inputNumber: (num: string) => void;
  inputDecimal: () => void;
  clear: () => void;
  clearEntry: () => void;
  backspace: () => void;
  toggleSign: () => void;
  setOperation: (op: string) => void;
  equals: () => void;
  sine: () => void;
  cosine: () => void;
  tangent: () => void;
  arcsine: () => void;
  arccosine: () => void;
  arctangent: () => void;
  logarithm: (base?: number) => void;
  naturalLogarithm: () => void;
  exponential: () => void;
  power: (exp: number) => void;
  squareRoot: () => void;
  cubeRoot: () => void;
  nthRoot: (n: number) => void;
  factorial: () => void;
  reciprocal: () => void;
  absolute: () => void;
  setAngleMode: (mode: 'deg' | 'rad') => void;
  getHistory: () => any[];
  clearHistory: () => void;
  constants: typeof CONSTANTS;
}

export function useCalculator(): UseCalculatorReturn {
  const [engine] = useState(() => new CalculatorEngine());
  const [, setRefresh] = useState(0);

  const refresh = useCallback(() => {
    setRefresh((prev) => prev + 1);
  }, []);

  const inputNumber = useCallback(
    (num: string) => {
      engine.inputNumber(num);
      refresh();
    },
    [engine, refresh]
  );

  const inputDecimal = useCallback(() => {
    engine.inputDecimal();
    refresh();
  }, [engine, refresh]);

  const clear = useCallback(() => {
    engine.clear();
    refresh();
  }, [engine, refresh]);

  const clearEntry = useCallback(() => {
    engine.clearEntry();
    refresh();
  }, [engine, refresh]);

  const backspace = useCallback(() => {
    engine.backspace();
    refresh();
  }, [engine, refresh]);

  const toggleSign = useCallback(() => {
    engine.toggleSign();
    refresh();
  }, [engine, refresh]);

  const setOperation = useCallback(
    (op: string) => {
      engine.setOperation(op);
      refresh();
    },
    [engine, refresh]
  );

  const equals = useCallback(() => {
    engine.equals();
    refresh();
  }, [engine, refresh]);

  const sine = useCallback(() => {
    engine.sine();
    refresh();
  }, [engine, refresh]);

  const cosine = useCallback(() => {
    engine.cosine();
    refresh();
  }, [engine, refresh]);

  const tangent = useCallback(() => {
    engine.tangent();
    refresh();
  }, [engine, refresh]);

  const arcsine = useCallback(() => {
    engine.arcsine();
    refresh();
  }, [engine, refresh]);

  const arccosine = useCallback(() => {
    engine.arccosine();
    refresh();
  }, [engine, refresh]);

  const arctangent = useCallback(() => {
    engine.arctangent();
    refresh();
  }, [engine, refresh]);

  const logarithm = useCallback(
    (base: number = 10) => {
      engine.logarithm(base);
      refresh();
    },
    [engine, refresh]
  );

  const naturalLogarithm = useCallback(() => {
    engine.naturalLogarithm();
    refresh();
  }, [engine, refresh]);

  const exponential = useCallback(() => {
    engine.exponential();
    refresh();
  }, [engine, refresh]);

  const power = useCallback(
    (exp: number) => {
      engine.power(exp);
      refresh();
    },
    [engine, refresh]
  );

  const squareRoot = useCallback(() => {
    engine.squareRoot();
    refresh();
  }, [engine, refresh]);

  const cubeRoot = useCallback(() => {
    engine.cubeRoot();
    refresh();
  }, [engine, refresh]);

  const nthRoot = useCallback(
    (n: number) => {
      engine.nthRoot(n);
      refresh();
    },
    [engine, refresh]
  );

  const factorial = useCallback(() => {
    engine.factorial();
    refresh();
  }, [engine, refresh]);

  const reciprocal = useCallback(() => {
    engine.reciprocal();
    refresh();
  }, [engine, refresh]);

  const absolute = useCallback(() => {
    engine.absolute();
    refresh();
  }, [engine, refresh]);

  const setAngleMode = useCallback(
    (mode: 'deg' | 'rad') => {
      engine.setAngleMode(mode);
      refresh();
    },
    [engine, refresh]
  );

  const getHistory = useCallback(() => {
    return engine.getHistory();
  }, [engine]);

  const clearHistory = useCallback(() => {
    engine.clearHistory();
    refresh();
  }, [engine, refresh]);

  return {
    display: engine.getDisplay(),
    history: engine.getHistory(),
    angleMode: engine.getAngleMode(),
    inputNumber,
    inputDecimal,
    clear,
    clearEntry,
    backspace,
    toggleSign,
    setOperation,
    equals,
    sine,
    cosine,
    tangent,
    arcsine,
    arccosine,
    arctangent,
    logarithm,
    naturalLogarithm,
    exponential,
    power,
    squareRoot,
    cubeRoot,
    nthRoot,
    factorial,
    reciprocal,
    absolute,
    setAngleMode,
    getHistory,
    clearHistory,
    constants: CONSTANTS,
  };
}
