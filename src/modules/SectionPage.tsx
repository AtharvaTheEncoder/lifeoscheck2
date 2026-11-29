import type { Section } from "../app/navigation";
import { Tile } from "../components/Tile";
export function SectionPage({ item }: { item: Section }) {
  return (
    <>
      <div className="pagehead">
        <h1>{item.title}</h1>
      </div>
      <section className="placeholder">
        <Tile item={item} />
        <h2>{item.description}</h2>
        <p>This workspace is ready for its first module.</p>
      </section>
    </>
  );
}
