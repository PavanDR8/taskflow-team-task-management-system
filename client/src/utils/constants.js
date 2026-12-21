// Shared labels and option lists so every page uses the same words.
export const STATUSES = [
  { value: 'PENDING', label: 'Pending' },
  { value: 'IN_PROGRESS', label: 'In Progress' },
  { value: 'COMPLETED', label: 'Completed' },
];

export const PRIORITIES = [
  { value: 'LOW', label: 'Low' },
  { value: 'MEDIUM', label: 'Medium' },
  { value: 'HIGH', label: 'High' },
];

export const STATUS_LABEL = Object.fromEntries(STATUSES.map((s) => [s.value, s.label]));
export const PRIORITY_LABEL = Object.fromEntries(PRIORITIES.map((p) => [p.value, p.label]));

export const ROLES = { ADMIN: 'ADMIN', MEMBER: 'MEMBER' };
export const ROLE_LABEL = { ADMIN: 'Admin / Team Manager', MEMBER: 'Team Member' };

export const TOKEN_KEY = 'taskflow_token';
export const UNAUTHORIZED_EVENT = 'taskflow:unauthorized';
