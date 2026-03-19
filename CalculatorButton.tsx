import React from 'react';
import { Button } from '@/components/ui/button';

interface CalculatorButtonProps {
  onClick: () => void;
  children: React.ReactNode;
  variant?: 'number' | 'operation' | 'function' | 'equals' | 'clear';
  className?: string;
  disabled?: boolean;
}

export default function CalculatorButton({
  onClick,
  children,
  variant = 'number',
  className = '',
  disabled = false,
}: CalculatorButtonProps) {
  const baseStyles =
    'h-14 text-lg font-body font-semibold rounded-md transition-all duration-150 active:scale-95';

  const variantStyles = {
    number:
      'bg-secondary hover:bg-secondary/80 text-foreground border border-border hover:border-accent/50',
    operation:
      'bg-accent/20 hover:bg-accent/30 text-accent border border-accent/30 hover:border-accent/60',
    function:
      'bg-muted hover:bg-muted/80 text-foreground border border-border hover:border-accent/30',
    equals: 'bg-accent hover:bg-accent/90 text-accent-foreground border border-accent/50 hover:border-accent',
    clear: 'bg-destructive/20 hover:bg-destructive/30 text-destructive border border-destructive/30',
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variantStyles[variant]} ${className} disabled:opacity-50 disabled:cursor-not-allowed`}
    >
      {children}
    </button>
  );
}
