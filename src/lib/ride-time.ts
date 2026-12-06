import settings from "../../content/site/settings.json" with { type: "json" };

const clockTime = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
const dhakaClock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Dhaka",
  calendar: "gregory",
  numberingSystem: "latn",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});

export function dhakaRideMinute(now = new Date()) {
  const parts = dhakaClock.formatToParts(now);
  const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  return {
    date: `${get("year").padStart(4, "0")}-${get("month")}-${get("day")}`,
    time: `${get("hour")}:${get("minute")}`,
  };
}

function isRideDate(value: string): boolean {
  if (!/^(?!0000)\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function parseFormattedRideTime(value: string): string {
  const match = /^(0[1-9]|1[0-2]):([0-5]\d) (AM|PM)$/.exec(value);
  if (!match) return "";
  const hour = Number(match[1]) % 12 + (match[3] === "PM" ? 12 : 0);
  return `${String(hour).padStart(2, "0")}:${match[2]}`;
}

export function formatRideTime(value: string): string {
  if (!clockTime.test(value)) return "";

  const [hours, minutes] = value.split(":");
  const hour = Number(hours);
  const clockHour = String(hour % 12 || 12).padStart(2, "0");
  return `${clockHour}:${minutes} ${hour < 12 ? "AM" : "PM"}`;
}

export function formatServiceHours({ opens, closes, separator }: typeof settings.hours) {
  if (!clockTime.test(opens) || !clockTime.test(closes) || opens >= closes) return null;
  return { opens, closes, label: `${formatRideTime(opens)} ${separator} ${formatRideTime(closes)}` };
}

const publishedHours = formatServiceHours(settings.hours);
if (!publishedHours) {
  throw new Error("Site settings: enter opening and closing times in 24-hour HH:MM format, with opening before closing.");
}
export const serviceHours = publishedHours;

export function isRideTime(value: string, { opens, closes } = serviceHours): boolean {
  return clockTime.test(value) && value >= opens && value <= closes;
}

export function validateRideSchedule(
  date: string,
  time: string,
  hours = serviceHours,
  current = dhakaRideMinute(),
): "date" | "time" | "past" | null {
  if (!isRideDate(date) || date < current.date) return "date";
  if (!isRideTime(time, hours)) return "time";
  // Bookings use minute precision: the current Dhaka minute remains eligible.
  if (date === current.date && time < current.time) return "past";
  return null;
}

export function rideDaypart(value: string, hours = serviceHours) {
  if (!isRideTime(value, hours) || value < "09:00" || value >= "19:00") return null;
  if (value < "12:00") return "morning";
  if (value < "15:00") return "noon";
  if (value < "17:00") return "afternoon";
  return "evening";
}
