import { useCallback, useEffect, useMemo, useState } from 'react';
import axios from 'axios';
import { Shell } from './components/layout/Shell';
import { Ambient } from './components/layout/Ambient';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { LoginShell } from './components/auth/LoginShell';
import { TaskFilters, type TaskStatus } from './components/filters/TaskFilters';
import { Composer } from './components/tasks/Composer';
import { KanbanBoard } from './components/tasks/KanbanBoard';
import { SidePanels } from './components/panels/SidePanels';
import type { Task } from './components/tasks/TaskCard';

type ExecutionStatus = 'running' | 'done' | 'failed' | 'blocked';
type Priority = 'low' | 'medium' | 'high';

type Activity = { id: string; agent: string; message: string; level: 'info' | 'warning' | 'error'; createdAt: string };
type Job = { id: string; name: string; status: 'running' | 'failed' | 'idle'; updatedAt: string };
type Blocker = { taskId: string; title: string; responsible: string; blocker?: { owner: string; impact: string; action: string }; runId?: string; sessionId?: string };
type TeamStatus = { agent: string; status: ExecutionStatus; taskTitle: string; runId?: string; sessionId?: string; updatedAt: string };

const API = import.meta.env.VITE_API_BASE_URL || 'https://mvp-brewledger-api.onrender.com/mc/v1';

export default function App() {
  const [token, setToken] = useState<string>(() => localStorage.getItem('mc-token') || '');
  const [username] = useState('admin');
  const [password] = useState('mission123');

  const [tasks, setTasks] = useState<Task[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [blockers, setBlockers] = useState<Blocker[]>([]);
  const [team, setTeam] = useState<TeamStatus[]>([]);
  const [lastSyncAt, setLastSyncAt] = useState('');

  const [q, setQ] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [executionFilter, setExecutionFilter] = useState('');
  const [agentFilter, setAgentFilter] = useState('');
  const [projectFilter, setProjectFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [composer, setComposer] = useState({
    title: '', description: '', project: '', responsible: '', priority: 'medium' as Priority,
    status: 'backlog' as TaskStatus, executionStatus: 'running' as ExecutionStatus,
    dueDate: '', runId: '', sessionId: '', workdir: '', evidence: '',
    blockerOwner: '', blockerImpact: '', blockerAction: '',
  });

  const client = useMemo(() => axios.create({ baseURL: API, headers: { 'x-mission-token': token } }), [token]);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [t, a, j, b, ts] = await Promise.all([
        client.get('/tasks', {
          params: {
            q: q || undefined,
            status: statusFilter || undefined,
            executionStatus: executionFilter || undefined,
            responsible: agentFilter || undefined,
            project: projectFilter || undefined,
            priority: priorityFilter || undefined,
          },
        }),
        client.get('/agents/activity'),
        client.get('/jobs/health'),
        client.get('/blockers'),
        client.get('/team/status'),
      ]);
      setTasks(t.data.tasks || []);
      setActivities(a.data.activities || []);
      setJobs(j.data.jobs || []);
      setBlockers(b.data.blockers || []);
      setTeam(ts.data.team || []);
      setLastSyncAt(new Date().toLocaleTimeString('pt-BR'));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erro ao carregar painel');
    } finally {
      setLoading(false);
    }
  }, [agentFilter, client, executionFilter, priorityFilter, projectFilter, q, statusFilter]);

  useEffect(() => {
    if (!token) return;
    void fetchAll();

    const id = window.setInterval(() => {
      void fetchAll();
    }, 8000);

    return () => window.clearInterval(id);
  }, [token, fetchAll]);

  const login = async () => {
    setError('');
    try {
      const res = await axios.post(`${API}/auth/login`, { username, password });
      localStorage.setItem('mc-token', res.data.token);
      setToken(res.data.token);
    } catch {
      setError('Credenciais inválidas');
    }
  };

  const createTask = async () => {
    if (!composer.title.trim() || !composer.responsible.trim()) {
      setError('Título e responsável são obrigatórios.');
      return;
    }

    await client.post('/tasks', {
      title: composer.title,
      description: composer.description || undefined,
      project: composer.project || undefined,
      responsible: composer.responsible,
      priority: composer.priority,
      status: composer.status,
      executionStatus: composer.executionStatus,
      dueDate: composer.dueDate || undefined,
      runId: composer.runId || undefined,
      sessionId: composer.sessionId || undefined,
      workdir: composer.workdir || undefined,
      evidence: composer.evidence || undefined,
      blocker:
        composer.executionStatus === 'blocked'
          ? { owner: composer.blockerOwner, impact: composer.blockerImpact, action: composer.blockerAction }
          : undefined,
    });

    setComposer({
      title: '',
      description: '',
      project: '',
      responsible: '',
      priority: 'medium',
      status: 'backlog',
      executionStatus: 'running',
      dueDate: '',
      runId: '',
      sessionId: '',
      workdir: '',
      evidence: '',
      blockerOwner: '',
      blockerImpact: '',
      blockerAction: '',
    });

    setSuccess('Tarefa criada com sucesso.');
    await fetchAll();
  };

  const patchTask = async (task: Task, newStatus: TaskStatus) => {
    await client.patch(`/tasks/${task.id}`, { status: newStatus });
    setSuccess('Tarefa atualizada.');
    await fetchAll();
  };

  const executeTask = async (task: Task) => {
    await client.post(`/tasks/${task.id}/execute`, {
      runId: task.runId || `run-${Date.now()}`,
      sessionId: task.sessionId || 'agent:o-codador:main',
      workdir: task.workdir || '/root/.openclaw/projects/mission-control-panel/web',
    });
    setSuccess('Execução iniciada.');
    await fetchAll();
  };

  const quickEditTask = async (task: Task) => {
    const nextTitle = window.prompt('Novo título da tarefa:', task.title);
    if (!nextTitle) return;
    await client.patch(`/tasks/${task.id}`, { title: nextTitle });
    setSuccess('Tarefa editada.');
    await fetchAll();
  };

  const removeTask = async (task: Task) => {
    const confirmed = window.confirm(`Remover tarefa "${task.title}"?`);
    if (!confirmed) return;
    await client.delete(`/tasks/${task.id}`);
    setSuccess('Tarefa removida.');
    await fetchAll();
  };

  const metrics = {
    total: tasks.length,
    running: tasks.filter((task) => task.executionStatus === 'running').length,
    blocked: tasks.filter((task) => task.executionStatus === 'blocked').length,
    done: tasks.filter((task) => task.executionStatus === 'done').length,
  };

  if (!token) {
    return <LoginShell onLogin={login} error={error} />;
  }

  return (
    <>
      <Ambient />
      <Shell>
        <Header metrics={metrics} lastSyncAt={lastSyncAt} />

        <TaskFilters
          q={q}
          statusFilter={statusFilter}
          executionFilter={executionFilter}
          agentFilter={agentFilter}
          projectFilter={projectFilter}
          priorityFilter={priorityFilter}
          onQChange={setQ}
          onStatusChange={setStatusFilter}
          onExecutionChange={setExecutionFilter}
          onAgentChange={setAgentFilter}
          onProjectChange={setProjectFilter}
          onPriorityChange={setPriorityFilter}
          onRefresh={fetchAll}
          loading={loading}
        />

        {/* Feedback Messages */}
        <div className="grid gap-2" aria-live="polite">
          {loading ? <p className="feedback">Carregando dados...</p> : null}
          {error ? <p className="feedback feedback-error">{error}</p> : null}
          {success ? <p className="feedback feedback-ok">{success}</p> : null}
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[340px_minmax(0,1fr)_340px] gap-3 items-start">
          <Composer
            composer={composer}
            onChange={(updates) => setComposer((prev) => ({ ...prev, ...updates }))}
            onSubmit={createTask}
          />

          <KanbanBoard
            tasks={tasks}
            onStatusChange={patchTask}
            onExecute={executeTask}
            onEdit={quickEditTask}
            onDelete={removeTask}
          />

          <SidePanels
            team={team}
            activities={activities}
            jobs={jobs}
            blockers={blockers}
          />
        </div>

        <Footer version="1.0.0" />
      </Shell>
    </>
  );
}
