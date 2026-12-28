import { Corners, Rule } from "./art";
import { parts } from "@/lib/book";
export function Leaf({ i, verso }: { i: number; verso: boolean }) {
  const part = parts[i];
  return (
    <div className={"leaf " + (verso ? "verso" : "recto")}>
      <Corners />
      {verso ? (
        <div className="title">
          <div className="caps">{part.part}</div>
          <h2>{part.title}</h2>
          <Rule />
        </div>
      ) : (
        <div className="chapters">
          {part.lines.map((line) => {
            const [a, b] = line.split(": ");
            return (
              <p key={a}>
                <strong>{a}:</strong> {b}
                <span className="ink" />
              </p>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function Ribbon({
  open,
  disabled,
}: {
  open: () => void;
  disabled: boolean;
}) {
  return (
    <button
      className="ribbon"
      onClick={open}
      aria-label="Claim copy"
      disabled={disabled}
    >
      <svg
        width="22"
        height="24"
        viewBox="0 0 22 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path d="M3 7H19L20 21H2ZM7 10V5a4 4 0 018 0v5" />
      </svg>
    </button>
  );
}
