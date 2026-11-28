// Lunar phase math.
//
// A synodic month is the time between two consecutive new moons. The phase is
// derived from the Moon's age relative to a known new moon, which gives a
// continuous value we can both label and draw (unlike the coarse Conway
// approximation the original widget used).
const SYNODIC_MONTH = 29.530588853;
const KNOWN_NEW_MOON_JD = 2451550.1; // 2000-01-06 18:14 UTC

const PHASE_NAMES = [
  "New Moon",
  "Waxing Crescent",
  "First Quarter",
  "Waxing Gibbous",
  "Full Moon",
  "Waning Gibbous",
  "Last Quarter",
  "Waning Crescent",
];

function toJulianDay(date) {
  return date.getTime() / 86400000 + 2440587.5;
}

function normaliseFraction(fraction) {
  return ((fraction % 1) + 1) % 1;
}

function phaseName(fraction) {
  // Eight principal phases, each quarter given a small tolerance band around
  // 0, 0.25, 0.5 and 0.75 so the labels match what the drawing shows.
  const f = normaliseFraction(fraction);
  const index = Math.round(f * 8) % 8;
  const raw = Math.abs(f - index / 8);
  const distance = Math.min(raw, 1 - raw);
  if (distance <= 0.03) return PHASE_NAMES[index];
  if (f < 0.25) return PHASE_NAMES[1];
  if (f < 0.5) return PHASE_NAMES[3];
  if (f < 0.75) return PHASE_NAMES[5];
  return PHASE_NAMES[7];
}

function getMoonPhase(date = new Date()) {
  const julianDay = toJulianDay(date);

  let age = (julianDay - KNOWN_NEW_MOON_JD) % SYNODIC_MONTH;
  if (age < 0) age += SYNODIC_MONTH;

  const fraction = age / SYNODIC_MONTH; // 0 = new, 0.5 = full
  const angle = fraction * Math.PI * 2;
  const illumination = (1 - Math.cos(angle)) / 2;

  return {
    age,
    fraction,
    angle,
    illumination,
    waxing: fraction < 0.5,
    name: phaseName(fraction),
  };
}
