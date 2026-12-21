/**
 * Date and error helpers.
 * The server stores UTC. Here we show dates in the visitor's local timezone.
 */

export const formatDate = (iso) =>
  iso
    ? new Intl.DateTimeFormat(undefined, { day: '2-digit', month: 'short', year: 'numeric' }).format(new Date(iso))
    : '-';

export const formatDateTime = (iso) =>
  iso
    ? new Intl.DateTimeFormat(undefined, { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }).format(new Date(iso))
    : '-';

// "2026-12-31" (from <input type="date">) -> ISO string for the end of that day in LOCAL time.
export const dateInputToISO = (value) => {
  const [y, m, d] = value.split('-').map(Number);
  return new Date(y, m - 1, d, 23, 59, 59).toISOString();
};

// ISO string -> "YYYY-MM-DD" in LOCAL time, for <input type="date">.
export const isoToDateInput = (iso) => {
  const date = new Date(iso);
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
};

export const todayInput = () => isoToDateInput(new Date().toISOString());

// Turns any Axios error into a friendly sentence (never shows raw technical details).
export const getErrorMessage = (error) => {
  if (error?.response?.data?.message) return error.response.data.message;
  if (error?.code === 'ERR_NETWORK' || error?.message === 'Network Error') {
    return 'Cannot reach the server. Check your internet connection and try again.';
  }
  if (error?.code === 'ECONNABORTED') return 'The request timed out. Please try again.';
  return 'Something went wrong. Please try again.';
};

export const getInitials = (name = '') =>
  name.split(' ').filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join('');
