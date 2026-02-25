import React from 'react';
import { Card } from '../ui/Card';
import { TaskCard, type Task } from './TaskCard';
import type { TaskStatus } from '../filters/TaskFilters';

interface KanbanBoardProps {
  tasks: Task[];
  onStatusChange: (task: Task, newStatus: TaskStatus) => void;
  onExecute: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

const columns: { key: TaskStatus; label: string }[] = [
  { key: 'backlog', label: 'Backlog' },
  { key: 'doing', label: 'Doing' },
  { key: 'review', label: 'Review' },
  { key: 'done', label: 'Done' },
];

export const KanbanBoard: React.FC<KanbanBoardProps> = ({
  tasks,
  onStatusChange,
  onExecute,
  onEdit,
  onDelete,
}) => {
  return (
    <Card className="kanban-card p-4">
      <div className="mb-4">
        <h2 className="text-lg font-semibold mb-1">Kanban</h2>
        <p className="muted text-sm">
          Fluxo operacional entre Backlog, Doing, Review e Done.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 overflow-x-auto pb-1">
        {columns.map((col) => {
          const items = tasks.filter((task) => task.status === col.key);

          return (
            <div
              key={col.key}
              className="column border border-line rounded-md bg-gradient-to-b from-surface2/95 to-surface2/82 p-3 min-h-[330px]"
            >
              <h3 className="flex justify-between items-center text-sm font-semibold uppercase tracking-wide mb-3">
                {col.label}
                <span className="px-2 py-0.5 rounded-full bg-[rgba(36,61,89,0.58)] border border-[#325175] text-[#c9e0ff] text-xs">
                  {items.length}
                </span>
              </h3>

              {items.length === 0 ? (
                <p className="muted text-xs text-center py-8">Sem cards.</p>
              ) : null}

              <div className="grid gap-3">
                {items.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    currentColumn={col.key}
                    onStatusChange={onStatusChange}
                    onExecute={onExecute}
                    onEdit={onEdit}
                    onDelete={onDelete}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
};
