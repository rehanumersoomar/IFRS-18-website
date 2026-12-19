// YOUR DATES PAGE — pick a year-end month, see your IFRS 18 years.

import type { Metadata } from "next";
import Ref from "../components/Ref";
import SourceList from "../components/SourceList";
import DatePicker from "./DatePicker";

export const metadata: Metadata = {
  title: "Your dates — IFRS 18 Ready",
};

export default function YourDatesPage() {
  return (
    <>
      <p className="eyebrow">Plan your transition</p>
      <h1>Your IFRS 18 dates</h1>
      <p className="lead">
        Choose the month your financial year ends. The page shows your first
        IFRS 18 year and the comparative year you will need to restate.
      </p>
      <p>
        The rule: IFRS 18 applies to annual reporting periods beginning on or
        after 1 January 2027
        <Ref id={1} />, and comparative information for the prior year is
        restated.
        <Ref id={3} page="p. 15" />
      </p>

      <DatePicker />

      <p className="task-note">
        Assumes a 12-month financial year ending on the last day of the month,
        and that you do not choose to apply IFRS 18 early (earlier application
        is permitted
        <Ref id={1} />
        ).
      </p>

      <SourceList ids={[1, 3]} />
    </>
  );
}
