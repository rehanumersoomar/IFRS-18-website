// WHAT CHANGES PAGE — the five main changes in plain words.

import type { Metadata } from "next";
import Ref from "../components/Ref";
import SourceList from "../components/SourceList";

export const metadata: Metadata = {
  title: "What changes — IFRS 18 Ready",
};

export default function WhatChangesPage() {
  return (
    <>
      <p className="eyebrow">The five main changes</p>
      <h1>What changes under IFRS 18</h1>
      <p className="lead">
        The five main changes from IAS 1, each in a few plain sentences.
      </p>

      <div className="card">
        <h2>1. New categories and subtotals in profit or loss</h2>
        <p>
          Income and expenses must be classified into five categories:
          operating, investing, financing, income taxes and discontinued
          operations.
          <Ref id={3} page="p. 5" /> Two new subtotals must be shown: operating
          profit, and profit before financing and income taxes.
          <Ref id={3} page="p. 5" /> Companies whose main business is investing
          or lending to customers, such as banks and insurers, classify some of
          those items as operating instead.
          <Ref id={3} page="p. 8" />
        </p>
      </div>

      <div className="card-grid">
        <div className="card">
          <h2>2. Management-defined performance measures</h2>
          <p>
            Management-defined performance measures (MPMs) are subtotals of
            income and expenses that a company uses in public communications
            outside the financial statements to show management&apos;s view of
            its performance — for example, &ldquo;adjusted profit&rdquo;.
            <Ref id={3} page="pp. 9–10" /> They must be explained in a single
            note, including a reconciliation to the nearest IFRS subtotal or
            total, with the income tax and non-controlling interest effects.
            <Ref id={3} page="p. 11" />
          </p>
        </div>

        <div className="card">
          <h2>3. Grouping of information</h2>
          <p>
            IFRS 18 adds principles for aggregating and disaggregating
            information.
            <Ref id={1} /> Items with shared characteristics are grouped
            together, items with different characteristics are shown separately,
            and grouping must not hide material information.
            <Ref id={3} page="p. 13" /> It also helps decide whether information
            belongs in the primary statements or in the notes.
            <Ref id={3} page="p. 4" />
          </p>
        </div>

        <div className="card">
          <h2>4. Operating expenses and expenses by nature</h2>
          <p>
            Operating expenses are presented by nature, by function, or a mix
            of both — whichever gives the most useful summary.
            <Ref id={3} page="p. 13" /> If you present expenses by function,
            the notes must show the depreciation, amortisation, employee
            benefits, impairment losses and inventory write-downs included in
            each operating line item.
            <Ref id={3} page="p. 13" />
          </p>
        </div>

        <div className="card">
          <h2>5. Statement of cash flows</h2>
          <p>
            IFRS 18 makes limited changes to IAS 7.
            <Ref id={3} page="p. 2" /> Under the indirect method, operating cash
            flows start from the operating profit subtotal. For most companies,
            interest and dividends paid go in financing activities, and interest
            and dividends received go in investing activities.
            <Ref id={3} page="p. 14" />
          </p>
        </div>
      </div>

      <SourceList ids={[1, 3]} />
    </>
  );
}
