import React, { useState } from 'react';
import CalculatorEngine, { Matrix } from '@/lib/calculatorEngine';

export default function MatrixCalculator() {
  const engine = new CalculatorEngine();

  const [rows1, setRows1] = useState('2');
  const [cols1, setCols1] = useState('2');
  const [matrix1Data, setMatrix1Data] = useState('1 0\n0 1');

  const [rows2, setRows2] = useState('2');
  const [cols2, setCols2] = useState('2');
  const [matrix2Data, setMatrix2Data] = useState('1 0\n0 1');

  const [operation, setOperation] = useState<'add' | 'subtract' | 'multiply' | 'transpose' | 'determinant'>('add');
  const [result, setResult] = useState<Matrix | number | null>(null);

  const parseMatrix = (data: string, rows: number, cols: number): Matrix | null => {
    const lines = data.trim().split('\n');
    const values: number[] = [];

    for (const line of lines) {
      const nums = line.split(/\s+/).map((n) => parseFloat(n));
      for (const num of nums) {
        if (!isNaN(num)) values.push(num);
      }
    }

    if (values.length !== rows * cols) return null;
    return engine.createMatrix(rows, cols, values);
  };

  const formatMatrix = (m: Matrix): string => {
    return m.data.map((row) => row.map((v) => v.toFixed(4)).join(' ')).join('\n');
  };

  const calculate = () => {
    const r1 = parseInt(rows1);
    const c1 = parseInt(cols1);
    const r2 = parseInt(rows2);
    const c2 = parseInt(cols2);

    const mat1 = parseMatrix(matrix1Data, r1, c1);
    const mat2 = parseMatrix(matrix2Data, r2, c2);

    if (!mat1 || (operation !== 'transpose' && operation !== 'determinant' && !mat2)) return;

    let res: Matrix | number | null = null;

    switch (operation) {
      case 'add':
        if (mat2) res = engine.addMatrix(mat1, mat2);
        break;
      case 'subtract':
        if (mat2) res = engine.subtractMatrix(mat1, mat2);
        break;
      case 'multiply':
        if (mat2) res = engine.multiplyMatrix(mat1, mat2);
        break;
      case 'transpose':
        res = engine.transposeMatrix(mat1);
        break;
      case 'determinant':
        res = engine.determinant(mat1);
        break;
    }

    setResult(res);
  };

  return (
    <div className="space-y-4">
      {/* Matrix 1 */}
      <div className="space-y-2">
        <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
          Matrix 1 (Rows × Cols)
        </label>
        <div className="flex gap-2 mb-2">
          <input
            type="number"
            value={rows1}
            onChange={(e) => setRows1(e.target.value)}
            placeholder="Rows"
            className="w-20 bg-input border border-border rounded-md px-2 py-1 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
            min="1"
            max="10"
          />
          <span className="flex items-center text-muted-foreground">×</span>
          <input
            type="number"
            value={cols1}
            onChange={(e) => setCols1(e.target.value)}
            placeholder="Cols"
            className="w-20 bg-input border border-border rounded-md px-2 py-1 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
            min="1"
            max="10"
          />
        </div>
        <textarea
          value={matrix1Data}
          onChange={(e) => setMatrix1Data(e.target.value)}
          className="w-full bg-input border border-border rounded-md px-3 py-2 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 font-body resize-none"
          rows={3}
          placeholder="Enter matrix values (space/newline separated)"
        />
      </div>

      {/* Operation Selection */}
      <div className="space-y-2">
        <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
          Operation
        </label>
        <div className="grid grid-cols-3 gap-2">
          {(['add', 'subtract', 'multiply'] as const).map((op) => (
            <button
              key={op}
              onClick={() => setOperation(op)}
              className={`py-2 px-3 rounded-md text-sm font-body font-semibold transition-all capitalize ${
                operation === op
                  ? 'bg-accent text-accent-foreground border border-accent'
                  : 'bg-secondary text-foreground border border-border hover:bg-secondary/80'
              }`}
            >
              {op}
            </button>
          ))}
          <button
            onClick={() => setOperation('transpose')}
            className={`py-2 px-3 rounded-md text-sm font-body font-semibold transition-all ${
              operation === 'transpose'
                ? 'bg-accent text-accent-foreground border border-accent'
                : 'bg-secondary text-foreground border border-border hover:bg-secondary/80'
            }`}
          >
            Transpose
          </button>
          <button
            onClick={() => setOperation('determinant')}
            className={`py-2 px-3 rounded-md text-sm font-body font-semibold transition-all ${
              operation === 'determinant'
                ? 'bg-accent text-accent-foreground border border-accent'
                : 'bg-secondary text-foreground border border-border hover:bg-secondary/80'
            }`}
          >
            Det
          </button>
        </div>
      </div>

      {/* Matrix 2 (hidden for transpose/determinant) */}
      {operation !== 'transpose' && operation !== 'determinant' && (
        <div className="space-y-2">
          <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
            Matrix 2 (Rows × Cols)
          </label>
          <div className="flex gap-2 mb-2">
            <input
              type="number"
              value={rows2}
              onChange={(e) => setRows2(e.target.value)}
              placeholder="Rows"
              className="w-20 bg-input border border-border rounded-md px-2 py-1 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
              min="1"
              max="10"
            />
            <span className="flex items-center text-muted-foreground">×</span>
            <input
              type="number"
              value={cols2}
              onChange={(e) => setCols2(e.target.value)}
              placeholder="Cols"
              className="w-20 bg-input border border-border rounded-md px-2 py-1 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/50"
              min="1"
              max="10"
            />
          </div>
          <textarea
            value={matrix2Data}
            onChange={(e) => setMatrix2Data(e.target.value)}
            className="w-full bg-input border border-border rounded-md px-3 py-2 text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-accent/50 font-body resize-none"
            rows={3}
            placeholder="Enter matrix values (space/newline separated)"
          />
        </div>
      )}

      {/* Calculate Button */}
      <button
        onClick={calculate}
        className="w-full py-2 px-4 bg-accent hover:bg-accent/90 text-accent-foreground rounded-md font-body font-semibold transition-all border border-accent/50"
      >
        Calculate
      </button>

      {/* Result */}
      {result !== null && (
        <div className="bg-card border border-border rounded-lg p-4">
          <p className="text-xs text-muted-foreground mb-2 uppercase tracking-wider">Result</p>
          {typeof result === 'number' ? (
            <p className="font-display text-lg text-accent">{result.toFixed(4)}</p>
          ) : (
            <pre className="font-display text-sm text-accent overflow-x-auto bg-input p-2 rounded border border-border">
              {formatMatrix(result)}
            </pre>
          )}
        </div>
      )}
    </div>
  );
}
