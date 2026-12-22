/**
 * All Tasks (Admin only) - list, search, filter, create, edit, delete and change status.
 */
import { useEffect, useState } from 'react';
import PageHeader from '../components/PageHeader';
import Icon from '../components/Icon';
import Loader from '../components/Loader';
import ErrorBanner from '../components/ErrorBanner';
import EmptyState from '../components/EmptyState';
import TaskList from '../components/TaskList';
import TaskFilters from '../components/TaskFilters';
import TaskFormModal from '../components/TaskFormModal';
import ConfirmDialog from '../components/ConfirmDialog';
import useTasks from '../hooks/useTasks';
import useDebounce from '../hooks/useDebounce';
import useToast from '../hooks/useToast';
import { deleteTask, updateTaskStatus } from '../services/taskService';
import { getUsers } from '../services/userService';
import { getErrorMessage } from '../utils/format';

const EMPTY_FILTERS = { search: '', status: '', priority: '', overdue: '', assignedTo: '' };

export default function AllTasks() {
  const toast = useToast();
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const debouncedSearch = useDebounce(filters.search);
  const { tasks, loading, error, reload } = useTasks({ ...filters, search: debouncedSearch });

  const [members, setMembers] = useState([]);
  const [formTask, setFormTask] = useState(undefined); // undefined = closed, null = create, object = edit
  const [taskToDelete, setTaskToDelete] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [busyId, setBusyId] = useState(null);

  useEffect(() => {
    getUsers({ role: 'MEMBER' }).then(setMembers).catch((err) => toast.error(getErrorMessage(err)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleStatusChange = async (task, status) => {
    setBusyId(task.id);
    try {
      await updateTaskStatus(task.id, status);
      toast.success('Status updated');
      await reload();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setBusyId(null);
    }
  };

  const confirmDelete = async () => {
    setDeleting(true);
    try {
      await deleteTask(taskToDelete.id);
      toast.success('Task deleted');
      setTaskToDelete(null);
      await reload();
    } catch (err) {
      toast.error(getErrorMessage(err));
    } finally {
      setDeleting(false);
    }
  };

  const hasFilters = Object.values(filters).some(Boolean);

  return (
    <>
      <PageHeader
        title="All tasks"
        subtitle="Create, assign and monitor every task in your team."
        actions={<button type="button" className="btn btn-primary" onClick={() => setFormTask(null)}><Icon name="plus" /> New task</button>}
      />

      <TaskFilters filters={filters} onChange={setFilters} members={members} />

      <ErrorBanner message={error} onRetry={reload} />
      {loading ? (
        <Loader label="Loading tasks..." />
      ) : tasks.length === 0 && !error ? (
        <EmptyState
          title={hasFilters ? 'No tasks match these filters' : 'No tasks yet'}
          message={hasFilters ? 'Try clearing a filter or searching for something else.' : 'Create your first task and assign it to a team member.'}
          action={!hasFilters && <button type="button" className="btn btn-primary" onClick={() => setFormTask(null)}>Create a task</button>}
        />
      ) : (
        <TaskList tasks={tasks} canManage onEdit={setFormTask} onDelete={setTaskToDelete} onStatusChange={handleStatusChange} busyId={busyId} />
      )}

      {formTask !== undefined && (
        <TaskFormModal task={formTask} members={members} onClose={() => setFormTask(undefined)}
          onSaved={() => { setFormTask(undefined); reload(); }} />
      )}

      {taskToDelete && (
        <ConfirmDialog title="Delete this task?" busy={deleting}
          message={`"${taskToDelete.title}" will be permanently deleted. This cannot be undone.`}
          onConfirm={confirmDelete} onCancel={() => setTaskToDelete(null)} />
      )}
    </>
  );
}
