import { getSource } from "../sources";

// The "Sources" box at the bottom of a page.
// Pass the numbers of the sources the page uses, e.g. <SourceList ids={[1, 3]} />
export default function SourceList({ ids }: { ids: number[] }) {
  return (
    <section className="sources" aria-labelledby="sources-heading">
      <h2 id="sources-heading">Sources (IFRS Foundation)</h2>
      <ol>
        {ids.map((id) => {
          const source = getSource(id);
          return (
            <li key={id} value={id}>
              {source.title}:{" "}
              <a href={source.url} target="_blank" rel="noopener noreferrer">
                {source.url}
              </a>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
