// utils/dateUtils.js
export function formatDate(dateObj) {
  if (!dateObj || !dateObj.year || !dateObj.month || !dateObj.day) return '';
  const date = new Date(dateObj.year, dateObj.month - 1, dateObj.day);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }).format(date);
}