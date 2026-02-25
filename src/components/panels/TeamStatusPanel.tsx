import React from 'react';

interface TeamStatus {
  agent: string;
  status: 'running' | 'done' | 'failed' | 'blocked';
  taskTitle: string;
  runId?: string;
  sessionId?: string;
  updatedAt: string;
}

interface TeamStatusProps {
  team: TeamStatus[];
}

const statusColors = {
  running: 'text-brand2',
  done: 'text-ok',
  failed: 'text-danger',
  blocked: 'text-blocked',
};

export const TeamStatusPanel: React.FC<TeamStatusProps> = ({ team }) => {
  return (
    <section>
      <div className="section-head compact mb-3">
        <h2 className="text-base font-semibold">Status do Time</h2>
      </div>
      
      {team.length === 0 ? (
        <p className="muted text-sm text-center py-4">Sem status do time.</p>
      ) : (
        <ul className="grid gap-3">
          {team.map((member) => (
            <li
              key={member.agent}
              className="border border-line rounded-md bg-surface2/82 p-3"
            >
              <strong className="text-sm">{member.agent}</strong>
              <p className={`text-xs ${statusColors[member.status]} mt-1`}>
                {member.status} • {member.taskTitle}
              </p>
              <p className="text-textTrace text-xs font-mono mt-1">
                runId: {member.runId || '-'} | sessionId: {member.sessionId || '-'}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};
