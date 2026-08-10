import type { Score } from "../types/game";

interface ScoreboardProps {
  score: Score;
  resetScore: () => void;
}

// Muestra las victorias y empates.
function Scoreboard({
  score,
  resetScore,
}: ScoreboardProps) {
  return (
    <section className="score-card">
      <div className="score-header">
        <h2>Marcador</h2>

        <button onClick={resetScore}>
          Reiniciar marcador
        </button>
      </div>

      <div className="score-grid">
        <div>
          <span className="score-x">X</span>
          <strong>{score.X}</strong>
          <small>Victorias</small>
        </div>

        <div>
          <span>🤝</span>
          <strong>{score.draws}</strong>
          <small>Empates</small>
        </div>

        <div>
          <span className="score-o">O</span>
          <strong>{score.O}</strong>
          <small>Victorias</small>
        </div>
      </div>
    </section>
  );
}

export default Scoreboard;