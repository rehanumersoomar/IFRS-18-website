// CHECKLIST PAGE — eight transition tasks you can tick off.

import type { Metadata } from "next";
import SourceList from "../components/SourceList";
import Checklist from "./Checklist";

export const metadata: Metadata = {
  title: "Checklist — IFRS 18 Ready",
};

export default function ChecklistPage() {
  return (
    <>
      <p className="eyebrow">Track your progress</p>
      <h1>IFRS 18 transition checklist</h1>
      <p className="lead">
        Eight tasks to work through before your first IFRS 18 financial
        statements. Tick each one when it is done.
      </p>
      <p className="task-note">
        Your ticks are saved only in this browser on this device. They are not
        sent anywhere, and someone using another device will not see them.
      </p>

      <Checklist />

      <SourceList ids={[1, 3]} />
    </>
  );
}
