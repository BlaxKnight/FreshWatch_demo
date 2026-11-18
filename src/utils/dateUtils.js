const DAY = 24 * 60 * 60 * 1000;

// Days from today until the given date (YYYY-MM-DD). Negative = already expired.
export function daysUntil(dateString) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateString + "T00:00:00");
  return Math.round((target - today) / DAY);
}

// "fresh" | "soon" | "expired"
export function getStatus(dateString) {
  const days = daysUntil(dateString);
  if (days < 0) return "expired";
  if (days <= 3) return "soon";
  return "fresh";
}

export function describeDays(dateString) {
  const days = daysUntil(dateString);
  if (days < 0) return `Expired ${Math.abs(days)} day${days === -1 ? "" : "s"} ago`;
  if (days === 0) return "Expires today";
  if (days === 1) return "Expires tomorrow";
  return `${days} days left`;
}
