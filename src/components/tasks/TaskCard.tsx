import React from 'react';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';
import type { TaskStatus, Priority } from '../filters/TaskFilters';

export type { TaskStatus };
export type ExecutionStatus = 'running' | 'done' | 'failed' | 'blocked';

export interface Task {
  id: string;
  title: string;
  description?: string;
  project?: string;
  responsible: string;
  priority: Priority;
  dueDate?: string;
  status: TaskStatus;
  executionStatus: ExecutionStatus;
  runId?: string;
  sessionId?: string;
  workdir?: string;
  evidence?: string;
  blocker?: { owner: string; impact: string; action: string };
}

interface TaskCardProps {
  task: Task;
  currentColumn: TaskStatus;
  onStatusChange: (task: Task, newStatus: TaskStatus) => void;
  onExecute: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

const priorityLabel: Record<Priority, string> = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
};

const executionColors: Record<ExecutionStatus, string> = {
  running: 'text-brand2',
  done: 'text-ok',
  failed: 'text-danger',
  blocked: 'text-blocked',
};

export const TaskCard: React.FC<TaskCardProps> = ({
  task,
  currentColumn,
  onStatusChange,
  onExecute,
  onEdit,
  onDelete,
}) => {
  const handleQuickMove = (newStatus: TaskStatus) => {
    if (newStatus !== currentColumn) {
      onStatusChange(task, newStatus);
    }
  };

  return (
    <Card
      padding="sm"
      className="task-card group hover:border-lineHi transition-all duration-200"
      hover
    >
      <div className="grid gap-2">
        <p className="font-bold text-sm">{task.title}</p>
        
        {task.description && (
          <p className="muted text-xs">{task.description}</p>
        )}

        <p className="text-[#c5d8f3] text-xs">
          {task.responsible} • {priorityLabel[task.priority]} •{' '}
          <span className={executionColors[task.executionStatus]}>
            {task.executionStatus}
          </span>
        </p>

        <div className="text-textTrace text-xs font-mono space-y-0.5">
          <p>runId: {task.runId || '-'}</p>
          <p>sessionId: {task.sessionId || '-'}</p>
          {task.workdir && <p>workdir: {task.workdir}</p>}
          {task.evidence && <p>evidence: {task.evidence}</p>}
        </div>

        <div className="flex flex-wrap gap-2 mt-2">
          {currentColumn !== 'backlog' && (
            <Button size="sm" onClick={() => handleQuickMove('backlog')}>
              Backlog
            </Button>
          )}
          {currentColumn !== 'doing' && (
            <Button size="sm" onClick={() => handleQuickMove('doing')}>
              Doing
            </Button>
          )}
          {currentColumn !== 'review' && (
            <Button size="sm" onClick={() => handleQuickMove('review')}>
              Review
            </Button>
          )}
          {currentColumn !== 'done' && (
            <Button size="sm" onClick={() => handleQuickMove('done')}>
              Done
            </Button>
          )}
          <Button size="sm" onClick={() => onExecute(task)}>
            Executar
          </Button>
          <Button size="sm" onClick={() => onEdit(task)}>
            Editar
          </Button>
          <Button size="sm" variant="danger" onClick={() => onDelete(task)}>
            Excluir
          </Button>
        </div>
      </div>
    </Card>
  );
};
