import type { Section } from "../app/navigation";
export function Tile({ item }: { item: Section }) {
  return (
    <span className={"tile " + item.color}>
      <item.icon size={21} strokeWidth={1.65} />
    </span>
  );
}
