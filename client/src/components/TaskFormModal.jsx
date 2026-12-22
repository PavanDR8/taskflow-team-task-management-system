/**
 * TaskFormModal - used for BOTH "Create Task" and "Edit Task".
 * If a `task` prop is passed it edits that task, otherwise it creates a new one.
 */
import { useState } from 'react';
import Modal from './Modal';
import FormField from './FormField';
import useToast from '../hooks/useToast';
import { createTask, updateTask } from '../services/taskService';
import { PRIORITIES } from '../utils/constants';
import { dateInputToISO, getErrorMessage, isoToDateInput, todayInput } from '../utils/format';

export default function TaskFormModal({ task, members, onClose, onSaved }) {
  const toast = useToast();
  const isEdit = Boolean(task);

  const [form, setForm] = useState({
    title: task?.title || '',
    description: task?.description || '',
    assignedTo: task?.assignedTo ? String(task.assignedTo) : '',
    dueDate: task ? isoToDateInput(task.dueDate) : todayInput(),
    priority: task?.priority || 'MEDIUM',
  });
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const setField = (name) => (e) => setForm((f) => ({ ...f, [name]: e.target.value }));

  const validate = () => {
    const found = {};
    if (form.title.trim().length < 3) found.title = 'Title must be at least 3 characters';
    if (form.title.trim().length > 150) found.title = 'Title must be at most 150 characters';
    if (form.description.length > 2000) found.description = 'Description must be at most 2000 characters';
    if (!form.assignedTo) found.assignedTo = 'Please choose a team member';
    if (!form.dueDate) found.dueDate = 'Please choose a due date';
    setErrors(found);
    return Object.keys(found).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;
    setSaving(true);
    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),
      assignedTo: Number(form.assignedTo),
      dueDate: dateInputToISO(form.dueDate),
      priority: form.priority,
    };
    try {
      const saved = isEdit ? await updateTask(task.id, payload) : await createTask(payload);
      toast.success(isEdit ? 'Task updated' : 'Task created');
      onSaved(saved);
    } catch (err) {
      // Show server-side field errors next to the fields when available.
      const serverErrors = err.response?.data?.errors;
      if (Array.isArray(serverErrors)) {
        setErrors(Object.fromEntries(serverErrors.map((e) => [e.field, e.message])));
      }
      toast.error(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal title={isEdit ? 'Edit task' : 'Create task'} onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate>
        <div className="modal-body form-grid">
          <FormField id="task-title" label="Title" error={errors.title}>
            <input id="task-title" type="text" value={form.title} onChange={setField('title')} maxLength={150}
              aria-invalid={Boolean(errors.title)} aria-describedby={errors.title ? 'task-title-error' : undefined} />
          </FormField>

          <FormField id="task-description" label="Description" error={errors.description}>
            <textarea id="task-description" rows={4} value={form.description} onChange={setField('description')} maxLength={2000} />
          </FormField>

          <FormField id="task-assignee" label="Assign to" error={errors.assignedTo}
            hint={members.length === 0 ? 'No team members yet. Ask your team to register first.' : undefined}>
            <select id="task-assignee" value={form.assignedTo} onChange={setField('assignedTo')} aria-invalid={Boolean(errors.assignedTo)}>
              <option value="">Choose a team member</option>
              {members.map((m) => <option key={m.id} value={m.id}>{m.fullName} ({m.email})</option>)}
            </select>
          </FormField>

          <div className="form-row">
            <FormField id="task-due" label="Due date" error={errors.dueDate}>
              <input id="task-due" type="date" value={form.dueDate} onChange={setField('dueDate')} aria-invalid={Boolean(errors.dueDate)} />
            </FormField>
            <FormField id="task-priority" label="Priority" error={errors.priority}>
              <select id="task-priority" value={form.priority} onChange={setField('priority')}>
                {PRIORITIES.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
              </select>
            </FormField>
          </div>
        </div>
        <div className="modal-footer">
          <button type="button" className="btn btn-ghost" onClick={onClose} disabled={saving}>Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving...' : isEdit ? 'Save changes' : 'Create task'}
          </button>
        </div>
      </form>
    </Modal>
  );
}
