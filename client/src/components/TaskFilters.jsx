import Icon from './Icon';
import { PRIORITIES, STATUSES } from '../utils/constants';

/**
 * Filter bar. `filters` is an object { search, status, priority, overdue, assignedTo }.
 * Pass `members` to show the "Assigned to" filter (admin only).
 */
export default function TaskFilters({ filters, onChange, members }) {
  const set = (name) => (e) => onChange({ ...filters, [name]: e.target.value });
  const hasFilters = Object.values(filters).some(Boolean);

  return (
    <div className="filters" role="search" aria-label="Filter tasks">
      <div className="search-box">
        <Icon name="search" size={16} />
        <input type="search" placeholder="Search tasks" value={filters.search} onChange={set('search')} aria-label="Search tasks" />
      </div>
      <select value={filters.status} onChange={set('status')} aria-label="Filter by status">
        <option value="">All statuses</option>
        {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
      </select>
      <select value={filters.priority} onChange={set('priority')} aria-label="Filter by priority">
        <option value="">All priorities</option>
        {PRIORITIES.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
      </select>
      {members && (
        <select value={filters.assignedTo} onChange={set('assignedTo')} aria-label="Filter by team member">
          <option value="">All members</option>
          {members.map((m) => <option key={m.id} value={m.id}>{m.fullName}</option>)}
        </select>
      )}
      <select value={filters.overdue} onChange={set('overdue')} aria-label="Filter by overdue">
        <option value="">Any deadline</option>
        <option value="true">Overdue only</option>
      </select>
      {hasFilters && (
        <button type="button" className="btn btn-ghost btn-small"
          onClick={() => onChange({ search: '', status: '', priority: '', overdue: '', assignedTo: '' })}>
          Clear filters
        </button>
      )}
    </div>
  );
}
