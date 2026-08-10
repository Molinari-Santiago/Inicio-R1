import { useState } from "react";

import Board from "./components/Board";
import GameHistory from "./components/GameHistory";
import Header from "./components/Header";
import Scoreboard from "./components/Scoreboard";

import type {
  Score,
  SquareValue,
} from "./types/game";

import { calculateWinner } from "./utils/calculateWinner";

import "./App.css";

function App() {
  const [history, setHistory] = useState<
    SquareValue[][]
  >([Array(9).fill(null)]);

  const [currentMove, setCurrentMove] =
    useState<number>(0);

  const [darkMode, setDarkMode] =
    useState<boolean>(false);

  const [score, setScore] = useState<Score>({
    X: 0,
    O: 0,
    draws: 0,
  });

  const [
    partidaContabilizada,
    setPartidaContabilizada,
  ] = useState<boolean>(false);

  const xIsNext = currentMove % 2 === 0;

  const currentSquares = history[currentMove];

  // Guarda una nueva jugada.
  function handlePlay(
    nextSquares: SquareValue[]
  ) {
    const nextHistory = [
      ...history.slice(0, currentMove + 1),
      nextSquares,
    ];

    setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1);

    if (!partidaContabilizada) {
      const winner =
        calculateWinner(nextSquares);

      const draw =
        !winner &&
        nextSquares.every(
          (square) => square !== null
        );

      if (winner === "X") {
        setScore((previousScore) => ({
          ...previousScore,
          X: previousScore.X + 1,
        }));

        setPartidaContabilizada(true);
      }

      if (winner === "O") {
        setScore((previousScore) => ({
          ...previousScore,
          O: previousScore.O + 1,
        }));

        setPartidaContabilizada(true);
      }

      if (draw) {
        setScore((previousScore) => ({
          ...previousScore,
          draws: previousScore.draws + 1,
        }));

        setPartidaContabilizada(true);
      }
    }
  }

  // Permite volver a una jugada anterior.
  function jumpTo(nextMove: number) {
    setCurrentMove(nextMove);
  }

  // Comienza una nueva partida conservando el marcador.
  function restartGame() {
    setHistory([Array(9).fill(null)]);
    setCurrentMove(0);
    setPartidaContabilizada(false);
  }

  // Reinicia únicamente el marcador.
  function resetScore() {
    setScore({
      X: 0,
      O: 0,
      draws: 0,
    });
  }

  // Cambia entre modo día y modo noche.
  function toggleTheme() {
    setDarkMode((previousMode) => !previousMode);
  }

  return (
    <div
      className={
        darkMode
          ? "app dark-mode"
          : "app"
      }
    >
      <div className="page-container">
        <Header
          darkMode={darkMode}
          toggleTheme={toggleTheme}
        />

        <Scoreboard
          score={score}
          resetScore={resetScore}
        />

        <main className="game-layout">
          <section
            className="game-card"
            onDoubleClick={restartGame}
            title="Doble click para reiniciar"
          >
            <Board
              xIsNext={xIsNext}
              squares={currentSquares}
              onPlay={handlePlay}
            />

            <button
              className="restart-button"
              onClick={restartGame}
            >
              Nueva partida
            </button>

            <small className="double-click-info">
              También podés hacer doble click en esta
              tarjeta para reiniciar.
            </small>
          </section>

          <GameHistory
            history={history}
            currentMove={currentMove}
            jumpTo={jumpTo}
          />
        </main>
      </div>
    </div>
  );
}

export default App;