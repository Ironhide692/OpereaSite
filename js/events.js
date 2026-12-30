/*
  Sorts the events into "Upcoming" and "Past" using each event's data-end date,
  so old dates never stay listed as upcoming.
*/
(function () {
  "use strict";

  const upcomingList = document.getElementById("upcoming-events");
  const pastList = document.getElementById("past-events");
  const events = Array.from(upcomingList.querySelectorAll(".event"));

  // Today's date as YYYY-MM-DD in the visitor's own time zone.
  // Dates in this format can be compared as plain text.
  const now = new Date();
  const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0")
  ].join("-");

  const upcoming = events.filter(function (event) { return event.dataset.end >= today; });
  const past = events.filter(function (event) { return event.dataset.end < today; });

  // Upcoming: soonest first. Past: most recent first.
  upcoming.sort(function (a, b) { return a.dataset.end.localeCompare(b.dataset.end); });
  past.sort(function (a, b) { return b.dataset.end.localeCompare(a.dataset.end); });

  upcoming.forEach(function (event) { upcomingList.appendChild(event); });
  past.forEach(function (event) { pastList.appendChild(event); });

  document.getElementById("no-upcoming-events").hidden = upcoming.length > 0;
  document.getElementById("past-events-block").hidden = past.length === 0;
})();
