import React from 'react';

interface ShellProps {
  children: React.ReactNode;
  className?: string;
}

export const Shell: React.FC<ShellProps> = ({ children, className = '' }) => {
  return (
    <main className={`max-w-[1680px] mx-auto p-4 grid gap-3 ${className}`}>
      {children}
    </main>
  );
};
