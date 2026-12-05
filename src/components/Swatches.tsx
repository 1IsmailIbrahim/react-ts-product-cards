interface Props {
  colors: string[];
  max?: number;
}

const Swatches = ({ colors, max = 5 }: Props) => {
  if (!colors.length)
    return <span className="text-xs text-muted">No colours</span>;
  const shown = colors.slice(0, max);
  return (
    <div className="flex items-center">
      <div className="flex -space-x-1">
        {shown.map((c) => (
          <span
            key={c}
            title={c}
            className="h-4 w-4 rounded-full ring-2 ring-card"
            style={{ backgroundColor: c }}
          >
            <span className="block h-full w-full rounded-full ring-1 ring-inset ring-black/10 dark:ring-white/20" />
          </span>
        ))}
      </div>
      {colors.length > max && (
        <span className="ml-1.5 font-mono text-[11px] text-muted">
          +{colors.length - max}
        </span>
      )}
    </div>
  );
};

export default Swatches;
