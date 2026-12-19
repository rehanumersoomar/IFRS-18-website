import { getSource } from "../sources";

// A small source number like [3] that opens the IFRS Foundation page.
// Usage: <Ref id={3} page="p. 15" />
export default function Ref({ id, page }: { id: number; page?: string }) {
  const source = getSource(id);
  const label = page ? `${id}, ${page}` : `${id}`;
  return (
    <a
      className="ref"
      href={source.url}
      target="_blank"
      rel="noopener noreferrer"
      title={source.title}
    >
      [{label}]
    </a>
  );
}
