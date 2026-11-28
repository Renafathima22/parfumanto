/**
 * Format an ISO date string into a localized human-readable date.
 * Example: "September 12, 2026"
 */
export const formatDate = (dateValue, options = {}) => {
  if (!dateValue) return "";
  const date = new Date(dateValue);
  if (isNaN(date.getTime())) return String(dateValue);

  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    ...options,
  });
};

// Alias for backwards compatibility
export const fmtDate = formatDate;

/**
 * Format a number as currency ($XX.XX).
 */
export const formatCurrency = (amount) => {
  const num = Number(amount);
  if (isNaN(num)) return "$0.00";
  return `$${num.toFixed(2)}`;
};
