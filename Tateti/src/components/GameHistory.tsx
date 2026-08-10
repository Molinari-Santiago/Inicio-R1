import type { SquareValue } from "../types/game";

interface GameHistoryProps {
  history: SquareValue[][];
  currentMove: number;
  jumpTo: (move: number) => void;
}

// Muestra todos los movimientos realizados.
function GameHistory({
  history,
  currentMove,
  jumpTo,
}: GameHistoryProps) {
  return (
    <section className="history-card">
      <h2>Historial</h2>

      <ol>
        {history.map((_squares, move) => {
          const description =
            move === 0
              ? "Inicio del juego"
              : `Movimiento #${move}`;

          return (
            <li key={move}>
              <button
                className={
                  currentMove === move
                    ? "history-active"
                    : ""
                }
                onClick={() => jumpTo(move)}
              >
                {description}
              </button>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

export default GameHistory;