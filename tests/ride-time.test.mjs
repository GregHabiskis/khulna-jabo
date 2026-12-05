import assert from "node:assert/strict";
import { test } from "node:test";
import { formatRideTime, isRideTime, rideDaypart, serviceHours } from "../src/lib/ride-time.ts";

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
    assert.equal(rideDaypart(value), part);
  }
  for (const value of ["", "08:59", "19:01", "09:60", "9:00", "24:00"]) {
    assert.equal(isRideTime(value), false, value);
    assert.equal(rideDaypart(value), null, value);
  }
});
