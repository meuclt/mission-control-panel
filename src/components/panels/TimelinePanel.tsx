import React from 'react';

interface Activity {
  id: string;
  agent: string;
  message: string;
  level: 'info' | 'warning' | 'error';
  createdAt: string;
}

interface TimelineProps {
  activities: Activity[];
}

const levelColors = {
  info: 'text-brand2',
  warning: 'text-blocked',
  error: 'text-danger',
};

export const TimelinePanel: React.FC<TimelineProps> = ({ activities }) => {
  const displayActivities = activities.slice(0, 10);

  return (
    <section>
      <div className="section-head compact mb-3">
        <h2 className="text-base font-semibold">Timeline</h2>
      </div>
      
      {displayActivities.length === 0 ? (
        <p className="muted text-sm text-center py-4">Sem atividade recente.</p>
      ) : (
        <ul className="grid gap-3">
          {displayActivities.map((activity) => (
            <li
              key={activity.id}
              className="border border-line rounded-md bg-surface2/82 p-3"
            >
              <strong className="text-sm">{activity.agent}</strong>
              <p className={`text-xs ${levelColors[activity.level]} mt-1`}>
                {activity.message}
              </p>
              <p className="text-textTrace text-xs mt-1">
                {new Date(activity.createdAt).toLocaleString('pt-BR')}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};
