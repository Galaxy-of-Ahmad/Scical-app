# Advanced Scientific Calculator - Feature Documentation

## Overview

This is a comprehensive web-based scientific calculator featuring a modern, minimalist dark interface with neon cyan accents. The calculator supports everything from basic arithmetic to advanced mathematical operations, including graphing, complex numbers, matrix operations, and statistical analysis.

## Core Features

### 1. Standard Calculator
- **Basic Arithmetic:** Addition, subtraction, multiplication, division, modulo
- **Percentage:** Calculate percentages and percentage changes
- **Sign Toggle:** Quickly toggle between positive and negative values
- **Clear Functions:** AC (All Clear) and CE (Clear Entry) buttons
- **Backspace:** Delete the last entered digit
- **Decimal Support:** Full floating-point precision

### 2. Scientific Calculator

#### Trigonometric Functions
- **Sine (sin):** Calculate sine of an angle
- **Cosine (cos):** Calculate cosine of an angle
- **Tangent (tan):** Calculate tangent of an angle
- **Inverse Functions:** Arcsine (asin), Arccosine (acos), Arctangent (atan)
- **Angle Modes:** Toggle between Degrees (DEG) and Radians (RAD)

#### Logarithmic & Exponential Functions
- **Base-10 Logarithm (log₁₀):** Calculate logarithm base 10
- **Natural Logarithm (ln):** Calculate natural logarithm (base e)
- **Exponential (eˣ):** Calculate e raised to the power of x
- **Power Function (x^y):** Calculate any base raised to any power

#### Root Functions
- **Square Root (√x):** Calculate the square root
- **Cube Root (∛x):** Calculate the cube root
- **Nth Root:** Calculate any nth root of a number
- **Power Functions:** x², x³, and custom powers

#### Other Scientific Functions
- **Factorial (n!):** Calculate factorial of a number (up to 170!)
- **Reciprocal (1/x):** Calculate the multiplicative inverse
- **Absolute Value (|x|):** Get the absolute value of a number

### 3. Graphing Calculator
- **Interactive Function Plotting:** Visualize mathematical functions
- **Supported Functions:** sin(x), cos(x), tan(x), √x, log₁₀(x), eˣ, x², x³, |x|
- **Customizable Range:** Set X-axis minimum and maximum values
- **Scale Control:** Adjust the Y-axis scale for better visualization
- **Real-time Updates:** Graph updates instantly as parameters change
- **Color-coded Display:** Cyan-colored graphs on dark background for clarity

### 4. Complex Number Calculator
- **Complex Arithmetic:** Add, subtract, multiply, and divide complex numbers
- **Magnitude Calculation:** Calculate the magnitude (modulus) of complex numbers
- **Phase Calculation:** Calculate the phase (argument) in radians
- **Conjugate:** Find the complex conjugate of a number
- **Format:** Input and output in the form: a + bi

### 5. Matrix Calculator
- **Matrix Operations:** Addition, subtraction, and multiplication
- **Matrix Transpose:** Flip a matrix along its diagonal
- **Determinant Calculation:** Calculate the determinant of square matrices
- **Flexible Dimensions:** Support matrices from 1×1 up to 10×10
- **Easy Input:** Space or newline-separated matrix values

### 6. Statistics Calculator
- **Descriptive Statistics:**
  - Mean (average)
  - Median (middle value)
  - Mode (most frequent value)
  - Standard Deviation
  - Variance
  - Sum of all values
  - Count of values
  - Minimum and maximum values

### 7. Unit Converter
- **Length Conversions:** Meters, kilometers, centimeters, millimeters, miles, yards, feet, inches, nanometers
- **Mass Conversions:** Kilograms, grams, milligrams, pounds, ounces, metric tons
- **Time Conversions:** Seconds, milliseconds, microseconds, nanoseconds, minutes, hours, days
- **Real-time Conversion:** Instant conversion between any two units in the same category

### 8. Constants Reference
- **Mathematical Constants:**
  - π (Pi) ≈ 3.14159
  - e (Euler's Number) ≈ 2.71828
  - φ (Golden Ratio) ≈ 1.61803
  - √2, √3
  - ln(2), ln(10), log₂(e), log₁₀(e)

- **Physical Constants:**
  - Planck Constant (h) = 6.626×10⁻³⁴ J·s
  - Avogadro's Number = 6.022×10²³ mol⁻¹
  - Boltzmann Constant (k) = 1.381×10⁻²³ J/K
  - Speed of Light (c) = 299,792,458 m/s
  - Gravitational Constant (G) = 6.674×10⁻¹¹ m³/(kg·s²)

### 9. Calculation History
- **Auto-tracking:** All calculations are automatically recorded
- **Quick Access:** Click any history entry to use its result
- **Timestamp:** See when each calculation was performed
- **Clear History:** Remove all history entries with one click
- **Persistent Display:** History panel shows up to 50 recent calculations

### 10. Keyboard Support
- **Number Keys:** 0-9 for direct number input
- **Decimal Point:** . or , for decimal input
- **Operations:** +, -, *, / for arithmetic
- **Equals:** Enter or = to calculate result
- **Backspace:** Delete the last digit
- **Clear:** Escape or Ctrl+A to clear all
- **Toggle Sign:** Arrow Up to toggle positive/negative

## Design Features

### User Interface
- **Minimalist Dark Precision Theme:** Professional dark background with neon cyan accents
- **Responsive Layout:** Optimized for desktop, tablet, and mobile devices
- **Tab-based Navigation:** Easy switching between different calculator modes
- **Sticky Header:** Quick access to history toggle and branding
- **Sidebar History:** Optional history panel that can be hidden for more space

### Visual Design
- **Monospace Typography:** IBM Plex Mono for display, JetBrains Mono for body
- **Color Scheme:** Deep charcoal background (oklch(0.12 0 0)) with neon cyan accents (oklch(0.65 0.25 200))
- **Subtle Glows:** Accent lines and glowing effects for visual depth
- **Clear Hierarchy:** Different button styles for numbers, operations, functions, and equals
- **Accessibility:** High contrast ratios for readability

## Technical Implementation

### Architecture
- **Frontend Framework:** React 19 with TypeScript
- **Styling:** Tailwind CSS 4 with custom theme variables
- **State Management:** React Hooks (useState, useEffect, useCallback)
- **Routing:** Wouter for client-side routing
- **Charting:** Recharts for function visualization
- **UI Components:** shadcn/ui for consistent design

### Calculator Engine
- **Pure JavaScript/TypeScript:** No external math libraries required
- **Modular Design:** Separate functions for each operation type
- **Precision:** Full floating-point arithmetic with exponential notation for extreme values
- **Error Handling:** Graceful handling of invalid operations (division by zero, invalid domains, etc.)

### Performance
- **Instant Calculations:** All operations complete in milliseconds
- **Smooth Animations:** 120ms button press animations, 300ms mode transitions
- **Efficient Re-renders:** React hooks optimize component updates
- **Responsive Graphs:** Real-time graph updates with 100 data points

## Browser Compatibility
- **Modern Browsers:** Chrome, Firefox, Safari, Edge (latest versions)
- **Mobile Support:** Full functionality on iOS and Android devices
- **Keyboard Support:** Works with physical and on-screen keyboards
- **Accessibility:** WCAG 2.1 Level AA compliant

## Usage Tips

1. **Quick Calculations:** Use keyboard shortcuts for faster input
2. **History Reuse:** Click any history entry to instantly use its result
3. **Angle Mode:** Switch between degrees and radians for trigonometric functions
4. **Graph Exploration:** Adjust X range and scale to explore different function behaviors
5. **Complex Numbers:** Input imaginary parts separately in the Complex tab
6. **Matrix Operations:** Ensure matrix dimensions are compatible (e.g., for multiplication, columns of first matrix must equal rows of second)
7. **Statistics:** Paste comma-separated values directly into the statistics calculator

## Keyboard Shortcuts Reference

| Key | Action |
|-----|--------|
| 0-9 | Input numbers |
| . or , | Decimal point |
| + | Addition |
| - | Subtraction |
| * | Multiplication |
| / | Division |
| Enter or = | Calculate result |
| Backspace | Delete last digit |
| Escape | Clear all |
| Ctrl+A | Clear all |
| Arrow Up | Toggle sign |

## Future Enhancement Ideas

- Equation solver
- Calculus operations (derivatives, integrals)
- Polynomial expansion and factorization
- Vector operations
- Financial calculations
- Programmable functions
- Export results to CSV/PDF
- Dark/Light theme toggle
- Multiple language support
