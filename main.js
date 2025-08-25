function updateClock() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");

  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  const timeString = `${hours}:${minutes}:${seconds} in ${timeZone}`;

  document.getElementById("clock").textContent = timeString;

  return timeString; // returns the current time string with timezone
}

// Update immediately, then every second
updateClock();
setInterval(updateClock, 1000);
