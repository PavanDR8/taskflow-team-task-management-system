/** Team Members (Admin only) - everyone registered, with their task numbers. */
import { useCallback, useEffect, useState } from 'react';
import PageHeader from '../components/PageHeader';
import Loader from '../components/Loader';
import ErrorBanner from '../components/ErrorBanner';
import EmptyState from '../components/EmptyState';
import ProgressBar from '../components/ProgressBar';
import { getUsers } from '../services/userService';
import { getDashboardStats } from '../services/dashboardService';
import { ROLE_LABEL } from '../utils/constants';
import { formatDate, getErrorMessage, getInitials } from '../utils/format';

export default function TeamMembers() {
  const [users, setUsers] = useState(null);
  const [teamStats, setTeamStats] = useState([]);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setError('');
    try {
      const [userList, stats] = await Promise.all([getUsers(), getDashboardStats()]);
      setUsers(userList);
      setTeamStats(stats.teamStats);
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  if (error) return <ErrorBanner message={error} onRetry={load} />;
  if (!users) return <Loader label="Loading team..." />;

  const statsFor = (id) => teamStats.find((s) => s.userId === id);

  return (
    <>
      <PageHeader title="Team members" subtitle={`${users.length} ${users.length === 1 ? 'person' : 'people'} registered in TaskFlow.`} />
      {users.length === 0 ? (
        <EmptyState title="No team members" message="People appear here once they register." />
      ) : (
        <div className="card">
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr><th>Name</th><th>Role</th><th>Joined</th><th>Tasks</th><th>Completion</th><th>Overdue</th></tr>
              </thead>
              <tbody>
                {users.map((u) => {
                  const s = statsFor(u.id);
                  return (
                    <tr key={u.id}>
                      <td data-label="Name">
                        <div className="person">
                          <span className="avatar" aria-hidden="true">{getInitials(u.fullName)}</span>
                          <div><strong>{u.fullName}</strong><br /><span className="muted">{u.email}</span></div>
                        </div>
                      </td>
                      <td data-label="Role"><span className={`badge ${u.role === 'ADMIN' ? 'badge-role-admin' : 'badge-role-member'}`}>{ROLE_LABEL[u.role]}</span></td>
                      <td data-label="Joined">{formatDate(u.createdAt)}</td>
                      <td data-label="Tasks">{u.taskCount}</td>
                      <td data-label="Completion" className="cell-progress">
                        {s ? <><ProgressBar value={s.completionPercentage} label={`${u.fullName} completion`} /><span>{s.completionPercentage}%</span></> : <span className="muted">-</span>}
                      </td>
                      <td data-label="Overdue" className={s?.overdue ? 'due-overdue' : ''}>{s ? s.overdue : '-'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
}
