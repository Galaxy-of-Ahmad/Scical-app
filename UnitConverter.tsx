import React, { useState } from 'react';
import { UNIT_CONVERSIONS } from '@/lib/calculatorEngine';

type ConversionCategory = 'length' | 'mass' | 'time';

export default function UnitConverter() {
  const [category, setCategory] = useState<ConversionCategory>('length');
  const [inputValue, setInputValue] = useState('1');
  const [fromUnit, setFromUnit] = useState('m');
  const [toUnit, setToUnit] = useState('km');

  const categories: ConversionCategory[] = ['length', 'mass', 'time'];
  const units = UNIT_CONVERSIONS[category] as Record<string, number>;

  const convert = (): number => {
    const value = parseFloat(inputValue);
    if (isNaN(value)) return 0;

    const fromFactor = units[fromUnit] || 1;
    const toFactor = units[toUnit] || 1;
    return (value * fromFactor) / toFactor;
  };

  const handleCategoryChange = (newCategory: ConversionCategory) => {
    setCategory(newCategory);
    const unitKeys = Object.keys(UNIT_CONVERSIONS[newCategory]);
    setFromUnit(unitKeys[0]);
    setToUnit(unitKeys[1] || unitKeys[0]);
  };

  const result = convert();

  return (
    <div className="space-y-4">
      {/* Category Selection */}
      <div className="flex gap-2 bg-card border border-border rounded-lg p-3">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategoryChange(cat)}
            className={`flex-1 py-2 px-3 rounded text-sm font-body font-semibold transition-all capitalize ${
              category === cat
                ? 'bg-accent text-accent-foreground border border-accent'
                : 'bg-secondary text-foreground border border-border hover:bg-secondary/80'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Input Section */}
      <div className="space-y-2">
        <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
          From
        </label>
        <div className="flex gap-2">
          <input
            type="number"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="flex-1 bg-input border border-border rounded-md px-3 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
            placeholder="Enter value"
          />
          <select
            value={fromUnit}
            onChange={(e) => setFromUnit(e.target.value)}
            className="bg-input border border-border rounded-md px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 font-body"
          >
            {Object.keys(units).map((unit) => (
              <option key={unit} value={unit}>
                {unit}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Output Section */}
      <div className="space-y-2">
        <label className="text-xs font-display text-muted-foreground uppercase tracking-wider">
          To
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            value={result.toFixed(10).replace(/\.?0+$/, '')}
            readOnly
            className="flex-1 bg-input border border-border rounded-md px-3 py-2 text-accent font-display font-semibold focus:outline-none focus:ring-2 focus:ring-accent/50"
          />
          <select
            value={toUnit}
            onChange={(e) => setToUnit(e.target.value)}
            className="bg-input border border-border rounded-md px-3 py-2 text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50 font-body"
          >
            {Object.keys(units).map((unit) => (
              <option key={unit} value={unit}>
                {unit}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Conversion Info */}
      <div className="bg-card border border-border rounded-lg p-3 text-sm text-muted-foreground font-body">
        <p>
          1 {fromUnit} = {((units[fromUnit] || 1) / (units[toUnit] || 1)).toFixed(10).replace(/\.?0+$/, '')}{' '}
          {toUnit}
        </p>
      </div>
    </div>
  );
}
