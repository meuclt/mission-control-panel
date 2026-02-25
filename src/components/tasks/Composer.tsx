import React from 'react';
import { Card } from '../ui/Card';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import type { TaskStatus, ExecutionStatus, Priority } from '../filters/TaskFilters';

interface ComposerProps {
  composer: {
    title: string;
    description: string;
    project: string;
    responsible: string;
    priority: Priority;
    status: TaskStatus;
    executionStatus: ExecutionStatus;
    dueDate: string;
    runId: string;
    sessionId: string;
    workdir: string;
    evidence: string;
    blockerOwner: string;
    blockerImpact: string;
    blockerAction: string;
  };
  onChange: (updates: Partial<ComposerProps['composer']>) => void;
  onSubmit: () => void;
}

export const Composer: React.FC<ComposerProps> = ({ composer, onChange, onSubmit }) => {
  const updateField = (field: keyof ComposerProps['composer'], value: string) => {
    onChange({ [field]: value });
  };

  return (
    <Card className="composer p-4">
      <div className="mb-4">
        <h2 className="text-lg font-semibold mb-1">Novo Card</h2>
        <p className="muted text-sm">
          Crie tarefas com contexto de execução e trilha operacional.
        </p>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); onSubmit(); }} className="grid gap-4">
        <Input
          label="Título"
          value={composer.title}
          onChange={(e) => updateField('title', e.target.value)}
          placeholder="Título"
          required
        />

        <Input
          label="Descrição"
          type="textarea"
          value={composer.description}
          onChange={(e) => updateField('description', e.target.value)}
          placeholder="Descrição"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Responsável"
            value={composer.responsible}
            onChange={(e) => updateField('responsible', e.target.value)}
            placeholder="Responsável"
            required
          />
          <Input
            label="Projeto"
            value={composer.project}
            onChange={(e) => updateField('project', e.target.value)}
            placeholder="Projeto"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="field grid gap-1">
            <label className="text-xs font-semibold text-textMuted uppercase tracking-wider">
              Prioridade
            </label>
            <select
              className="input-base rounded-md"
              value={composer.priority}
              onChange={(e) => updateField('priority', e.target.value as Priority)}
            >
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
              value={composer.status}
              onChange={(e) => updateField('status', e.target.value as TaskStatus)}
            >
              <option value="backlog">Backlog</option>
              <option value="doing">Doing</option>
              <option value="review">Review</option>
              <option value="done">Done</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="field grid gap-1">
            <label className="text-xs font-semibold text-textMuted uppercase tracking-wider">
              Execução
            </label>
            <select
              className="input-base rounded-md"
              value={composer.executionStatus}
              onChange={(e) => updateField('executionStatus', e.target.value as ExecutionStatus)}
            >
              <option value="running">Running</option>
              <option value="done">Done</option>
              <option value="failed">Failed</option>
              <option value="blocked">Blocked</option>
            </select>
          </div>

          <Input
            label="Due Date"
            type="date"
            value={composer.dueDate}
            onChange={(e) => updateField('dueDate', e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="runId"
            value={composer.runId}
            onChange={(e) => updateField('runId', e.target.value)}
            placeholder="runId"
          />
          <Input
            label="sessionId"
            value={composer.sessionId}
            onChange={(e) => updateField('sessionId', e.target.value)}
            placeholder="sessionId"
          />
        </div>

        <Input
          label="workdir"
          value={composer.workdir}
          onChange={(e) => updateField('workdir', e.target.value)}
          placeholder="workdir"
        />

        <Input
          label="Evidências"
          type="textarea"
          value={composer.evidence}
          onChange={(e) => updateField('evidence', e.target.value)}
          placeholder="Evidências (comandos, outputs, links)"
        />

        {composer.executionStatus === 'blocked' && (
          <div className="grid gap-3 p-4 border border-blocked/50 rounded-md bg-blocked/5">
            <h4 className="text-sm font-semibold text-blocked mb-2">Blocker Details</h4>
            <Input
              label="Owner do Blocker"
              value={composer.blockerOwner}
              onChange={(e) => updateField('blockerOwner', e.target.value)}
              placeholder="Owner do blocker"
            />
            <Input
              label="Impacto"
              value={composer.blockerImpact}
              onChange={(e) => updateField('blockerImpact', e.target.value)}
              placeholder="Impacto"
            />
            <Input
              label="Ação Necessária"
              value={composer.blockerAction}
              onChange={(e) => updateField('blockerAction', e.target.value)}
              placeholder="Ação necessária"
            />
          </div>
        )}

        <Button type="submit" variant="primary" className="w-full">
          Criar Tarefa
        </Button>
      </form>
    </Card>
  );
};
