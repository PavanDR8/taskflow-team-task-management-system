/**
 * Kanban Board - three columns (Pending, In Progress, Completed).
 * Drag a card to another column to change its status. The change is saved to the
 * database; if saving fails the card jumps back and an error message is shown.
 */
import { useEffect, useMemo, useState } from 'react';
import { DragDropContext, Draggable, Droppable } from '@hello-pangea/dnd';
import PageHeader from '../components/PageHeader';
import Loader from '../components/Loader';
import ErrorBanner from '../components/ErrorBanner';
import KanbanCard from '../components/KanbanCard';
import useAuth from '../hooks/useAuth';
import useTasks from '../hooks/useTasks';
import useToast from '../hooks/useToast';
import { updateTaskStatus } from '../services/taskService';
import { getUsers } from '../services/userService';
import { STATUSES } from '../utils/constants';
import { getErrorMessage } from '../utils/format';

// Applies a new status locally and recalculates the overdue flag.
const withStatus = (task, status) => ({
  ...task,
  status,
  isOverdue: status !== 'COMPLETED' && new Date(task.dueDate) < new Date(),
});

export default function KanbanBoard() {
  const { isAdmin } = useAuth();
  const toast = useToast();
  const [memberFilter, setMemberFilter] = useState('');
  const [members, setMembers] = useState([]);
  const { tasks, setTasks, loading, error, reload } = useTasks({ assignedTo: isAdmin ? memberFilter : '' });
  const [busyId, setBusyId] = useState(null);

  useEffect(() => {
    if (isAdmin) getUsers({ role: 'MEMBER' }).then(setMembers).catch(() => {});
  }, [isAdmin]);

  const columns = useMemo(
    () => STATUSES.map((s) => ({ ...s, tasks: tasks.filter((t) => t.status === s.value) })),
    [tasks]
  );

  // Shared by drag-and-drop and the dropdown on each card.
  const moveTask = async (taskId, newStatus) => {
    const original = tasks.find((t) => t.id === taskId);
    if (!original || original.status === newStatus) return;

    setTasks((list) => list.map((t) => (t.id === taskId ? withStatus(t, newStatus) : t))); // instant feedback
    setBusyId(taskId);
    try {
      const saved = await updateTaskStatus(taskId, newStatus); // saved in PostgreSQL
      setTasks((list) => list.map((t) => (t.id === taskId ? saved : t)));
      toast.success(`Moved to ${STATUSES.find((s) => s.value === newStatus).label}`);
    } catch (err) {
      setTasks((list) => list.map((t) => (t.id === taskId ? original : t))); // undo
      toast.error(getErrorMessage(err));
    } finally {
      setBusyId(null);
    }
  };

  const onDragEnd = (result) => {
    if (!result.destination) return;
    moveTask(Number(result.draggableId), result.destination.droppableId);
  };

  return (
    <>
      <PageHeader title="Kanban board" subtitle="Drag a card to another column to update its status." />

      {isAdmin && (
        <div className="filters">
          <select value={memberFilter} onChange={(e) => setMemberFilter(e.target.value)} aria-label="Show tasks for">
            <option value="">All team members</option>
            {members.map((m) => <option key={m.id} value={m.id}>{m.fullName}</option>)}
          </select>
        </div>
      )}

      <ErrorBanner message={error} onRetry={reload} />
      {loading ? (
        <Loader label="Loading board..." />
      ) : (
        <DragDropContext onDragEnd={onDragEnd}>
          <div className="kanban">
            {columns.map((col) => (
              <section key={col.value} className={`kanban-col kanban-col-${col.value.toLowerCase().replace('_', '-')}`} aria-label={`${col.label} column`}>
                <header className="kanban-col-header">
                  <h2>{col.label}</h2>
                  <span className="count-pill">{col.tasks.length}</span>
                </header>
                <Droppable droppableId={col.value}>
                  {(provided, snapshot) => (
                    <div ref={provided.innerRef} {...provided.droppableProps}
                      className={`kanban-dropzone ${snapshot.isDraggingOver ? 'kanban-dropzone-over' : ''}`}>
                      {col.tasks.length === 0 && !snapshot.isDraggingOver && <p className="kanban-empty">No tasks here</p>}
                      {col.tasks.map((task, index) => (
                        <Draggable key={task.id} draggableId={String(task.id)} index={index}>
                          {(dragProvided, dragSnapshot) => (
                            <div ref={dragProvided.innerRef} {...dragProvided.draggableProps} {...dragProvided.dragHandleProps}>
                              <KanbanCard task={task} dragging={dragSnapshot.isDragging} busy={busyId === task.id}
                                onStatusChange={(t, status) => moveTask(t.id, status)} />
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </section>
            ))}
          </div>
        </DragDropContext>
      )}
    </>
  );
}
