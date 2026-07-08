/**
 * SolutionGlyph — code-drawn line glyph for each solution line.
 *
 * Pure SVG (no raster assets), stroked with currentColor so it inherits the
 * active [data-solution] accent channel. Decorative: callers set aria-hidden
 * and provide the accessible name via adjacent text. No hooks -> usable from
 * Server or Client components.
 */

const GLYPHS = {
  // Strato — software / code
  code: (
    <>
      <path d="M18 15 9 24l9 9" />
      <path d="M30 15l9 9-9 9" />
      <path d="M26 11 22 37" />
    </>
  ),
  // Power — energy bolt in a ring
  power: (
    <>
      <circle cx="24" cy="24" r="16" />
      <path d="M26 12 15 26h8l-1 10 11-14h-8z" />
    </>
  ),
  // Cyber — shield + check
  shield: (
    <>
      <path d="M24 7l13 5v8c0 8-5.4 14.8-13 18.6C16.4 34.8 11 28 11 20v-8z" />
      <path d="M17.5 23.5 22 28l9-9.5" />
    </>
  ),
  // Smart — connected nodes / hub
  smart: (
    <>
      <circle cx="24" cy="11" r="3.2" />
      <circle cx="11" cy="35" r="3.2" />
      <circle cx="37" cy="35" r="3.2" />
      <circle cx="24" cy="25" r="3.6" />
      <path d="M24 14.2v7.2M21.4 27.2 13.4 33M26.6 27.2 34.6 33" />
    </>
  ),
  // Graphic — pen nib / vector
  design: (
    <>
      <path d="M12 36l3-9.5L33 8.5a3.2 3.2 0 0 1 4.5 4.5L19 31.5 12 36z" />
      <path d="M29 12.5l6.5 6.5" />
      <circle cx="12" cy="36" r="1.4" fill="currentColor" stroke="none" />
    </>
  ),
};

export default function SolutionGlyph({
  name = "code",
  size = 48,
  strokeWidth = 1.6,
  className = "",
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {GLYPHS[name] || GLYPHS.code}
    </svg>
  );
}
