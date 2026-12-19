"use client";
// "use client" lets this part run in the browser so ticks work and are
// remembered. Ticks are kept in the browser's own storage (localStorage)
// on this device only. Nothing is sent to any server.

import { useEffect, useState } from "react";
import Ref from "../components/Ref";

// The eight tasks. To change a task, edit its text here.
// "source" and "page" say where the IFRS 18 requirement behind it comes from.
const TASKS = [
  {
    id: "dates",
    text: "Confirm your first IFRS 18 year and the comparative year to restate.",
    source: 1,
    page: undefined,
  },
  {
    id: "categories",
    text: "Map every profit or loss line to a category: operating, investing, financing, income taxes or discontinued operations.",
    source: 3,
    page: "pp. 5–8",
  },
  {
    id: "subtotals",
    text: "Prepare the two new subtotals: operating profit, and profit before financing and income taxes.",
    source: 3,
    page: "p. 5",
  },
  {
    id: "mpm-list",
    text: "List the performance measures used in press releases, investor presentations and management commentary, and decide which are MPMs.",
    source: 3,
    page: "pp. 9–10",
  },
  {
    id: "mpm-note",
    text: "Draft the single MPM note, with reconciliations and their income tax and non-controlling interest effects.",
    source: 3,
    page: "p. 11",
  },
  {
    id: "expenses",
    text: "Decide how to present operating expenses (by nature, by function or both). If by function, collect depreciation, amortisation, employee benefits, impairment losses and inventory write-downs for each line.",
    source: 3,
    page: "p. 13",
  },
  {
    id: "cash-flows",
    text: "Update the statement of cash flows: start the indirect method from operating profit and reclassify interest and dividends.",
    source: 3,
    page: "p. 14",
  },
  {
    id: "restate",
    text: "Restate the comparative year under IFRS 18 and plan the IFRS 18 interim financial statements for the first year.",
    source: 3,
    page: "p. 15",
  },
];

// The name the ticks are saved under in the browser.
const STORAGE_KEY = "ifrs18-checklist";

export default function Checklist() {
  // Which tasks are ticked, e.g. { dates: true, mpm-list: true }
  const [ticked, setTicked] = useState<Record<string, boolean>>({});
  // Becomes true once saved ticks have been read from the browser.
  const [loaded, setLoaded] = useState(false);

  // When the page opens: read any saved ticks from this browser.
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- reading browser storage once on open
        setTicked(JSON.parse(saved));
      }
    } catch {
      // If storage is blocked or unreadable, just start with no ticks.
    }
    setLoaded(true);
  }, []);

  // Whenever ticks change (after loading): save them in this browser.
  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ticked));
    } catch {
      // If storage is blocked, ticks still work until the page is closed.
    }
  }, [ticked, loaded]);

  function toggle(id: string) {
    setTicked((current) => ({ ...current, [id]: !current[id] }));
  }

  function clearAll() {
    setTicked({});
  }

  const doneCount = TASKS.filter((task) => ticked[task.id]).length;
  const percent = Math.round((doneCount / TASKS.length) * 100);

  return (
    <>
      <p className="progress" aria-live="polite">
        {doneCount} of {TASKS.length} tasks done
      </p>
      <div className="progress-bar" aria-hidden="true">
        <div className="progress-bar-fill" style={{ width: `${percent}%` }} />
      </div>

      <ul className="checklist">
        {TASKS.map((task, index) => {
          const isDone = Boolean(ticked[task.id]);
          return (
            <li key={task.id}>
              <label>
                <input
                  type="checkbox"
                  checked={isDone}
                  onChange={() => toggle(task.id)}
                />
                <span>
                  <span className={isDone ? "done" : undefined}>
                    {index + 1}. {task.text}
                  </span>
                  <Ref id={task.source} page={task.page} />
                </span>
              </label>
            </li>
          );
        })}
      </ul>

      <button type="button" className="button" onClick={clearAll}>
        Clear all ticks
      </button>
    </>
  );
}
