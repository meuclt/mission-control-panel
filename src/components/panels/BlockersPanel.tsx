import React from 'react';

interface Blocker {
  taskId: string;
  title: string;
  responsible: string;
  blocker?: {
    owner: string;
    impact: string;
    action: string;
  };
  runId?: string;
  sessionId?: string;
}

interface BlockersPanelProps {
  blockers: Blocker[];
}

export const BlockersPanel: React.FC<BlockersPanelProps> = ({ blockers }) => {
  return (
    <section>
      <div className="section-head compact mb-3">
        <h2 className="text-base font-semibold">Blockers</h2>
      </div>
      
      {blockers.length === 0 ? (
        <p className="muted text-sm text-center py-4">Sem blockers.</p>
      ) : (
        <ul className="grid gap-3">
          {blockers.map((blocker) => (
            <li
              key={blocker.taskId}
              className="border border-blocked/50 rounded-md bg-blocked/5 p-3"
            >
              <strong className="text-sm">{blocker.title}</strong>
              <p className="text-xs text-blocked mt-1">
                {blocker.blocker?.owner || blocker.responsible} •{' '}
                {blocker.blocker?.impact || 'impacto não informado'}
              </p>
              <p className="text-textTrace text-xs mt-1">
                {blocker.blocker?.action || 'ação pendente'}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};
