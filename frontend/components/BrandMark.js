/**
 * BrandMark
 * The Abuhub "A" with its green leaf, drawn as SVG so it stays crisp at any
 * size and can flip to white on navy surfaces.
 */

export default function BrandMark({ className = 'w-[30px] h-7', onDark = false, title }) {
  return (
    <svg
      viewBox="0 0 60 56"
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path d="M4 54 L24 8 Q28 0 34 6 L58 54 L46 54 L29 18 L16 54Z" fill={onDark ? '#FFFFFF' : '#0B1A2E'} />
      <path d="M14 52 Q30 26 54 24 Q40 34 14 52Z" fill={onDark ? '#34C26F' : '#1F9954'} />
    </svg>
  );
}
