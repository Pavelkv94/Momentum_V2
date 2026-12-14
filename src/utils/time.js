import { dayNames, months } from "../constants";

const pad = (n) => String(n).padStart(2, "0");

/** "3:07:09 PM" in 12-hour mode, "15:07:09" in 24-hour mode */
export function formatTime(date, showAmPm = true) {
  const hours = date.getHours();
  const time = `${pad(date.getMinutes())}:${pad(date.getSeconds())}`;

  if (!showAmPm) {
    return `${hours}:${time}`;
  }
  return `${hours % 12 || 12}:${time} ${hours >= 12 ? "PM" : "AM"}`;
}

/** "Monday, 14 December" */
export function formatDate(date) {
  return `${dayNames[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]}`;
}

export function getGreeting(hour) {
  if (hour < 6) return "Good Night, ";
  if (hour < 12) return "Good Morning, ";
  if (hour < 18) return "Good Afternoon, ";
  return "Good Evening, ";
}
