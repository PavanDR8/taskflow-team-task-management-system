/**
 * TaskList - responsive list of tasks used by "All Tasks" and "My Tasks".
 *  canManage -> show Edit / Delete buttons (admin)
 *  onStatusChange -> shows a status dropdown (assignee or admin)
 */
import Icon from './Icon';
import { OverdueBadge, PriorityBadge } from './Badges';
import StatusSelect from './StatusSelect';
import { formatDate } from '../utils/format';

export default function TaskList({ tasks, canManage, onEdit, onDelete, onStatusChange, busyId }) {
  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <li key={task.id} className={`task-row ${task.isOverdue ? 'task-row-overdue' : ''}`}>
          <div className="task-main">
            <h3 className="task-title">{task.title}</h3>
            {task.description && <p className="task-desc">{task.description}</p>}
            <p className="task-assignee muted">
              {task.assignee ? <>Assigned to <strong>{task.assignee.fullName}</strong> ({task.assignee.email})</> : 'Unassigned'}
            </p>
          </div>

          <div className="task-meta">
            <PriorityBadge priority={task.priority} />
            <span className={`due ${task.isOverdue ? 'due-overdue' : ''}`}>
              <Icon name="calendar" size={14} /> {formatDate(task.dueDate)}
            </span>
            {task.isOverdue && <OverdueBadge />}
          </div>

          <div className="task-actions">
            {onStatusChange && <StatusSelect task={task} onChange={onStatusChange} disabled={busyId === task.id} />}
            {canManage && (
              <>
                <button type="button" className="icon-btn" onClick={() => onEdit(task)} aria-label={`Edit ${task.title}`}><Icon name="edit" /></button>
                <button type="button" className="icon-btn icon-btn-danger" onClick={() => onDelete(task)} aria-label={`Delete ${task.title}`}><Icon name="trash" /></button>
              </>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
