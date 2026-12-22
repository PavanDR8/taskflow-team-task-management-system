/** Card shown inside a Kanban column. */
import { OverdueBadge, PriorityBadge, StatusBadge } from './Badges';
import StatusSelect from './StatusSelect';
import Icon from './Icon';
import { formatDate, getInitials } from '../utils/format';

export default function KanbanCard({ task, dragging, onStatusChange, busy }) {
  return (
    <div className={`kanban-card ${dragging ? 'kanban-card-dragging' : ''} ${task.isOverdue ? 'kanban-card-overdue' : ''}`}>
      <div className="kanban-card-top">
        <h4>{task.title}</h4>
        <PriorityBadge priority={task.priority} />
      </div>

      <div className="kanban-card-meta">
        {task.assignee && (
          <span className="assignee">
            <span className="avatar avatar-sm" aria-hidden="true">{getInitials(task.assignee.fullName)}</span>
            {task.assignee.fullName}
          </span>
        )}
        <span className={`due ${task.isOverdue ? 'due-overdue' : ''}`}><Icon name="calendar" size={14} /> {formatDate(task.dueDate)}</span>
      </div>

      <div className="kanban-card-bottom">
        <StatusBadge status={task.status} />
        {task.isOverdue && <OverdueBadge />}
      </div>

      {/* Dropdown = keyboard / touch alternative to drag-and-drop */}
      <label className="move-label">
        <span className="visually-hidden">Move task</span>
        <StatusSelect task={task} onChange={onStatusChange} disabled={busy} />
      </label>
    </div>
  );
}
