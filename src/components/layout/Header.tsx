import React from 'react';
import { MetricCard } from '../ui/Metrics';

interface HeaderProps {
  metrics: {
    total: number;
    running: number;
    blocked: number;
    done: number;
  };
  lastSyncAt: string;
}

export const Header: React.FC<HeaderProps> = ({ metrics, lastSyncAt }) => {
  return (
    <header className="panel topbar sticky top-0 z-50 bg-surface/95 backdrop-blur-md border-b border-line">
      <div className="flex justify-between gap-4 flex-wrap p-4 md:p-5">
        <div className="flex-1 min-w-[280px]">
          <p className="eyebrow mb-1">Mission Control Panel</p>
          <h1 className="font-condensed text-2xl md:text-4xl font-semibold tracking-wide mt-1 mb-2">
            Execution Board
          </h1>
          <p className="muted text-sm">
            Kanban, timeline, job health e blockers com rastreabilidade completa.
          </p>
          <p className="muted text-xs mt-1">
            Atualização em tempo real (8s). Última sync: {lastSyncAt || '—'}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 w-full md:w-auto min-w-[280px] md:min-w-[420px]">
          <MetricCard label="Total" value={metrics.total} />
          <MetricCard label="Running" value={metrics.running} variant="running" />
          <MetricCard label="Blocked" value={metrics.blocked} variant="blocked" />
          <MetricCard label="Done" value={metrics.done} variant="done" />
        </div>
      </div>
    </header>
  );
};
