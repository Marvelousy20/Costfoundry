export function Money({
  children,
  className = "",
}: {
  children: string;
  className?: string;
}) {
  const glyph = "\u20A6";
  const index = children.indexOf(glyph);
  if (index === -1) {
    return <span className={`money ${className}`}>{children}</span>;
  }
  return (
    <span className={`money ${className}`}>
      {children.slice(0, index)}
      <span className="naira">{glyph}</span>
      {children.slice(index + glyph.length)}
    </span>
  );
}
