import { Icon } from "../components/Icon";
import { getRankProgress } from "../questions";
import { getGameHistory, getProfile } from "../storage";

interface Props { onPlay: () => void; onLeaderboard: () => void; onStats: () => void; }
const formatDate = (timestamp: number) => new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric" }).format(timestamp);

export function MenuScreen({ onPlay, onLeaderboard, onStats }: Props) {
  const profile = getProfile();
  const history = getGameHistory().slice(0, 3);
  if (!profile) return null;
  const progress = getRankProgress(profile.bestScore);

  return <>
    <header className="dashboard-header">
      <div><p className="eyebrow">Welcome back</p><h1>{profile.displayName}</h1></div>
      <span className="country-badge" title="Player country">{profile.country}</span>
    </header>

    <section className="score-card" aria-labelledby="score-title">
      <div className="score-card__top"><span className="status-chip"><span className="status-dot" /> Player card</span><Icon name="shield" size={22} /></div>
      <p id="score-title">Personal best</p><div className="score-card__value">{profile.bestScore}<span>PTS</span></div>
      <div className="rank-line"><strong>{profile.bestRank}</strong><span>{progress.nextRank ? `${progress.pointsToNext} pts to ${progress.nextRank}` : "Top rank reached"}</span></div>
      <div className="progress-track" role="progressbar" aria-label="Progress to next rank" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress.percent)}><span style={{ width: `${progress.percent}%` }} /></div>
    </section>

    <button className="primary-button primary-button--large" onClick={onPlay}><span className="button-icon"><Icon name="play" /></span><span>Start a new match<small>20 questions · 3 lives</small></span></button>

    <section aria-labelledby="quick-actions-title"><div className="section-heading"><h2 id="quick-actions-title">Quick actions</h2></div>
      <div className="quick-grid">
        <button className="quick-card" onClick={onLeaderboard}><span className="icon-tile icon-tile--gold"><Icon name="ranking" /></span><span><strong>Rankings</strong><small>Device top 20</small></span></button>
        <button className="quick-card" onClick={onStats}><span className="icon-tile icon-tile--purple"><Icon name="stats" /></span><span><strong>My stats</strong><small>Track progress</small></span></button>
      </div>
    </section>

    <section aria-labelledby="activity-title">
      <div className="section-heading"><h2 id="activity-title">Recent matches</h2><span>{history.length ? "Latest" : "No activity"}</span></div>
      {history.length ? <ul className="activity-list">{history.map((game) => <li key={game.id}>
        <span className="icon-tile"><Icon name="history" /></span><span><strong>{game.rank} match</strong><small>{formatDate(game.timestamp)} · {game.correctAnswers}/{game.questionsAnswered} correct</small></span><strong className="activity-score">+{game.score}</strong>
      </li>)}</ul> : <div className="empty-compact"><Icon name="history" /><span><strong>Your match history starts here</strong><small>Play your first round to see results.</small></span></div>}
    </section>
  </>;
}
