import { Icon } from "../components/Icon";
import { getGameHistory, getProfile, COUNTRIES } from "../storage";

export function StatsScreen() {
  const profile = getProfile(), history = getGameHistory();
  if (!profile) return null;
  const country = COUNTRIES.find((item) => item.code === profile.country)?.name || profile.country;
  const accuracy = profile.totalQuestions ? Math.round((profile.totalCorrect / profile.totalQuestions) * 100) : 0;
  return <>
    <header className="page-header"><p className="eyebrow">Player profile</p><h1>My stats</h1><p>Your career summary and recent form on this device.</p></header>
    <section className="profile-summary surface-card">
      <span className="profile-avatar"><Icon name="user" size={25} /></span><div><h2>{profile.displayName}</h2><p>{country} · Joined {new Date(profile.createdAt).toLocaleDateString()}</p></div><span className="country-badge">{profile.country}</span>
    </section>
    <section className="stats-grid" aria-label="Career statistics">
      <article className="stat-card stat-card--featured"><Icon name="star" /><span>Personal best</span><strong>{profile.bestScore}</strong><small>{profile.bestRank}</small></article>
      <article className="stat-card"><Icon name="play" /><span>Games played</span><strong>{profile.gamesPlayed}</strong><small>Matches</small></article>
      <article className="stat-card"><Icon name="check" /><span>Correct answers</span><strong>{profile.totalCorrect}</strong><small>All time</small></article>
      <article className="stat-card"><Icon name="stats" /><span>Accuracy</span><strong>{accuracy}%</strong><small>{profile.totalQuestions} answered</small></article>
    </section>
    <section aria-labelledby="form-title"><div className="section-heading"><h2 id="form-title">Recent form</h2><span>Last {history.length}</span></div>
      {history.length ? <ul className="activity-list">{history.map((game) => <li key={game.id}><span className="icon-tile"><Icon name="history" /></span><span><strong>{game.rank}</strong><small>{new Date(game.timestamp).toLocaleDateString()} · {game.correctAnswers}/{game.questionsAnswered} correct</small></span><strong className="activity-score">{game.score}</strong></li>)}</ul>
      : <div className="empty-compact"><Icon name="history" /><span><strong>No matches recorded</strong><small>Finish a match to build your stats.</small></span></div>}
    </section>
  </>;
}
