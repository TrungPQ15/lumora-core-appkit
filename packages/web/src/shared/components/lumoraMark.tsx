/** The mark's shapes on a 32×32 grid, also used to draw the tab icon. */
export const lumoraMarkTriangle = "M16 9 9 22h14z"
export const lumoraMarkNodes = [
  { x: 16, y: 9, r: 4 },
  { x: 9, y: 22, r: 3 },
  { x: 23, y: 22, r: 3 },
] as const

/**
 * The Lumora brand mark, three connected agents, shared with the marketing site. It fills its tile and takes the tile's
 * text colour; the tile's background is the theme's primary colour, so the mark follows the theme.
 */
export function LumoraMark({ className }: Readonly<{ className?: string }>) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      data-slot="lumora-mark"
      focusable="false"
      height="100%"
      viewBox="0 0 32 32"
      width="100%"
    >
      <path
        d={lumoraMarkTriangle}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <g fill="currentColor">
        {lumoraMarkNodes.map((node) => (
          <circle
            cx={node.x}
            cy={node.y}
            key={`${node.x}-${node.y}`}
            r={node.r}
          />
        ))}
      </g>
    </svg>
  )
}
