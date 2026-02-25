import React from 'react';

interface FooterProps {
  version?: string;
}

export const Footer: React.FC<FooterProps> = ({ version = '1.0.0' }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-8 border-t border-line bg-surface/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm">
          {/* Left: Brand */}
          <div>
            <p className="font-condensed text-lg font-bold text-text mb-1">
              Mission Control
            </p>
            <p className="muted text-xs">
              Operations console para gestão de execução e blockers.
            </p>
          </div>

          {/* Center: Quick Links */}
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-textMuted">
            <a href="#" className="hover:text-accent transition-colors">
              Documentação
            </a>
            <a href="#" className="hover:text-accent transition-colors">
              API Status
            </a>
            <a href="#" className="hover:text-accent transition-colors">
              Suporte
            </a>
            <a href="#" className="hover:text-accent transition-colors">
              Changelog
            </a>
          </nav>

          {/* Right: Copyright */}
          <div className="text-textMuted text-xs flex flex-col gap-1">
            <p>© {currentYear} Mission Control Panel</p>
            <p>v{version} • Built with React + Tailwind CSS</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
