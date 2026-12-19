// HOME PAGE — what IFRS 18 is, and four key facts.

import Link from "next/link";
import Ref from "./components/Ref";
import SourceList from "./components/SourceList";

export default function HomePage() {
  return (
    <>
      <p className="eyebrow">IAS 1 → IFRS 18</p>
      <h1>Getting ready for IFRS 18</h1>
      <p className="lead">
        IFRS 18 <em>Presentation and Disclosure in Financial Statements</em> is
        the new IFRS Accounting Standard that sets out how companies present and
        disclose information in their financial statements.
        <Ref id={1} />
      </p>
      <p>
        Its focus is the statement of profit or loss. It does not change how
        companies measure their financial performance, but it does change how
        they present and disclose it.
        <Ref id={3} page="p. 2" /> IFRS 18 will affect all companies in all
        industries.
        <Ref id={3} page="p. 2" />
      </p>

      <h2>Four key facts</h2>
      <div className="card-grid">
        <div className="card">
          <h3>Issued</h3>
          <p className="fact-value">9 April 2024</p>
          <p>
            Issued by the International Accounting Standards Board (IASB).
            <Ref id={2} />
          </p>
        </div>

        <div className="card">
          <h3>Effective date</h3>
          <p className="fact-value">1 January 2027</p>
          <p>
            For annual reporting periods beginning on or after 1 January 2027.
            Earlier application is permitted.
            <Ref id={1} />
          </p>
        </div>

        <div className="card">
          <h3>What it replaces</h3>
          <p className="fact-value">IAS 1</p>
          <p>
            IFRS 18 replaces IAS 1 <em>Presentation of Financial Statements</em>.
            Unchanged IAS 1 requirements have moved into IFRS 18, IAS 8 or
            IFRS 7.
            <Ref id={3} page="p. 14" />
          </p>
        </div>

        <div className="card">
          <h3>How it is applied</h3>
          <p className="fact-value">Retrospectively</p>
          <p>
            Comparative information for the prior year is restated, in
            accordance with IAS 8. The new requirements also apply to interim
            financial statements in the first year.
            <Ref id={3} page="p. 15" />
          </p>
        </div>
      </div>

      <div className="highlight">
        <p>
          <strong>Next steps:</strong> read{" "}
          <Link href="/what-changes">what changes</Link>, work out{" "}
          <Link href="/your-dates">your dates</Link>, then track your progress
          on the <Link href="/checklist">checklist</Link>.
        </p>
      </div>

      <SourceList ids={[1, 2, 3]} />
    </>
  );
}
