import React from 'react';

interface MetricCardProps {
  label: string;
  value: number | string;
  variant?: 'default' | 'running' | 'blocked' | 'done' | 'danger';
  className?: string;
}

export const MetricCard: React.FC<MetricCardProps> = ({
  label,
  value,
  variant = 'default',
  className = '',
}) => {
  const variantClasses = {
    default: 'border-line',
    running: 'border-brand2/50 bg-brand2/5',
    blocked: 'border-blocked/50 bg-blocked/5',
    done: 'border-ok/50 bg-ok/5',
    danger: 'border-danger/50 bg-danger/5',
  };

  return (
    <article
      className={`bg-gradient-to-br from-surface2/90 to-surface/75 border rounded-md p-2.5 ${variantClasses[variant]} ${className}`}
    >
      <span className="block text-textMuted text-xs">{label}</span>
      <strong className="text-xl font-bold">{value}</strong>
    </article>
  );
};
