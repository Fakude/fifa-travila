import type { GameResult } from "../App";
import { Icon } from "../components/Icon";

interface Props { result: GameResult; onPlayAgain: () => void; onMenu: () => void; }

export function GameOverScreen({ result, onPlayAgain, onMenu }: Props) {
  const accuracy = result.questionsAnswered ? Math.round((result.correctAnswers / result.questionsAnswered) * 100) : 0;
  return <main className="screen result-screen" tabIndex={-1}>
    <div className="result-icon"><Icon name="trophy" size={34} /></div>
    <div className="result-heading"><p className="eyebrow">Match recorded</p><h1>Full time</h1><p>Your result has been saved to this device.</p></div>
    <section className="receipt-card" aria-label="Match result">
      <div className="receipt-card__header"><span>Final score</span><span className="status-chip status-chip--success"><Icon name="check" size={14} /> Saved</span></div>
      <div className="receipt-score">{result.score}<small>PTS</small></div>
      <dl className="receipt-grid"><div><dt>Rank</dt><dd>{result.rank}</dd></div><div><dt>Correct</dt><dd>{result.correctAnswers}/{result.questionsAnswered}</dd></div><div><dt>Accuracy</dt><dd>{accuracy}%</dd></div></dl>
    </section>
    <div className="result-actions"><button className="primary-button" onClick={onPlayAgain}><Icon name="play" /> Play again</button><button className="secondary-button" onClick={onMenu}>Return home</button></div>
  </main>;
}
