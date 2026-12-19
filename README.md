# IFRS 18 Ready

A small practice website that helps a finance team in Pakistan prepare for the
move from **IAS 1** to **IFRS 18** *Presentation and Disclosure in Financial
Statements*.

> This is a practice site, not professional advice.

## What is on the site

| Page | What it does |
| --- | --- |
| **Home** (`/`) | What IFRS 18 is, with four key facts: when it was issued, the effective date, what it replaces and how it is applied. |
| **What changes** (`/what-changes`) | The five main changes, each in two or three plain sentences. |
| **Your dates** (`/your-dates`) | Pick your financial year-end month to see your first IFRS 18 year and the comparative year to restate. |
| **Checklist** (`/checklist`) | Eight transition tasks you can tick, with a count of tasks done. |

Every fact comes from an IFRS Foundation page. Each page lists its sources at
the bottom, and the small numbers like **[3, p. 15]** link to the page used.
The source list itself is in `app/sources.ts`.

There is no database, no sign-in and no secrets. Nothing you enter is sent
anywhere: checklist ticks are kept only in your own browser on your own device.

## How to run it on your computer

You need **Node.js** (version 20 or later) installed. Download it from
<https://nodejs.org> if you do not have it.

1. Open a terminal (PowerShell on Windows) in this folder.
2. Install the building blocks the site needs (only the first time, or after
   `package.json` changes):

   ```powershell
   npm install
   ```

3. Start the site:

   ```powershell
   npm run dev
   ```

4. Open <http://localhost:3000> in your browser. Press `Ctrl + C` in the
   terminal to stop it.

Two other useful commands:

- `npm run lint` checks the code for common mistakes.
- `npm run build` makes the finished version of the site, exactly as Vercel
  will. If this passes on your computer, it should pass on Vercel.

## How to change the colours

The site follows the **Azgard9 design system**: a teal colour family, a dark
navy header and footer with a thin mint line, bold headings, 7px button
corners, 9px card corners and no shadows.

All the colours are in **one place**: the top of `app/globals.css`.

```css
:root {
  --brand: #237f73;        /* Main teal: links, small headings, progress bar */
  --brand-dark: #1e5a52;   /* Darker teal: links when hovered */
  --brand-soft: #71c4b8;   /* Light teal: outline of the secondary button */
  --brand-pale: #e3f3ef;   /* Very pale teal: highlighted boxes */
  --accent: #35d9c6;       /* Mint: thin lines on dark areas only, never text on white */
  --night: #07121b;        /* Dark navy behind the header and footer */
  --on-night: #ffffff;     /* Text on the dark navy */
  --surface: #ffffff;      /* Page and card background */
  --surface-alt: #fafafa;  /* Slightly grey background behind the cards */
  --surface-tint: #f4f6f6; /* Quiet fills: empty part of the progress bar */
  --ink: #171717;          /* Normal body text and headings */
  --ink-muted: #2b3a38;    /* Softer text: notes, captions, sources */
  --hairline: #d9d9d9;     /* Thin lines around cards and boxes */
  --button-solid: #000000;    /* Main button fill */
  --on-button-solid: #ffffff; /* Main button text */
}
```

Change only the colour codes (the `#` followed by six characters). For example,
to make the header and footer dark green instead of navy, set `--night` to
`#06352f`. Save the file; if `npm run dev` is running, the browser updates by
itself.

Keep text readable: dark text (`--ink`) on light backgrounds, and `--on-night`
light enough to read on top of `--night`. Do not use `--accent` for text on
white; it is too pale.

The Azgard9 font, **Surt**, is a paid font. The site uses it only if it is
installed on the device; otherwise it uses the device's own font.

## Where things are

- `app/layout.tsx`: the header and footer that appear on every page.
- `app/components/SiteHeader.tsx`: the links in the header.
- `app/page.tsx`: the Home page.
- `app/what-changes/page.tsx`: the What changes page.
- `app/your-dates/`: the Your dates page and its date calculation.
- `app/checklist/`: the Checklist page and the eight tasks.
- `app/sources.ts`: the IFRS Foundation pages used as sources.
- `app/globals.css`: all colours and styles.

## Publishing on Vercel

Push this repository to GitHub with GitHub Desktop, then in Vercel choose
**Add New → Project**, import the repository and accept the default settings
(Vercel recognises Next.js). No environment variables are needed.
