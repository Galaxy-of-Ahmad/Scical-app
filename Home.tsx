import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Calculator, Zap, Ruler, Hash, TrendingUp, Sigma, Grid3x3 } from 'lucide-react';
import CalculatorDisplay from '@/components/CalculatorDisplay';
import StandardCalculator from '@/components/StandardCalculator';
import ScientificCalculator from '@/components/ScientificCalculator';
import UnitConverter from '@/components/UnitConverter';
import ConstantsPanel from '@/components/ConstantsPanel';
import HistoryPanel from '@/components/HistoryPanel';
import GraphingCalculator from '@/components/GraphingCalculator';
import ComplexCalculator from '@/components/ComplexCalculator';
import StatisticsCalculator from '@/components/StatisticsCalculator';
import MatrixCalculator from '@/components/MatrixCalculator';
import { useCalculator } from '@/hooks/useCalculator';
import { useKeyboardCalculator } from '@/hooks/useKeyboardCalculator';

/**
 * Advanced Scientific Calculator - Main Page
 * Features: Standard & Scientific operations, Unit conversion, Constants, History, Graphing, Complex, Matrix, Statistics
 * Design: Minimalist Dark Precision with neon cyan accents
 */
export default function Home() {
  const calculator = useCalculator();
  const [activeTab, setActiveTab] = useState('standard');
  const [showHistory, setShowHistory] = useState(true);

  // Enable keyboard support
  useKeyboardCalculator({
    onNumber: calculator.inputNumber,
    onDecimal: calculator.inputDecimal,
    onOperation: calculator.setOperation,
    onEquals: calculator.equals,
    onBackspace: calculator.backspace,
    onClear: calculator.clear,
    onToggleSign: calculator.toggleSign,
  });

  const handleConstantSelect = (value: number) => {
    calculator.clear();
    calculator.inputNumber(String(value));
  };

  const handleHistorySelect = (value: string) => {
    calculator.clear();
    calculator.inputNumber(value);
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-accent/10 rounded-lg border border-accent/30">
                <Calculator className="w-6 h-6 text-accent" />
              </div>
              <div>
                <h1 className="text-2xl font-display font-bold text-foreground">
                  Scientific Calculator
                </h1>
                <p className="text-xs text-muted-foreground">Advanced computation tool</p>
              </div>
            </div>
            <button
              onClick={() => setShowHistory(!showHistory)}
              className="px-4 py-2 rounded-md bg-secondary hover:bg-secondary/80 border border-border transition-all text-sm font-body"
            >
              {showHistory ? 'Hide' : 'Show'} History
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Calculator Section */}
          <div className="lg:col-span-2 space-y-4">
            {/* Display */}
            <CalculatorDisplay display={calculator.display} />

            {/* Calculator Tabs */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-4 lg:grid-cols-7 gap-1 bg-card border border-border p-1 h-auto">
                <TabsTrigger
                  value="standard"
                  className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground text-xs"
                >
                  <Calculator size={16} className="mr-1" />
                  <span className="hidden sm:inline">Std</span>
                </TabsTrigger>
                <TabsTrigger
                  value="scientific"
                  className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground text-xs"
                >
                  <Zap size={16} className="mr-1" />
                  <span className="hidden sm:inline">Sci</span>
                </TabsTrigger>
                <TabsTrigger
                  value="graph"
                  className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground text-xs"
                >
                  <TrendingUp size={16} className="mr-1" />
                  <span className="hidden sm:inline">Graph</span>
                </TabsTrigger>
                <TabsTrigger
                  value="complex"
                  className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground text-xs"
                >
                  <Zap size={16} className="mr-1" />
                  <span className="hidden sm:inline">Complex</span>
                </TabsTrigger>
                <TabsTrigger
                  value="matrix"
                  className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground text-xs"
                >
                  <Grid3x3 size={16} className="mr-1" />
                  <span className="hidden sm:inline">Matrix</span>
                </TabsTrigger>
                <TabsTrigger
                  value="stats"
                  className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground text-xs"
                >
                  <Sigma size={16} className="mr-1" />
                  <span className="hidden sm:inline">Stats</span>
                </TabsTrigger>
                <TabsTrigger
                  value="tools"
                  className="data-[state=active]:bg-accent data-[state=active]:text-accent-foreground text-xs"
                >
                  <Ruler size={16} className="mr-1" />
                  <span className="hidden sm:inline">Tools</span>
                </TabsTrigger>
              </TabsList>

              {/* Standard Calculator Tab */}
              <TabsContent value="standard" className="mt-4">
                <div className="bg-card border border-border rounded-lg p-4">
                  <StandardCalculator
                    onNumber={calculator.inputNumber}
                    onDecimal={calculator.inputDecimal}
                    onOperation={calculator.setOperation}
                    onEquals={calculator.equals}
                    onClear={calculator.clear}
                    onClearEntry={calculator.clearEntry}
                    onBackspace={calculator.backspace}
                    onToggleSign={calculator.toggleSign}
                  />
                </div>
              </TabsContent>

              {/* Scientific Calculator Tab */}
              <TabsContent value="scientific" className="mt-4">
                <div className="bg-card border border-border rounded-lg p-4">
                  <ScientificCalculator
                    angleMode={calculator.angleMode}
                    onAngleModeChange={calculator.setAngleMode}
                    onSine={calculator.sine}
                    onCosine={calculator.cosine}
                    onTangent={calculator.tangent}
                    onArcsine={calculator.arcsine}
                    onArccosine={calculator.arccosine}
                    onArctangent={calculator.arctangent}
                    onLog={calculator.logarithm}
                    onLn={calculator.naturalLogarithm}
                    onExp={calculator.exponential}
                    onSqrt={calculator.squareRoot}
                    onCubeRoot={calculator.cubeRoot}
                    onFactorial={calculator.factorial}
                    onReciprocal={calculator.reciprocal}
                    onAbsolute={calculator.absolute}
                    onPower={calculator.power}
                  />
                </div>
              </TabsContent>

              {/* Graphing Tab */}
              <TabsContent value="graph" className="mt-4">
                <div className="bg-card border border-border rounded-lg p-4">
                  <GraphingCalculator angleMode={calculator.angleMode} />
                </div>
              </TabsContent>

              {/* Complex Numbers Tab */}
              <TabsContent value="complex" className="mt-4">
                <div className="bg-card border border-border rounded-lg p-4">
                  <ComplexCalculator />
                </div>
              </TabsContent>

              {/* Matrix Tab */}
              <TabsContent value="matrix" className="mt-4">
                <div className="bg-card border border-border rounded-lg p-4">
                  <MatrixCalculator />
                </div>
              </TabsContent>

              {/* Statistics Tab */}
              <TabsContent value="stats" className="mt-4">
                <div className="bg-card border border-border rounded-lg p-4">
                  <StatisticsCalculator />
                </div>
              </TabsContent>

              {/* Tools Tab (Unit Converter & Constants) */}
              <TabsContent value="tools" className="mt-4">
                <div className="space-y-4">
                  <div className="bg-card border border-border rounded-lg p-4">
                    <h3 className="text-sm font-display font-semibold mb-4">Unit Converter</h3>
                    <UnitConverter />
                  </div>
                  <div className="bg-card border border-border rounded-lg p-4">
                    <h3 className="text-sm font-display font-semibold mb-4">Physical Constants</h3>
                    <ConstantsPanel onConstantSelect={handleConstantSelect} />
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar: History */}
          {showHistory && (
            <div className="lg:col-span-1">
              <div className="bg-card border border-border rounded-lg p-4 sticky top-24">
                <HistoryPanel
                  history={calculator.history}
                  onClearHistory={calculator.clearHistory}
                  onSelectResult={handleHistorySelect}
                />
              </div>
            </div>
          )}
        </div>

        {/* Feature Info Section */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-accent/10 rounded-lg border border-accent/30">
                <Calculator size={20} className="text-accent" />
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold text-foreground">Standard</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Basic arithmetic operations with full precision
                </p>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-accent/10 rounded-lg border border-accent/30">
                <Zap size={20} className="text-accent" />
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold text-foreground">Scientific</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Trigonometry, logarithms, and advanced functions
                </p>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-accent/10 rounded-lg border border-accent/30">
                <TrendingUp size={20} className="text-accent" />
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold text-foreground">Graphing</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Visualize mathematical functions with interactive graphs
                </p>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-accent/10 rounded-lg border border-accent/30">
                <Zap size={20} className="text-accent" />
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold text-foreground">Complex</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Complex number arithmetic and analysis
                </p>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-accent/10 rounded-lg border border-accent/30">
                <Grid3x3 size={20} className="text-accent" />
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold text-foreground">Matrix</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Matrix operations including determinants and transpose
                </p>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-accent/10 rounded-lg border border-accent/30">
                <Sigma size={20} className="text-accent" />
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold text-foreground">Statistics</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Statistical analysis and data calculations
                </p>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-accent/10 rounded-lg border border-accent/30">
                <Ruler size={20} className="text-accent" />
              </div>
              <div>
                <h3 className="font-display text-sm font-semibold text-foreground">Tools</h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Unit conversion and physical constants reference
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 mt-12">
        <div className="container py-6 text-center text-sm text-muted-foreground">
          <p>Advanced Scientific Calculator • Precision Computing Tool</p>
        </div>
      </footer>
    </div>
  );
}
