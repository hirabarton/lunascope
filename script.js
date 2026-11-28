const MOON_RADIUS = 40;
const MOON_CENTER = 50;

function formatInputDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseInputDate(value) {
  // "YYYY-MM-DD" is parsed as UTC by the Date constructor, which can shift the
  // day in western time zones. Pin it to local noon instead.
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day, 12, 0, 0);
}

function buildMoonPath(phase) {
  if (phase.illumination < 0.005) return "";
  if (phase.illumination > 0.995) {
    return `M ${MOON_CENTER},${MOON_CENTER - MOON_RADIUS} ` +
      `A ${MOON_RADIUS},${MOON_RADIUS} 0 1,1 ${MOON_CENTER},${MOON_CENTER + MOON_RADIUS} ` +
      `A ${MOON_RADIUS},${MOON_RADIUS} 0 1,1 ${MOON_CENTER},${MOON_CENTER - MOON_RADIUS} Z`;
  }

  const cos = Math.cos(phase.angle);
  const rx = Math.abs(cos) * MOON_RADIUS;
  const top = `${MOON_CENTER},${MOON_CENTER - MOON_RADIUS}`;
  const bottom = `${MOON_CENTER},${MOON_CENTER + MOON_RADIUS}`;

  // The bright limb follows the waxing/waning direction, then the terminator
  // arcs back across the disk with a horizontal radius of R·|cos θ|.
  const edgeSweep = phase.waxing ? 1 : 0;
  const terminatorSweep = phase.waxing
    ? (cos >= 0 ? 0 : 1)
    : (cos >= 0 ? 1 : 0);

  return `M ${top} A ${MOON_RADIUS},${MOON_RADIUS} 0 0,${edgeSweep} ${bottom} ` +
    `A ${rx.toFixed(3)},${MOON_RADIUS} 0 0,${terminatorSweep} ${top} Z`;
}

function render(date) {
  const phase = getMoonPhase(date);
  const shape = document.getElementById("phase-shape");
  const label = document.getElementById("phase-label");
  const illumination = document.getElementById("illumination");
  const age = document.getElementById("age");
  const moon = document.getElementById("moon");

  shape.setAttribute("d", buildMoonPath(phase));
  label.textContent = phase.name;
  illumination.textContent = `${Math.round(phase.illumination * 100)}% illuminated`;
  age.textContent = `${phase.age.toFixed(1)} days old`;
  moon.setAttribute("aria-label", `${phase.name}, ${Math.round(phase.illumination * 100)}% illuminated`);

  document.body.dataset.waxing = String(phase.waxing);
}

document.addEventListener("DOMContentLoaded", () => {
  const dateInput = document.getElementById("datePicker");
  const todayButton = document.getElementById("today-btn");

  const syncUrl = (value) => {
    const url = new URL(window.location.href);
    if (value) {
      url.searchParams.set("date", value);
    } else {
      url.searchParams.delete("date");
    }
    window.history.replaceState({}, "", url);
  };

  const showDate = (date) => {
    dateInput.value = formatInputDate(date);
    render(date);
  };

  const requested = new URLSearchParams(window.location.search).get("date");
  if (requested && /^\d{4}-\d{2}-\d{2}$/.test(requested)) {
    showDate(parseInputDate(requested));
  } else {
    showDate(new Date());
  }

  dateInput.addEventListener("change", () => {
    if (!dateInput.value) return;
    render(parseInputDate(dateInput.value));
    syncUrl(dateInput.value);
  });

  todayButton.addEventListener("click", () => {
    showDate(new Date());
    syncUrl();
  });
});
