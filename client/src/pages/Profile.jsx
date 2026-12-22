import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import useAuth from '../hooks/useAuth';
import { getUser } from '../services/userService';
import { ROLE_LABEL } from '../utils/constants';
import { formatDate, getInitials } from '../utils/format';

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [taskCount, setTaskCount] = useState(null);

  useEffect(() => {
    getUser(user.id).then((u) => setTaskCount(u.taskCount)).catch(() => setTaskCount(null));
  }, [user.id]);

  return (
    <>
      <PageHeader title="Profile" subtitle="Your account details." />
      <div className="card profile-card">
        <span className="avatar avatar-lg" aria-hidden="true">{getInitials(user.fullName)}</span>
        <dl className="details">
          <div><dt>Full name</dt><dd>{user.fullName}</dd></div>
          <div><dt>Email</dt><dd>{user.email}</dd></div>
          <div><dt>Role</dt><dd>{ROLE_LABEL[user.role]}</dd></div>
          <div><dt>Member since</dt><dd>{formatDate(user.createdAt)}</dd></div>
          <div><dt>Tasks assigned to you</dt><dd>{taskCount ?? '-'}</dd></div>
        </dl>
        <button type="button" className="btn btn-ghost" onClick={() => { logout(); navigate('/login'); }}>Log out</button>
      </div>
    </>
  );
}
