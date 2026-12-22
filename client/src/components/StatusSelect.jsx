import { STATUSES } from '../utils/constants';

// Dropdown for changing a task status (works with keyboard and touch).
export default function StatusSelect({ task, onChange, disabled }) {
  return (
    <select
      className={`status-select status-select-${task.status.toLowerCase().replace('_', '-')}`}
      value={task.status}
      disabled={disabled}
      aria-label={`Status for ${task.title}`}
      onChange={(e) => onChange(task, e.target.value)}
    >
      {STATUSES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
    </select>
  );
}
