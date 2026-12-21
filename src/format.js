export function formatPerthDate(date) {
  const formatter = new Intl.DateTimeFormat('en-AU', {
    timeZone: 'Australia/Perth',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const parts = formatter.formatToParts(date);
  const partValues = {};
  for (const { type, value } of parts) {
    partValues[type] = value;
  }

  return `${partValues.weekday} ${partValues.day} ${partValues.month} ${partValues.year}`;
}

export function formatUptime(seconds) {
  if (typeof seconds !== 'number' || !Number.isFinite(seconds) || seconds < 0) {
    return null;
  }

  const totalSeconds = Math.floor(seconds);
  const days = Math.floor(totalSeconds / (24 * 3600));
  const hours = Math.floor((totalSeconds % (24 * 3600)) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);

  const dLabel = days === 1 ? 'day' : 'days';
  const hLabel = hours === 1 ? 'hour' : 'hours';
  const mLabel = minutes === 1 ? 'minute' : 'minutes';

  return `${days} ${dLabel}, ${hours} ${hLabel}, ${minutes} ${mLabel}`;
}
