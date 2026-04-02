interface TagStyle {
  bg: string;
  border: string;
  text: string;
}

interface TagsProps {
  items: string[];
  style: TagStyle;
}

export function Tags({ items, style }: TagsProps) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <span
          key={item}
          className="px-2.5 py-1 rounded-md text-xs border"
          style={{
            backgroundColor: style.bg,
            borderColor: style.border,
            color: style.text,
          }}
        >
          {item}
        </span>
      ))}
    </div>
  );
}
