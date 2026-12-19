"use client";
// "use client" lets this part run in the browser so the answer
// changes as soon as you pick a month. Nothing is sent anywhere.

import { useState } from "react";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

// IFRS 18 applies to annual periods beginning on or after this year's 1 January.
const EFFECTIVE_YEAR = 2027;

// Number of days in a month. month is 1 to 12.
function daysInMonth(year: number, month: number): number {
  // Day 0 of the next month is the last day of this month.
  return new Date(year, month, 0).getDate();
}

// Writes a date like "1 July 2027".
function formatDate(day: number, month: number, year: number): string {
  return `${day} ${MONTHS[month - 1]} ${year}`;
}

type Period = { start: string; end: string };

// Works out a financial year that ends in the given month.
// endMonth is 1 (January) to 12 (December). endYear is the year it ends.
function periodEnding(endMonth: number, endYear: number): Period {
  const startMonth = endMonth === 12 ? 1 : endMonth + 1;
  const startYear = endMonth === 12 ? endYear : endYear - 1;
  return {
    start: formatDate(1, startMonth, startYear),
    end: formatDate(daysInMonth(endYear, endMonth), endMonth, endYear),
  };
}

// The first financial year that begins on or after 1 January 2027.
// A December year-end starts on 1 January 2027 and ends in 2027.
// Any other year-end starts later in 2027 and ends in 2028.
function firstIfrs18EndYear(endMonth: number): number {
  return endMonth === 12 ? EFFECTIVE_YEAR : EFFECTIVE_YEAR + 1;
}

export default function DatePicker() {
  // The chosen month, 1 to 12. Starts on December.
  const [endMonth, setEndMonth] = useState(12);

  const firstEndYear = firstIfrs18EndYear(endMonth);
  const firstYear = periodEnding(endMonth, firstEndYear);
  const comparativeYear = periodEnding(endMonth, firstEndYear - 1);

  return (
    <>
      <div className="highlight">
        <label className="field-label" htmlFor="year-end-month">
          Your financial year ends in:
        </label>
        <select
          id="year-end-month"
          value={endMonth}
          onChange={(event) => setEndMonth(Number(event.target.value))}
        >
          {MONTHS.map((name, index) => (
            <option key={name} value={index + 1}>
              {name}
            </option>
          ))}
        </select>
      </div>

      <div className="card-grid" aria-live="polite">
        <div className="card">
          <h2>Your first IFRS 18 year</h2>
          <p className="fact-value">Year ending {firstYear.end}</p>
          <p>
            From {firstYear.start} to {firstYear.end}. These are your first
            annual financial statements prepared under IFRS 18. Interim
            financial statements within this year also follow IFRS 18.
          </p>
        </div>

        <div className="card">
          <h2>Comparative year to restate</h2>
          <p className="fact-value">Year ending {comparativeYear.end}</p>
          <p>
            From {comparativeYear.start} to {comparativeYear.end}. This year
            was first reported under IAS 1. You will present it again, restated
            under IFRS 18, as the comparative in your first IFRS 18 statements.
          </p>
        </div>
      </div>
    </>
  );
}
