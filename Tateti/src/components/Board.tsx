import Square from "./Square.tsx";
import type { SquareValue } from "../types/game.ts";
import { calculateWinner } from "../utils/calculateWinner.ts"

interface BoardProps {
  xIsNext: boolean;
  squares: SquareValue[];
  onPlay: (nextSquares: SquareValue[]) => void;
}

// Muestra el tablero y controla las jugadas.
function Board({
  xIsNext,
  squares,
  onPlay,
}: BoardProps) {
  function handleClick(index: number) {
    if (calculateWinner(squares) || squares[index]) {
      return;
    }

    const nextSquares = squares.slice();

    nextSquares[index] = xIsNext ? "X" : "O";

    onPlay(nextSquares);
  }

  const winner = calculateWinner(squares);

  const draw =
    !winner &&
    squares.every((square) => square !== null);

  let status: string;

  if (winner) {
    status = `🎉 Ganador: ${winner}`;
  } else if (draw) {
    status = "🤝 Empate";
  } else {
    status = `Turno del jugador ${xIsNext ? "X" : "O"}`;
  }

  return (
    <div className="board-container">
      <div className="status">
        {status}
      </div>

      <div className="board">
        {squares.map((square, index) => (
          <Square
            key={index}
            value={square}
            onSquareClick={() => handleClick(index)}
          />
        ))}
      </div>
    </div>
  );
}

export default Board;