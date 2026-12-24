export function SpeakingLogo({ speaking, size = 160 }: { speaking: boolean; size?: number }) {
  // x offset, height, colour, animation speed (s)
  const bars = [
    { x: 25, h: 16, c: "#5B7CFF", d: 0.7 },
    { x: 37, h: 35, c: "#5B7CFF", d: 0.5 },
    { x: 50, h: 51, c: "#FFAE1A", d: 0.6 },
    { x: 63, h: 28, c: "#5B7CFF", d: 0.45 },
    { x: 75, h: 13, c: "#5B7CFF", d: 0.8 },
  ];

  return (
    <>
      <style>{`
        @keyframes talk { 0%,100% { transform: scaleY(.35) } 50% { transform: scaleY(1.25) } }
        @keyframes glow { 0% { transform: scale(1); opacity:.4 } 100% { transform: scale(1.35); opacity:0 } }
        @media (prefers-reduced-motion: reduce) { .bar, .glow { animation: none !important } }
      `}</style>
      <svg viewBox="0 0 100 100" width={size} height={size} role="img" aria-label="Interviewer">
        {speaking && (
          <circle className="glow" cx="50" cy="50" r="40" fill="#5B7CFF"
            style={{ transformOrigin: "center", animation: "glow 1.4s ease-out infinite" }} />
        )}
        <circle cx="50" cy="50" r="40" fill="#DBEAFE" stroke="#5B7CFF" strokeWidth="11" />
        {bars.map((b, i) => (
          <rect
            key={i}
            className="bar"
            x={b.x - 3.75}
            y={50 - b.h / 2}
            width="7.5"
            height={b.h}
            rx="3.75"
            fill={b.c}
            style={{
              transformBox: "fill-box",
              transformOrigin: "center",
              animation: speaking ? `talk ${b.d}s ease-in-out ${i * 0.08}s infinite` : "none",
            }}
          />
        ))}
      </svg>
    </>
  );
}