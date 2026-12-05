import settings from "../../content/site/settings.json" with { type: "json" };

const clockTime = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
const { opens, closes, separator } = settings.hours;

if (!clockTime.test(opens) || !clockTime.test(closes) || opens >= closes) {
  throw new Error("Site settings: enter opening and closing times in 24-hour HH:MM format, with opening before closing.");
}

export function formatRideTime(value: string): string {
  if (!clockTime.test(value)) return "";

  const [hours, minutes] = value.split(":");
  const hour = Number(hours);
  const clockHour = String(hour % 12 || 12).padStart(2, "0");
  return `${clockHour}:${minutes} ${hour < 12 ? "AM" : "PM"}`;
}

export const serviceHours = {
  opens,
  closes,
  label: `${formatRideTime(opens)} ${separator} ${formatRideTime(closes)}`,
} as const;

export function isRideTime(value: string): boolean {
  return clockTime.test(value) && value >= opens && value <= closes;
}

export function rideDaypart(value: string) {
  if (!isRideTime(value) || value < "09:00" || value >= "19:00") return null;
  if (value < "12:00") return "morning";
  if (value < "15:00") return "noon";
  if (value < "17:00") return "afternoon";
  return "evening";
}
