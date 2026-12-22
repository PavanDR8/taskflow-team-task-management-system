/**
 * hooks/useTasks.js - loads tasks from the API and exposes helpers.
 * Used by All Tasks, My Tasks and the Kanban board so they share the same logic.
 */
import { useCallback, useEffect, useState } from 'react';
import { getTasks } from '../services/taskService';
import { getErrorMessage } from '../utils/format';

export default function useTasks(filters = {}) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Re-fetch whenever any filter value changes.
  const filterKey = JSON.stringify(filters);

  const reload = useCallback(async () => {
    setError('');
    try {
      setTasks(await getTasks(JSON.parse(filterKey)));
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [filterKey]);

  useEffect(() => {
    setLoading(true);
    reload();
  }, [reload]);

  return { tasks, setTasks, loading, error, reload };
}
