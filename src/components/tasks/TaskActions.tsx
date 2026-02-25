import React from 'react';
import type { Task, TaskStatus } from './TaskCard';

interface TaskActionsProps {
  task: Task;
  currentColumn: TaskStatus;
  onStatusChange: (task: Task, newStatus: TaskStatus) => void;
  onExecute: (task: Task) => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

export const TaskActions: React.FC<TaskActionsProps> = ({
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
    <div className="flex flex-wrap gap-2 mt-2">
      {currentColumn !== 'backlog' && (
        <button
          onClick={() => handleQuickMove('backlog')}
          className="btn btn-ghost text-xs px-3 py-1.5"
        >
          Backlog
        </button>
      )}
      {currentColumn !== 'doing' && (
        <button
          onClick={() => handleQuickMove('doing')}
          className="btn btn-ghost text-xs px-3 py-1.5"
        >
          Doing
        </button>
      )}
      {currentColumn !== 'review' && (
        <button
          onClick={() => handleQuickMove('review')}
          className="btn btn-ghost text-xs px-3 py-1.5"
        >
          Review
        </button>
      )}
      {currentColumn !== 'done' && (
        <button
          onClick={() => handleQuickMove('done')}
          className="btn btn-ghost text-xs px-3 py-1.5"
        >
          Done
        </button>
      )}
      <button
        onClick={() => onExecute(task)}
        className="btn btn-ghost text-xs px-3 py-1.5"
      >
        Executar
      </button>
      <button
        onClick={() => onEdit(task)}
        className="btn btn-ghost text-xs px-3 py-1.5"
      >
        Editar
      </button>
      <button
        onClick={() => onDelete(task)}
        className="btn btn-ghost text-xs px-3 py-1.5 text-danger hover:bg-danger/10"
      >
        Excluir
      </button>
    </div>
  );
};
