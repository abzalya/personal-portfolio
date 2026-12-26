// A still board from a position in FEN. The drawing is the same as in identity.js.
const PIECE: Record<string, string> = {
  p: "M22.5 9a5.2 5.2 0 0 0-3.2 9.3c-3 1.7-4.6 4.6-4.6 7.4 0 2 .8 3.8 2 5.2-3.6 1.6-6.2 4.6-6.2 8.1h24c0-3.5-2.6-6.5-6.2-8.1 1.2-1.4 2-3.2 2-5.2 0-2.8-1.6-5.7-4.6-7.4A5.2 5.2 0 0 0 22.5 9z",
  r: "M11 39h23v-4h-2.5L30 21l2.5-3v-8H28v3.5h-3.5V10h-4v3.5H17V10h-4.5v8l2.5 3-1.5 14H11z",
  n: "M13 39h20c.6-9 .3-17-4.2-22.2C26.6 14 24 12.6 21.4 12l-.6-3.6-3.4 3.4-2-2-1 4.2c-2.4 2.6-4.2 6-5.4 9.2-.6 1.7.2 3.4 1.9 3.9 1.3.4 2.6 0 3.6-1l2.3-2.2c1.6.5 3.3.4 4.9-.3-.4 5.4-6.9 7.6-8.7 15.4z",
  b: "M22.5 6.5a2.6 2.6 0 0 0-1.6 4.6c-4.2 3-7 7-7 11 0 2.9 1.4 5.3 3.4 7l-.9 4.4c-2.3.3-4.5.9-6.4 1.9V39h25v-3.6c-1.9-1-4.1-1.6-6.4-1.9l-.9-4.4c2-1.7 3.4-4.1 3.4-7 0-4-2.8-8-7-11a2.6 2.6 0 0 0-1.6-4.6z",
  q: "M8 13.5L12.5 29l-1 6v4h22v-4l-1-6L37 13.5 31 22l-1.5-12-4.6 11-2.4-13-2.4 13-4.6-11L14 22z",
  k: "M21 5h3v3h3v3h-3v3.4c2-2 4.6-2.9 7-2.6 4 .5 6 4 5 8-.8 3.2-3.6 6-6 9l1 5.2v5H14v-5l1-5.2c-2.4-3-5.2-5.8-6-9-1-4 1-7.5 5-8 2.4-.3 5 .6 7 2.6V11h-3V8h3z",
};

interface ChessBoardProps {
  fen: string;
  marks?: string[];
  label: string;
}

export default function ChessBoard({ fen, marks = [], label }: ChessBoardProps) {
  const rows = fen
    .split(" ")[0]
    .split("/")
    .map((row) => row.replace(/\d/g, (n) => " ".repeat(Number(n))));

  return (
    <div className="board" role="img" aria-label={label}>
      {rows.flatMap((row, r) =>
        [...row].map((piece, f) => {
          const square = "abcdefgh"[f] + (8 - r);
          const white = piece < "a";
          const classes = [
            (r + f) % 2 && "dark",
            marks.includes(square) && "mark",
          ].filter(Boolean);
          return (
            <span key={square} className={classes.join(" ") || undefined}>
              {piece !== " " && (
                <svg viewBox="0 0 45 45" aria-hidden="true">
                  <path
                    d={PIECE[piece.toLowerCase()]}
                    fill={`var(--piece-${white ? "light" : "dark"})`}
                    stroke={white ? "var(--piece-dark)" : "var(--page)"}
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </span>
          );
        })
      )}
    </div>
  );
}
