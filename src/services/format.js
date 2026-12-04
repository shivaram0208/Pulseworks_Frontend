export const STATUSES = [['todo', 'To do'], ['doing', 'Doing'], ['done', 'Done']];
export const PRIORITIES = [['low', 'Low'], ['medium', 'Medium'], ['high', 'High'], ['urgent', 'Urgent']];
export const MAX_FILE_BYTES = 5 * 1024 * 1024;

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Due dates are calendar days stored as UTC midnight, so read them as UTC.
export function formatDue(iso) {
  if (!iso) return 'No due date';
  const d = new Date(iso);
  return `Due ${String(d.getUTCDate()).padStart(2, '0')}-${MONTHS[d.getUTCMonth()]}`;
}
export const isoToDmy = (iso) => (iso ? iso.slice(0, 10).split('-').reverse().join('-') : '');

// "05-12-2026" -> "2026-12-05"; '' -> null; invalid -> undefined
export function dmyToIso(value) {
  if (!value.trim()) return null;
  const m = /^(\d{2})-(\d{2})-(\d{4})$/.exec(value.trim());
  if (!m) return undefined;
  const iso = `${m[3]}-${m[2]}-${m[1]}`;
  const d = new Date(`${iso}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().startsWith(iso) ? iso : undefined;
}

export function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}
export const formatTime = (iso) => new Date(iso).toLocaleString(undefined, { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
