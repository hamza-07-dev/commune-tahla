/*
|--------------------------------------------------------------------------
| Formatting Helpers
|--------------------------------------------------------------------------
*/

/**
 * Formats an ISO date string into a readable date.
 * @param {string} dateStr
 * @param {'short'|'long'|'relative'} style
 */
export function formatDate(dateStr, style = 'short') {
  if (!dateStr) return '—';

  if (style === 'relative') return timeAgo(dateStr);

  const options =
    style === 'long'
      ? { day: '2-digit', month: 'long',  year: 'numeric' }
      : { day: '2-digit', month: 'short', year: 'numeric' };

  return new Date(dateStr).toLocaleDateString('en-GB', options);
}

function timeAgo(dateStr) {
  const diff    = Date.now() - new Date(dateStr).getTime();
  const minutes = Math.floor(diff / 60_000);
  const hours   = Math.floor(diff / 3_600_000);
  const days    = Math.floor(diff / 86_400_000);

  if (minutes < 1)  return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (hours   < 24) return `${hours}h ago`;
  if (days    < 7)  return `${days}d ago`;
  return formatDate(dateStr, 'short');
}

/**
 * Truncates a string to maxLength, appending '…' if needed.
 */
export function truncate(str, maxLength = 120) {
  if (!str) return '';
  return str.length > maxLength ? str.slice(0, maxLength) + '…' : str;
}

/**
 * Capitalises the first letter of a string.
 */
export function capitalise(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}