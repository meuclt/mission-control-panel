import React from 'react';
import { Card } from '../ui/Card';
import { TeamStatusPanel } from './TeamStatusPanel';
import { TimelinePanel } from './TimelinePanel';
import { JobsHealthPanel } from './JobsHealthPanel';
import { BlockersPanel } from './BlockersPanel';

interface TeamStatus {
  agent: string;
  status: 'running' | 'done' | 'failed' | 'blocked';
  taskTitle: string;
  runId?: string;
  sessionId?: string;
  updatedAt: string;
}

interface Activity {
  id: string;
  agent: string;
  message: string;
  level: 'info' | 'warning' | 'error';
  createdAt: string;
}

interface Job {
  id: string;
  name: string;
  status: 'running' | 'failed' | 'idle';
  updatedAt: string;
}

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

interface SidePanelsProps {
  team: TeamStatus[];
  activities: Activity[];
  jobs: Job[];
  blockers: Blocker[];
}

export const SidePanels: React.FC<SidePanelsProps> = ({
  team,
  activities,
  jobs,
  blockers,
}) => {
  return (
    <Card className="side-card p-4 grid gap-4">
      <TeamStatusPanel team={team} />
      <TimelinePanel activities={activities} />
      <JobsHealthPanel jobs={jobs} />
      <BlockersPanel blockers={blockers} />
    </Card>
  );
};
