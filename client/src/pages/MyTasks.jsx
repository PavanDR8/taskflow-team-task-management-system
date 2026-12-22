/**
 * My Tasks (Team Member) - the member's own tasks, their progress and overdue warnings.
 */
import { useCallback, useEffect, useState } from 'react';
import PageHeader from '../components/PageHeader';
import Loader from '../components/Loader';
import ErrorBanner from '../components/ErrorBanner';
import EmptyState from '../components/EmptyState';
import TaskList from '../components/TaskList';
import TaskFilters from '../components/TaskFilters';
import ProgressBar from '../components/ProgressBar';
import Icon from '../components/Icon';
import useTasks from '../hooks/useTasks';
import useDebounce from '../hooks/useDebounce';
import useToast from '../hooks/useToast';
import { getDashboardStats } from '../services/dashboardService';
import { updateTaskStatus } from '../services/taskService';
import { getErrorMessage } from '../utils/format';

const EMPTY_FILTERS = { search: '', status: '', priority: '', overdue: '', assignedTo: '' };

export default function MyTasks() {
  const toast = useToast();
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const debouncedSearch = useDebounce(filters.search);
  const { tasks, loading, error, reload } = useTasks({ ...filters, search: debouncedSearch });
  const [stats, setStats] = useState(null);
  const [busyId, setBusyId] = useState(null);

  const loadStats = useCallback(() => getDashboardStats().then(setStats).catch(() => {}), []);
  useEffect(() => { loadStats(); }, [loadStats]);

  const handleStatusChange = async (task, status) => {
    setBusyId(task.id);
    try {
      await updateTaskStatus(task.id, status);
      toast.success('Status updated');
      await Promise.all([reload(), loadStats()]);
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setBusyId(null);
    }
  };

  const hasFilters = Object.values(filters).some(Boolean);

  return (
    <>
      <PageHeader title="My tasks" subtitle="Tasks assigned to you. Update the status as you make progress." />

      {stats && (
        <section className="card progress-card" aria-label="My progress">
          <div>
            <h2>My progress</h2>
            <p className="muted">{stats.completedTasks} of {stats.totalTasks} tasks completed</p>
          </div>
          <div className="progress-wide">
            <ProgressBar value={stats.completionPercentage} label="My completion" />
            <strong>{stats.completionPercentage}%</strong>
          </div>
          <ul className="mini-stats">
            <li><strong>{stats.pendingTasks}</strong> Pending</li>
            <li><strong>{stats.inProgressTasks}</strong> In progress</li>
            <li><strong>{stats.completedTasks}</strong> Completed</li>
            <li className={stats.overdueTasks ? 'mini-overdue' : ''}><strong>{stats.overdueTasks}</strong> Overdue</li>
          </ul>
        </section>
      )}

      {stats?.overdueTasks > 0 && filters.overdue !== 'true' && (
        <div className="banner banner-warning" role="alert">
          <span><Icon name="warning" size={16} /> You have {stats.overdueTasks} overdue {stats.overdueTasks === 1 ? 'task' : 'tasks'}.</span>
          <button type="button" className="btn btn-small btn-ghost" onClick={() => setFilters({ ...EMPTY_FILTERS, overdue: 'true' })}>Show overdue</button>
        </div>
      )}

      <TaskFilters filters={filters} onChange={setFilters} />

      <ErrorBanner message={error} onRetry={reload} />
      {loading ? (
        <Loader label="Loading your tasks..." />
      ) : tasks.length === 0 && !error ? (
        <EmptyState title={hasFilters ? 'No tasks match these filters' : 'Nothing assigned to you yet'}
          message={hasFilters ? 'Try clearing a filter.' : 'When your manager assigns you a task it will appear here.'} />
      ) : (
        <TaskList tasks={tasks} onStatusChange={handleStatusChange} busyId={busyId} />
      )}
    </>
  );
}
