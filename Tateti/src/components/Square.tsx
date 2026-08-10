import type { SquareValue } from "../types/game";

interface SquareProps {
  value: SquareValue;
  onSquareClick: () => void;
}

// Representa una casilla del tablero.
function Square({ value, onSquareClick }: SquareProps) {
  return (
    <button
      className={`square ${value ? `square-${value.toLowerCase()}` : ""}`}
      onClick={onSquareClick}
    >
      {value}
    </button>
  );
}

export default Square;