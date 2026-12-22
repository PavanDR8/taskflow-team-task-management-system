import { PRIORITY_LABEL, STATUS_LABEL } from '../utils/constants';
import Icon from './Icon';

// Priority uses a SHAPE as well as a colour so it is readable without colour vision.
const PRIORITY_GLYPH = { HIGH: '▲', MEDIUM: '●', LOW: '▼' };

export function PriorityBadge({ priority }) {
  return (
    <span className={`badge badge-priority-${priority.toLowerCase()}`}>
      <span aria-hidden="true">{PRIORITY_GLYPH[priority]}</span> {PRIORITY_LABEL[priority]}
    </span>
  );
}

export function StatusBadge({ status }) {
  return <span className={`badge badge-status-${status.toLowerCase().replace('_', '-')}`}>{STATUS_LABEL[status]}</span>;
}

export function OverdueBadge() {
  return (
    <span className="badge badge-overdue">
      <Icon name="warning" size={13} /> Overdue
    </span>
  );
}
