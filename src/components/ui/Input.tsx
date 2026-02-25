import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({
  label,
  error,
  className = '',
  ...props
}) => {
  const baseClasses = 'input-base rounded-md';
  const errorClasses = error ? 'border-danger focus:border-danger focus:ring-danger/30' : '';

  if (props.type === 'textarea') {
    return (
      <div className="field grid gap-1">
        {label && <span className="text-xs font-semibold text-textMuted uppercase tracking-wider">{label}</span>}
        <textarea
          className={`${baseClasses} ${errorClasses} min-h-[88px] resize-y ${className}`}
          {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
        {error && <span className="text-xs text-danger">{error}</span>}
      </div>
    );
  }

  if (('children' in props && props.children)) {
    return (
      <div className="field grid gap-1">
        {label && <span className="text-xs font-semibold text-textMuted uppercase tracking-wider">{label}</span>}
        <select
          className={`${baseClasses} ${errorClasses} ${className}`}
          {...(props as React.SelectHTMLAttributes<HTMLSelectElement>)}
        />
        {error && <span className="text-xs text-danger">{error}</span>}
      </div>
    );
  }

  return (
    <div className="field grid gap-1">
      {label && <span className="text-xs font-semibold text-textMuted uppercase tracking-wider">{label}</span>}
      <input
        className={`${baseClasses} ${errorClasses} ${className}`}
        {...(props as React.InputHTMLAttributes<HTMLInputElement>)}
      />
      {error && <span className="text-xs text-danger">{error}</span>}
    </div>
  );
};
