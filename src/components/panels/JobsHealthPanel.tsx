import React from 'react';

interface Job {
  id: string;
  name: string;
  status: 'running' | 'failed' | 'idle';
  updatedAt: string;
}

interface JobsHealthProps {
  jobs: Job[];
}

const statusColors = {
  running: 'text-brand2',
  failed: 'text-danger',
  idle: 'text-textMuted',
};

const statusBgColors = {
  running: 'bg-brand2/10',
  failed: 'bg-danger/10',
  idle: 'bg-textMuted/10',
};

export const JobsHealthPanel: React.FC<JobsHealthProps> = ({ jobs }) => {
  return (
    <section>
      <div className="section-head compact mb-3">
        <h2 className="text-base font-semibold">Jobs Health</h2>
      </div>
      
      {jobs.length === 0 ? (
        <p className="muted text-sm text-center py-4">Sem jobs registrados.</p>
      ) : (
        <ul className="grid gap-2">
          {jobs.map((job) => (
            <li
              key={job.id}
              className="flex justify-between items-center gap-3 border border-line rounded-md bg-surface2/82 p-3"
            >
              <span className="text-sm flex-1">{job.name}</span>
              <strong className={`text-sm ${statusColors[job.status]} ${statusBgColors[job.status]} px-2 py-1 rounded`}>
                {job.status}
              </strong>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};
