import { Icon } from "../components/Icon";
import { getLeaderboard, getProfile } from "../storage";

export function LeaderboardScreen() {
  const leaderboard = getLeaderboard(), profile = getProfile();
  return <>
    <header className="page-header"><p className="eyebrow">Competition</p><h1>Device rankings</h1><p>Best scores saved in this browser. Top 20 players are shown.</p></header>
    <section className="ranking-panel" aria-labelledby="ranking-list-title">
      <div className="section-heading"><h2 id="ranking-list-title">Leaderboard</h2><span>{leaderboard.length}/20</span></div>
      {leaderboard.length === 0 ? <div className="empty-state"><span className="icon-tile icon-tile--gold"><Icon name="ranking" size={24} /></span><h3>No scores yet</h3><p>Complete a match to claim the first place.</p></div>
      : <ol className="ranking-list">{leaderboard.map((entry, index) => {
        const isCurrent = entry.playerId === profile?.id;
        return <li className={`ranking-row${isCurrent ? " is-current" : ""}`} key={entry.playerId}>
          <span className={`rank-position rank-position--${Math.min(index + 1, 4)}`}>{index + 1}</span>
          <span className="country-code" aria-label={`Country ${entry.country}`}>{entry.country}</span>
          <span className="ranking-player"><strong>{entry.displayName}{isCurrent && <small> You</small>}</strong><small>{entry.rank}</small></span>
          <strong className="ranking-score">{entry.score}<small> pts</small></strong>
        </li>;
      })}</ol>}
    </section>
    <p className="privacy-note"><Icon name="shield" size={15} /> Rankings are private to this browser and are not shared online.</p>
  </>;
}
