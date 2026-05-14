export function formatTimestamp(value) {
  const date = value instanceof Date ? value : new Date(value);
  const formatted = new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true
  }).format(date);

  return formatted.replace(/\b(am|pm)\b/i, (match) => match.toUpperCase());
}
