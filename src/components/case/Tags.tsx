/** A short list of labels, shown as quiet outlined tags. */
export default function Tags({ items, label }: { items: readonly string[]; label?: string }) {
  return (
    <ul className="tags" aria-label={label}>
      {items.map((item) => (
        <li key={item} className="tags__item">
          {item}
        </li>
      ))}
    </ul>
  );
}
