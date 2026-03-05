import { format, parseISO } from "date-fns";
import numeral from "numeral";

// --- Number Formatting ---

export const formatCurrency = (value: number, formatStr = "$0,0.00") => {
  return numeral(value).format(formatStr);
};

export const formatCompactNumber = (value: number) => {
  return numeral(value).format("0.0a");
};

export const formatPercentage = (value: number) => {
  return numeral(value).format("0.0%");
};

// --- Date Formatting ---

export const formatDate = (date: Date | string, formatStr = "MMM dd, yyyy") => {
  const dateObj = typeof date === "string" ? parseISO(date) : date;
  return format(dateObj, formatStr);
};

export const formatDateTime = (date: Date | string) => {
  return formatDate(date, "MMM dd, yyyy HH:mm");
};
