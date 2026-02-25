import React from 'react';
import { Input } from '../ui/Input';
import { Card } from '../ui/Card';

export type TaskStatus = 'backlog' | 'doing' | 'review' | 'done';
export type ExecutionStatus = 'running' | 'done' | 'failed' | 'blocked';
export type Priority = 'low' | 'medium' | 'high';

interface TaskFiltersProps {
  q: string;
  statusFilter: string;
  executionFilter: string;
  agentFilter: string;
  projectFilter: string;
  priorityFilter: string;
  onQChange: (value: string) => void;
  onStatusChange: (value: string) => void;
  onExecutionChange: (value: string) => void;
  onAgentChange: (value: string) => void;
  onProjectChange: (value: string) => void;
  onPriorityChange: (value: string) => void;
  onRefresh: () => void;
  loading?: boolean;
}

export const TaskFilters: React.FC<TaskFiltersProps> = ({
  q,
  statusFilter,
  executionFilter,
  agentFilter,
  projectFilter,
  priorityFilter,
  onQChange,
  onStatusChange,
  onExecutionChange,
  onAgentChange,
  onProjectChange,
  onPriorityChange,
  onRefresh,
  loading = false,
}) => {
  return (
    <Card className="p-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-7 gap-3">
        <Input
          label="Busca"
          value={q}
          onChange={(e) => onQChange(e.target.value)}
          placeholder="Buscar tarefa / runId"
        />

        <Input
          label="Agente"
          value={agentFilter}
          onChange={(e) => onAgentChange(e.target.value)}
          placeholder="Agente"
        />

        <Input
          label="Projeto"
          value={projectFilter}
          onChange={(e) => onProjectChange(e.target.value)}
          placeholder="Projeto"
        />

        <div className="field grid gap-1">
          <label className="text-xs font-semibold text-textMuted uppercase tracking-wider">
            Prioridade
          </label>
          <select
            className="input-base rounded-md"
            value={priorityFilter}
            onChange={(e) => onPriorityChange(e.target.value)}
          >
            <option value="">Todas</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div className="field grid gap-1">
          <label className="text-xs font-semibold text-textMuted uppercase tracking-wider">
            Status
          </label>
          <select
            className="input-base rounded-md"
            value={statusFilter}
            onChange={(e) => onStatusChange(e.target.value)}
          >
            <option value="">Todos</option>
            <option value="backlog">Backlog</option>
            <option value="doing">Doing</option>
            <option value="review">Review</option>
            <option value="done">Done</option>
          </select>
        </div>

        <div className="field grid gap-1">
          <label className="text-xs font-semibold text-textMuted uppercase tracking-wider">
            Execução
          </label>
          <select
            className="input-base rounded-md"
            value={executionFilter}
            onChange={(e) => onExecutionChange(e.target.value)}
          >
            <option value="">Todas</option>
            <option value="running">Running</option>
            <option value="done">Done</option>
            <option value="failed">Failed</option>
            <option value="blocked">Blocked</option>
          </select>
        </div>

        <div className="field grid gap-1">
          <label className="text-xs font-semibold text-textMuted uppercase tracking-wider">
            Ações
          </label>
          <button
            onClick={onRefresh}
            disabled={loading}
            className="btn btn-primary w-full"
          >
            {loading ? 'Atualizando...' : 'Atualizar'}
          </button>
        </div>
      </div>
    </Card>
  );
};
