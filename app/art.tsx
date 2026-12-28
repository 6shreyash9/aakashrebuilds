import { memo } from "react";
export function Rule() {
  return (
    <svg
      className="rule"
      viewBox="0 0 288 36"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
    >
      {[0, 1].map((k) => (
        <g key={k} transform={k ? "translate(288 0) scale(-1 1)" : ""}>
          <path d="M0 18H11l4-3 4 3-4 3-4-3m8 0h108l6-4 6 4-6 4-6-4M52 15H95c22 0 22-6 22-3 0 5-8-1-3-2 6-2 8 8 14 3s-5-6-3-1M52 21H96c18 0 21 6 21 3s-7 0-3 2 8-8 14-3-5 6-3 1M128 12Q142 9 144 1M128 24Q142 27 144 35M136 13L144 6M136 23L144 30" />
          <path d="M144 11l-6 7 6 7M144 15l-3 3 3 3" />
        </g>
      ))}
    </svg>
  );
}
export function Corners() {
  return (
    <>
      {[0, 1, 2, 3].map((i) => (
        <svg
          key={i}
          className={"corner c" + i}
          viewBox="0 0 50 50"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.55"
          aria-hidden="true"
        >
          <path d="M3 50V26C3 18 18 20 13 27c-4 4-9-4-2-3M8 42V29Q8 9 25 9T37 4Q31 6 41 8H50M50 3H28C15 3 20 16 26 13c4-3-2-8-2-2M4 3c7 0 14 13 12 13S4 11 4 3ZM3 13Q3 18 10 18M13 3Q18 3 18 10M15 15q12-2 6 6-9 5-6-6Z" />
        </svg>
      ))}
    </>
  );
}
export const Engraving = memo(function Engraving() {
  return (
    <svg
      className="engraving"
      preserveAspectRatio="none"
      aria-hidden="true"
      viewBox="0 0 1440 860"
      fill="none"
    >
      {Array.from({ length: 68 }, (_, i) => (
        <path
          key={i}
          strokeWidth={(0.85 + 0.38 * Math.sin(i / 14)).toFixed(3)}
          d={`M ${280 + i * 9} 950 C ${870 + i * 3} ${755 - i * 1.6} ${620 + i * 6} ${600 + i * 2} ${985 + i * 5} ${390 + i * 3} S ${1240 + i * 5} ${110 + i * 4} 1530 ${-120 + i * 8}`}
        />
      ))}
      {Array.from({ length: 34 }, (_, i) => (
        <path
          key={"a" + i}
          strokeWidth="1"
          d={`M -50 ${518 + i * 9} Q ${65 + i * 1.7} ${931 - i * 4} ${400 + i * 5} 938`}
        />
      ))}
    </svg>
  );
});
