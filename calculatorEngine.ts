/**
 * Advanced Scientific Calculator Engine
 * Supports: Standard operations, trigonometry, logarithms, complex numbers, matrices, statistics, and more
 */

export interface CalculatorState {
  display: string;
  previousValue: number | null;
  operation: string | null;
  waitingForNewValue: boolean;
  history: HistoryEntry[];
  angle: 'deg' | 'rad'; // Angle mode for trigonometry
}

export interface HistoryEntry {
  expression: string;
  result: string;
  timestamp: number;
}

export interface ComplexNumber {
  real: number;
  imag: number;
}

export interface Matrix {
  data: number[][];
  rows: number;
  cols: number;
}

// Mathematical Constants
export const CONSTANTS = {
  PI: Math.PI,
  E: Math.E,
  GOLDEN_RATIO: 1.618033988749895,
  SQRT2: Math.sqrt(2),
  SQRT3: Math.sqrt(3),
  LN2: Math.LN2,
  LN10: Math.LN10,
  LOG2E: Math.LOG2E,
  LOG10E: Math.LOG10E,
  PLANCK: 6.62607015e-34,
  AVOGADRO: 6.02214076e23,
  BOLTZMANN: 1.380649e-23,
  SPEED_OF_LIGHT: 299792458,
  GRAVITATIONAL_CONSTANT: 6.67430e-11,
};

// Unit Conversion Factors (to SI base units)
export const UNIT_CONVERSIONS = {
  length: {
    m: 1,
    km: 1000,
    cm: 0.01,
    mm: 0.001,
    mi: 1609.344,
    yd: 0.9144,
    ft: 0.3048,
    in: 0.0254,
    nm: 1e-9,
  },
  mass: {
    kg: 1,
    g: 0.001,
    mg: 1e-6,
    lb: 0.45359237,
    oz: 0.0283495,
    ton: 1000,
  },
  temperature: {
    K: (v: number) => v,
    C: (v: number) => v + 273.15,
    F: (v: number) => (v - 32) * (5 / 9) + 273.15,
  },
  time: {
    s: 1,
    ms: 0.001,
    us: 1e-6,
    ns: 1e-9,
    min: 60,
    h: 3600,
    day: 86400,
  },
};

class CalculatorEngine {
  private state: CalculatorState;

  constructor() {
    this.state = {
      display: '0',
      previousValue: null,
      operation: null,
      waitingForNewValue: false,
      history: [],
      angle: 'deg',
    };
  }

  // ============ Basic Operations ============

  inputNumber(num: string): string {
    if (this.state.waitingForNewValue) {
      this.state.display = num;
      this.state.waitingForNewValue = false;
    } else {
      this.state.display = this.state.display === '0' ? num : this.state.display + num;
    }
    return this.state.display;
  }

  inputDecimal(): string {
    if (this.state.waitingForNewValue) {
      this.state.display = '0.';
      this.state.waitingForNewValue = false;
    } else if (!this.state.display.includes('.')) {
      this.state.display += '.';
    }
    return this.state.display;
  }

  clear(): string {
    this.state = {
      ...this.state,
      display: '0',
      previousValue: null,
      operation: null,
      waitingForNewValue: false,
    };
    return this.state.display;
  }

  clearEntry(): string {
    this.state.display = '0';
    this.state.waitingForNewValue = false;
    return this.state.display;
  }

  backspace(): string {
    if (this.state.display.length > 1) {
      this.state.display = this.state.display.slice(0, -1);
    } else {
      this.state.display = '0';
    }
    return this.state.display;
  }

  toggleSign(): string {
    const value = parseFloat(this.state.display);
    this.state.display = String(-value);
    return this.state.display;
  }

  // ============ Arithmetic Operations ============

  setOperation(op: string): string {
    const currentValue = parseFloat(this.state.display);

    if (this.state.previousValue === null) {
      this.state.previousValue = currentValue;
    } else if (this.state.operation) {
      this.state.previousValue = this.calculate(
        this.state.previousValue,
        currentValue,
        this.state.operation
      );
      this.state.display = String(this.state.previousValue);
    }

    this.state.operation = op;
    this.state.waitingForNewValue = true;
    return this.state.display;
  }

  equals(): string {
    if (this.state.operation && this.state.previousValue !== null) {
      const currentValue = parseFloat(this.state.display);
      const result = this.calculate(
        this.state.previousValue,
        currentValue,
        this.state.operation
      );

      this.addToHistory(
        `${this.state.previousValue} ${this.state.operation} ${currentValue}`,
        result
      );

      this.state.display = String(result);
      this.state.previousValue = null;
      this.state.operation = null;
      this.state.waitingForNewValue = true;
    }
    return this.state.display;
  }

  private calculate(prev: number, current: number, operation: string): number {
    switch (operation) {
      case '+':
        return prev + current;
      case '-':
        return prev - current;
      case '×':
        return prev * current;
      case '÷':
        return current !== 0 ? prev / current : 0;
      case '%':
        return prev % current;
      case '^':
        return Math.pow(prev, current);
      default:
        return current;
    }
  }

  // ============ Scientific Functions ============

  sine(): string {
    const value = parseFloat(this.state.display);
    const angle = this.state.angle === 'deg' ? (value * Math.PI) / 180 : value;
    const result = Math.sin(angle);
    this.addToHistory(`sin(${value})`, result);
    this.state.display = String(result);
    this.state.waitingForNewValue = true;
    return this.state.display;
  }

  cosine(): string {
    const value = parseFloat(this.state.display);
    const angle = this.state.angle === 'deg' ? (value * Math.PI) / 180 : value;
    const result = Math.cos(angle);
    this.addToHistory(`cos(${value})`, result);
    this.state.display = String(result);
    this.state.waitingForNewValue = true;
    return this.state.display;
  }

  tangent(): string {
    const value = parseFloat(this.state.display);
    const angle = this.state.angle === 'deg' ? (value * Math.PI) / 180 : value;
    const result = Math.tan(angle);
    this.addToHistory(`tan(${value})`, result);
    this.state.display = String(result);
    this.state.waitingForNewValue = true;
    return this.state.display;
  }

  arcsine(): string {
    const value = parseFloat(this.state.display);
    if (Math.abs(value) > 1) return this.state.display;
    const result = Math.asin(value);
    const displayResult = this.state.angle === 'deg' ? (result * 180) / Math.PI : result;
    this.addToHistory(`asin(${value})`, displayResult);
    this.state.display = String(displayResult);
    this.state.waitingForNewValue = true;
    return this.state.display;
  }

  arccosine(): string {
    const value = parseFloat(this.state.display);
    if (Math.abs(value) > 1) return this.state.display;
    const result = Math.acos(value);
    const displayResult = this.state.angle === 'deg' ? (result * 180) / Math.PI : result;
    this.addToHistory(`acos(${value})`, displayResult);
    this.state.display = String(displayResult);
    this.state.waitingForNewValue = true;
    return this.state.display;
  }

  arctangent(): string {
    const value = parseFloat(this.state.display);
    const result = Math.atan(value);
    const displayResult = this.state.angle === 'deg' ? (result * 180) / Math.PI : result;
    this.addToHistory(`atan(${value})`, displayResult);
    this.state.display = String(displayResult);
    this.state.waitingForNewValue = true;
    return this.state.display;
  }

  logarithm(base: number = 10): string {
    const value = parseFloat(this.state.display);
    if (value <= 0) return this.state.display;
    const result = Math.log(value) / Math.log(base);
    this.addToHistory(`log${base}(${value})`, result);
    this.state.display = String(result);
    this.state.waitingForNewValue = true;
    return this.state.display;
  }

  naturalLogarithm(): string {
    const value = parseFloat(this.state.display);
    if (value <= 0) return this.state.display;
    const result = Math.log(value);
    this.addToHistory(`ln(${value})`, result);
    this.state.display = String(result);
    this.state.waitingForNewValue = true;
    return this.state.display;
  }

  exponential(): string {
    const value = parseFloat(this.state.display);
    const result = Math.exp(value);
    this.addToHistory(`e^${value}`, result);
    this.state.display = String(result);
    this.state.waitingForNewValue = true;
    return this.state.display;
  }

  power(exponent: number): string {
    const value = parseFloat(this.state.display);
    const result = Math.pow(value, exponent);
    this.addToHistory(`${value}^${exponent}`, result);
    this.state.display = String(result);
    this.state.waitingForNewValue = true;
    return this.state.display;
  }

  squareRoot(): string {
    const value = parseFloat(this.state.display);
    if (value < 0) return this.state.display;
    const result = Math.sqrt(value);
    this.addToHistory(`√${value}`, result);
    this.state.display = String(result);
    this.state.waitingForNewValue = true;
    return this.state.display;
  }

  cubeRoot(): string {
    const value = parseFloat(this.state.display);
    const result = Math.cbrt(value);
    this.addToHistory(`∛${value}`, result);
    this.state.display = String(result);
    this.state.waitingForNewValue = true;
    return this.state.display;
  }

  nthRoot(n: number): string {
    const value = parseFloat(this.state.display);
    const result = Math.pow(value, 1 / n);
    this.addToHistory(`${n}√${value}`, result);
    this.state.display = String(result);
    this.state.waitingForNewValue = true;
    return this.state.display;
  }

  factorial(): string {
    const value = Math.floor(parseFloat(this.state.display));
    if (value < 0 || value > 170) return this.state.display;
    const result = this.calculateFactorial(value);
    this.addToHistory(`${value}!`, result);
    this.state.display = String(result);
    this.state.waitingForNewValue = true;
    return this.state.display;
  }

  private calculateFactorial(n: number): number {
    if (n === 0 || n === 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) {
      result *= i;
    }
    return result;
  }

  reciprocal(): string {
    const value = parseFloat(this.state.display);
    if (value === 0) return this.state.display;
    const result = 1 / value;
    this.addToHistory(`1/${value}`, result);
    this.state.display = String(result);
    this.state.waitingForNewValue = true;
    return this.state.display;
  }

  absolute(): string {
    const value = parseFloat(this.state.display);
    const result = Math.abs(value);
    this.addToHistory(`|${value}|`, result);
    this.state.display = String(result);
    this.state.waitingForNewValue = true;
    return this.state.display;
  }

  // ============ Complex Number Operations ============

  addComplex(a: ComplexNumber, b: ComplexNumber): ComplexNumber {
    return {
      real: a.real + b.real,
      imag: a.imag + b.imag,
    };
  }

  subtractComplex(a: ComplexNumber, b: ComplexNumber): ComplexNumber {
    return {
      real: a.real - b.real,
      imag: a.imag - b.imag,
    };
  }

  multiplyComplex(a: ComplexNumber, b: ComplexNumber): ComplexNumber {
    return {
      real: a.real * b.real - a.imag * b.imag,
      imag: a.real * b.imag + a.imag * b.real,
    };
  }

  divideComplex(a: ComplexNumber, b: ComplexNumber): ComplexNumber {
    const denominator = b.real * b.real + b.imag * b.imag;
    return {
      real: (a.real * b.real + a.imag * b.imag) / denominator,
      imag: (a.imag * b.real - a.real * b.imag) / denominator,
    };
  }

  complexMagnitude(c: ComplexNumber): number {
    return Math.sqrt(c.real * c.real + c.imag * c.imag);
  }

  complexPhase(c: ComplexNumber): number {
    return Math.atan2(c.imag, c.real);
  }

  complexConjugate(c: ComplexNumber): ComplexNumber {
    return {
      real: c.real,
      imag: -c.imag,
    };
  }

  // ============ Matrix Operations ============

  createMatrix(rows: number, cols: number, data: number[]): Matrix {
    return {
      data: Array.from({ length: rows }, (_, i) =>
        data.slice(i * cols, (i + 1) * cols)
      ),
      rows,
      cols,
    };
  }

  addMatrix(a: Matrix, b: Matrix): Matrix | null {
    if (a.rows !== b.rows || a.cols !== b.cols) return null;
    return {
      data: a.data.map((row, i) => row.map((val, j) => val + b.data[i][j])),
      rows: a.rows,
      cols: a.cols,
    };
  }

  subtractMatrix(a: Matrix, b: Matrix): Matrix | null {
    if (a.rows !== b.rows || a.cols !== b.cols) return null;
    return {
      data: a.data.map((row, i) => row.map((val, j) => val - b.data[i][j])),
      rows: a.rows,
      cols: a.cols,
    };
  }

  multiplyMatrix(a: Matrix, b: Matrix): Matrix | null {
    if (a.cols !== b.rows) return null;
    const result: number[][] = [];
    for (let i = 0; i < a.rows; i++) {
      result[i] = [];
      for (let j = 0; j < b.cols; j++) {
        let sum = 0;
        for (let k = 0; k < a.cols; k++) {
          sum += a.data[i][k] * b.data[k][j];
        }
        result[i][j] = sum;
      }
    }
    return {
      data: result,
      rows: a.rows,
      cols: b.cols,
    };
  }

  transposeMatrix(m: Matrix): Matrix {
    const result: number[][] = [];
    for (let j = 0; j < m.cols; j++) {
      result[j] = [];
      for (let i = 0; i < m.rows; i++) {
        result[j][i] = m.data[i][j];
      }
    }
    return {
      data: result,
      rows: m.cols,
      cols: m.rows,
    };
  }

  determinant(m: Matrix): number | null {
    if (m.rows !== m.cols) return null;
    if (m.rows === 1) return m.data[0][0];
    if (m.rows === 2) {
      return m.data[0][0] * m.data[1][1] - m.data[0][1] * m.data[1][0];
    }

    let det = 0;
    for (let j = 0; j < m.cols; j++) {
      const minor = this.getMinor(m, 0, j);
      const cofactor = Math.pow(-1, j) * (this.determinant(minor) || 0);
      det += m.data[0][j] * cofactor;
    }
    return det;
  }

  private getMinor(m: Matrix, row: number, col: number): Matrix {
    const data: number[] = [];
    for (let i = 0; i < m.rows; i++) {
      if (i === row) continue;
      for (let j = 0; j < m.cols; j++) {
        if (j === col) continue;
        data.push(m.data[i][j]);
      }
    }
    return {
      data: Array.from({ length: m.rows - 1 }, (_, i) =>
        data.slice(i * (m.cols - 1), (i + 1) * (m.cols - 1))
      ),
      rows: m.rows - 1,
      cols: m.cols - 1,
    };
  }

  // ============ Statistical Functions ============

  mean(numbers: number[]): number {
    if (numbers.length === 0) return 0;
    return numbers.reduce((a, b) => a + b, 0) / numbers.length;
  }

  median(numbers: number[]): number {
    if (numbers.length === 0) return 0;
    const sorted = [...numbers].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    return sorted.length % 2 !== 0 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
  }

  mode(numbers: number[]): number[] {
    const frequency: Record<number, number> = {};
    let maxFreq = 0;

    numbers.forEach((num) => {
      frequency[num] = (frequency[num] || 0) + 1;
      maxFreq = Math.max(maxFreq, frequency[num]);
    });

    return Object.keys(frequency)
      .filter((key) => frequency[Number(key)] === maxFreq)
      .map(Number);
  }

  standardDeviation(numbers: number[]): number {
    if (numbers.length === 0) return 0;
    const avg = this.mean(numbers);
    const squareDiffs = numbers.map((num) => Math.pow(num - avg, 2));
    return Math.sqrt(this.mean(squareDiffs));
  }

  variance(numbers: number[]): number {
    return Math.pow(this.standardDeviation(numbers), 2);
  }

  // ============ Unit Conversion ============

  convertLength(value: number, from: string, to: string): number {
    const fromFactor = (UNIT_CONVERSIONS.length as Record<string, number>)[from] || 1;
    const toFactor = (UNIT_CONVERSIONS.length as Record<string, number>)[to] || 1;
    return (value * fromFactor) / toFactor;
  }

  convertMass(value: number, from: string, to: string): number {
    const fromFactor = (UNIT_CONVERSIONS.mass as Record<string, number>)[from] || 1;
    const toFactor = (UNIT_CONVERSIONS.mass as Record<string, number>)[to] || 1;
    return (value * fromFactor) / toFactor;
  }

  convertTime(value: number, from: string, to: string): number {
    const fromFactor = (UNIT_CONVERSIONS.time as Record<string, number>)[from] || 1;
    const toFactor = (UNIT_CONVERSIONS.time as Record<string, number>)[to] || 1;
    return (value * fromFactor) / toFactor;
  }

  // ============ Angle Mode ============

  setAngleMode(mode: 'deg' | 'rad'): void {
    this.state.angle = mode;
  }

  getAngleMode(): 'deg' | 'rad' {
    return this.state.angle;
  }

  // ============ History Management ============

  addToHistory(expression: string, result: number): void {
    this.state.history.unshift({
      expression,
      result: String(result),
      timestamp: Date.now(),
    });
    if (this.state.history.length > 50) {
      this.state.history.pop();
    }
  }

  getHistory(): HistoryEntry[] {
    return this.state.history;
  }

  clearHistory(): void {
    this.state.history = [];
  }

  // ============ State Management ============

  getDisplay(): string {
    return this.state.display;
  }

  getState(): CalculatorState {
    return { ...this.state };
  }

  formatDisplay(precision: number = 10): string {
    const value = parseFloat(this.state.display);
    if (isNaN(value)) return this.state.display;
    if (!isFinite(value)) return this.state.display;

    // Use exponential notation for very large or very small numbers
    if (Math.abs(value) > 1e10 || (Math.abs(value) < 1e-10 && value !== 0)) {
      return value.toExponential(precision);
    }

    return String(value);
  }
}

export default CalculatorEngine;
