import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import ProgressBar from '../components/ProgressBar';
import Loader from '../components/Loader';
import ErrorBanner from '../components/ErrorBanner';
import EmptyState from '../components/EmptyState';
import { OverdueBadge, PriorityBadge, StatusBadge } from '../components/Badges';
import useAuth from '../hooks/useAuth';
import { getDashboardStats } from '../services/dashboardService';
import { PRIORITIES } from '../utils/constants';
import { formatDate, getErrorMessage } from '../utils/format';

// Circular completion indicator drawn with SVG.
function CompletionRing({ percent }) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  return (
    <div className="ring" role="img" aria-label={`${percent} percent of tasks completed`}>
      <svg width="140" height="140" viewBox="0 0 140 140">
        <circle cx="70" cy="70" r={radius} className="ring-track" />
        <circle cx="70" cy="70" r={radius} className="ring-value" strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - percent / 100)} transform="rotate(-90 70 70)" />
      </svg>
      <span className="ring-text">{percent}%</span>
    </div>
  );
}

export default function Dashboard() {
  const { user, isAdmin } = useAuth();
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setError('');
    try {
      setStats(await getDashboardStats());
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  if (error) return <ErrorBanner message={error} onRetry={load} />;
  if (!stats) return <Loader label="Loading dashboard..." />;

  const maxPriority = Math.max(1, ...Object.values(stats.priorityBreakdown));

  return (
    <>
      <PageHeader
        title={`Hello, ${user.fullName.split(' ')[0]}`}
        subtitle={isAdmin ? 'Here is how the whole team is doing.' : 'Here is how your own tasks are going.'}
        actions={<Link className="btn btn-primary" to={isAdmin ? '/tasks' : '/my-tasks'}>{isAdmin ? 'Manage tasks' : 'Open my tasks'}</Link>}
      />

      <section className="stat-grid" aria-label="Task statistics">
        <StatCard label="Total tasks" value={stats.totalTasks} />
        <StatCard label="Pending" value={stats.pendingTasks} tone="pending" />
        <StatCard label="In progress" value={stats.inProgressTasks} tone="progress" />
        <StatCard label="Completed" value={stats.completedTasks} tone="done" />
        <StatCard label="Overdue" value={stats.overdueTasks} tone="overdue" note={stats.overdueTasks > 0 ? 'Needs attention' : 'All on time'} />
      </section>

      <section className="grid-2">
        <div className="card">
          <h2>Overall completion</h2>
          <div className="completion">
            <CompletionRing percent={stats.completionPercentage} />
            <p className="muted">
              {stats.completedTasks} of {stats.totalTasks} tasks are completed.
            </p>
          </div>
        </div>

        <div className="card">
          <h2>Tasks by priority</h2>
          <ul className="bar-list">
            {[...PRIORITIES].reverse().map((p) => (
              <li key={p.value}>
                <span className="bar-label"><PriorityBadge priority={p.value} /></span>
                <ProgressBar value={(stats.priorityBreakdown[p.value] / maxPriority) * 100} label={`${p.label} priority tasks`} />
                <span className="bar-count">{stats.priorityBreakdown[p.value]}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="card">
        <h2>Recent tasks</h2>
        {stats.recentTasks.length === 0 ? (
          <EmptyState title="No tasks yet" message={isAdmin ? 'Create your first task from the All Tasks page.' : 'Tasks assigned to you will show up here.'} />
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr><th>Task</th><th>Assigned to</th><th>Due</th><th>Priority</th><th>Status</th></tr>
              </thead>
              <tbody>
                {stats.recentTasks.map((t) => (
                  <tr key={t.id}>
                    <td data-label="Task"><strong>{t.title}</strong></td>
                    <td data-label="Assigned to">{t.assignee ? t.assignee.fullName : 'Unassigned'}</td>
                    <td data-label="Due"><span className={t.isOverdue ? 'due-overdue' : ''}>{formatDate(t.dueDate)}</span> {t.isOverdue && <OverdueBadge />}</td>
                    <td data-label="Priority"><PriorityBadge priority={t.priority} /></td>
                    <td data-label="Status"><StatusBadge status={t.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {isAdmin && (
        <section className="card">
          <h2>Team task statistics</h2>
          {stats.teamStats.length === 0 ? (
            <EmptyState title="No team members yet" message="Team members appear here after they register." />
          ) : (
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr><th>Member</th><th>Total</th><th>Pending</th><th>In progress</th><th>Completed</th><th>Overdue</th><th>Completion</th></tr>
                </thead>
                <tbody>
                  {stats.teamStats.map((m) => (
                    <tr key={m.userId}>
                      <td data-label="Member"><strong>{m.fullName}</strong><br /><span className="muted">{m.email}</span></td>
                      <td data-label="Total">{m.total}</td>
                      <td data-label="Pending">{m.pending}</td>
                      <td data-label="In progress">{m.inProgress}</td>
                      <td data-label="Completed">{m.completed}</td>
                      <td data-label="Overdue" className={m.overdue > 0 ? 'due-overdue' : ''}>{m.overdue}</td>
                      <td data-label="Completion" className="cell-progress">
                        <ProgressBar value={m.completionPercentage} label={`${m.fullName} completion`} />
                        <span>{m.completionPercentage}%</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      )}
    </>
  );
}
