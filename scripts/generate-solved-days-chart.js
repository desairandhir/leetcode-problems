const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
const readmePath = path.join(root, "README.md");
const chartPath = path.join(root, "assets", "solved-days.svg");
const dayMilliseconds = 24 * 60 * 60 * 1000;

function dayIndex(date) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    throw new Error(`Invalid calendar date in Progress table: ${date}`);
  }

  const timestamp = Date.parse(`${date}T00:00:00.000Z`);
  if (
    Number.isNaN(timestamp) ||
    new Date(timestamp).toISOString().slice(0, 10) !== date
  ) {
    throw new Error(`Invalid calendar date in Progress table: ${date}`);
  }

  return timestamp / dayMilliseconds;
}

function getSolvedDates(readme) {
  const progressHeading = /^## Progress\s*$/m.exec(readme);
  if (!progressHeading) {
    throw new Error("Could not find the Progress section in README.md");
  }

  const sectionStart = progressHeading.index + progressHeading[0].length;
  const nextSection = /^## /m.exec(readme.slice(sectionStart));
  const section = readme.slice(
    sectionStart,
    nextSection ? sectionStart + nextSection.index : readme.length,
  );
  const dates = [];

  for (const line of section.split(/\r?\n/)) {
    const match = /^\|\s*(\d{4}-\d{2}-\d{2})\s*\|/.exec(line);
    if (match) {
      dayIndex(match[1]);
      dates.push(match[1]);
    }
  }

  const uniqueDates = [...new Set(dates)].sort();
  if (uniqueDates.length === 0) {
    throw new Error("No dated problem rows found in the Progress table");
  }

  return uniqueDates;
}

function renderChart(dates) {
  const start = dayIndex(dates[0]);
  const end = dayIndex(dates[dates.length - 1]);
  const totalDays = end - start + 1;
  const solvedDays = dates.length;
  const missedDays = totalDays - solvedDays;
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  const solvedArc = circumference * (solvedDays / totalDays);
  const solvedLabel = solvedDays === 1 ? "solved day" : "solved days";
  const missedLabel = missedDays === 1 ? "missed day" : "missed days";

  return `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="180" viewBox="0 0 360 180" role="img" aria-labelledby="title description">
  <title id="title">${solvedDays} ${solvedLabel} and ${missedDays} ${missedLabel}</title>
  <desc id="description">Problem-solving activity from ${dates[0]} through ${dates[dates.length - 1]}, based on the Progress table.</desc>
  <rect width="360" height="180" rx="12" fill="#0d1117"/>
  <circle cx="92" cy="90" r="${radius}" fill="none" stroke="#f85149" stroke-width="20"/>
  <circle cx="92" cy="90" r="${radius}" fill="none" stroke="#3fb950" stroke-width="20" stroke-dasharray="${solvedArc} ${circumference}" transform="rotate(-90 92 90)"/>
  <text x="92" y="86" text-anchor="middle" fill="#f0f6fc" font-family="Arial, sans-serif" font-size="25" font-weight="700">${solvedDays}</text>
  <text x="92" y="108" text-anchor="middle" fill="#8b949e" font-family="Arial, sans-serif" font-size="11">solved days</text>
  <circle cx="185" cy="68" r="5" fill="#3fb950"/>
  <text x="199" y="73" fill="#f0f6fc" font-family="Arial, sans-serif" font-size="14">${solvedDays} ${solvedLabel}</text>
  <circle cx="185" cy="101" r="5" fill="#f85149"/>
  <text x="199" y="106" fill="#f0f6fc" font-family="Arial, sans-serif" font-size="14">${missedDays} ${missedLabel}</text>
  <text x="185" y="139" fill="#8b949e" font-family="Arial, sans-serif" font-size="11">${dates[0]} to ${dates[dates.length - 1]}</text>
</svg>
`;
}

function generateChart() {
  const readme = fs.readFileSync(readmePath, "utf8");
  const svg = renderChart(getSolvedDates(readme));
  fs.mkdirSync(path.dirname(chartPath), { recursive: true });
  fs.writeFileSync(chartPath, svg);
}

if (require.main === module) {
  generateChart();
}

module.exports = { getSolvedDates, renderChart };
