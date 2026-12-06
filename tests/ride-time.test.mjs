import assert from "node:assert/strict";
import { test } from "node:test";
import { dhakaRideMinute, formatRideTime, isRideTime, parseFormattedRideTime, rideDaypart, serviceHours, validateRideSchedule } from "../src/lib/ride-time.ts";

test("uses 12-hour time and shows dayparts only within the stated ranges", () => {
  assert.equal(serviceHours.label, "09:00 AM to 07:00 PM");
  for (const [value, display, part] of [
    ["09:00", "09:00 AM", "morning"],
    ["11:59", "11:59 AM", "morning"],
    ["12:00", "12:00 PM", "noon"],
    ["12:30", "12:30 PM", "noon"],
    ["14:59", "02:59 PM", "noon"],
    ["15:00", "03:00 PM", "afternoon"],
    ["16:59", "04:59 PM", "afternoon"],
    ["17:00", "05:00 PM", "evening"],
    ["18:59", "06:59 PM", "evening"],
    ["19:00", "07:00 PM", null],
  ]) {
    assert.equal(isRideTime(value), true, value);
    assert.equal(formatRideTime(value), display);
    assert.equal(parseFormattedRideTime(display), value);
    assert.equal(rideDaypart(value), part);
  }
  for (const value of ["", "08:59", "19:01", "09:60", "9:00", "24:00"]) {
    assert.equal(isRideTime(value), false, value);
    assert.equal(rideDaypart(value), null, value);
  }
});

test("uses Dhaka midnight in winter and through US DST transitions", () => {
  for (const date of ["2026-01-01", "2026-03-08", "2026-11-01"]) {
    const prior = dhakaRideMinute(new Date(`${date}T17:59:59.999Z`));
    const next = dhakaRideMinute(new Date(`${date}T18:00:00.000Z`));
    const nextDate = new Date(Date.parse(`${date}T00:00:00Z`) + 86_400_000).toISOString().slice(0, 10);
    assert.deepEqual(prior, { date, time: "23:59" });
    assert.deepEqual(next, { date: nextDate, time: "00:00" });
    assert.equal(validateRideSchedule(date, "19:00", serviceHours, next), "date");
    assert.equal(validateRideSchedule(nextDate, "09:00", serviceHours, next), null);
  }
});

test("validates Gregorian dates, service limits, and Dhaka minute precision", () => {
  const current = dhakaRideMinute(new Date("2026-12-12T06:30:59.999Z"));
  for (const date of ["12/13/2026", "2026-12-1", "2026-12-11", "2027-02-29", "2028-02-30", "2026-12-32", "0000-01-01", "2026-12-13T00:00Z"]) {
    assert.equal(validateRideSchedule(date, "12:30", serviceHours, current), "date", date);
  }
  assert.equal(validateRideSchedule("2028-02-29", "09:00", serviceHours, current), null);
  assert.equal(validateRideSchedule(current.date, "12:29", serviceHours, current), "past");
  assert.equal(validateRideSchedule(current.date, "12:30", serviceHours, current), null);
  assert.equal(validateRideSchedule(current.date, "12:31", serviceHours, current), null);
  assert.equal(validateRideSchedule(current.date, "19:00", serviceHours, current), null);
  assert.equal(validateRideSchedule(current.date, "19:01", serviceHours, current), "time");
  assert.equal(parseFormattedRideTime("12:30 AM"), "00:30");
  for (const time of ["0:30 AM", "00:30 AM", "12:60 PM", "12:30  PM", "12:30 pm", "19:01"]) {
    assert.equal(parseFormattedRideTime(time), "", time);
  }
});
