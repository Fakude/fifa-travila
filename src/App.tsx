import { useEffect, useState } from "react";
import { AppShell } from "./components/AppShell";
import type { DashboardScreen } from "./components/BottomNav";
import type { Rank } from "./questions";
import { getProfile } from "./storage";
import { SignUpScreen } from "./screens/SignUpScreen";
import { MenuScreen } from "./screens/MenuScreen";
import { GameScreen } from "./screens/GameScreen";
import { LeaderboardScreen } from "./screens/LeaderboardScreen";
import { StatsScreen } from "./screens/StatsScreen";
import { GameOverScreen } from "./screens/GameOverScreen";

export type Screen = "signup" | DashboardScreen | "playing" | "gameover";
export interface GameResult { score: number; rank: Rank; questionsAnswered: number; correctAnswers: number; }
const isDashboard = (screen: Screen): screen is DashboardScreen => ["menu", "leaderboard", "stats"].includes(screen);

export default function App() {
  const [screen, setScreen] = useState<Screen>(() => getProfile() ? "menu" : "signup");
  const [lastResult, setLastResult] = useState<GameResult | null>(null);

  useEffect(() => {
    const target = document.querySelector<HTMLElement>("#main-content, .screen");
    target?.focus({ preventScroll: true });
  }, [screen]);

  const content = screen === "menu" ? <MenuScreen onPlay={() => setScreen("playing")} onLeaderboard={() => setScreen("leaderboard")} onStats={() => setScreen("stats")} />
    : screen === "leaderboard" ? <LeaderboardScreen />
    : screen === "stats" ? <StatsScreen /> : null;

  return <div className="app-root"><div className="game-container">
    {screen === "signup" && <SignUpScreen onComplete={() => setScreen("menu")} />}
    {isDashboard(screen) && <AppShell active={screen} onNavigate={setScreen}>{content}</AppShell>}
    {screen === "playing" && <GameScreen onGameOver={(result) => { setLastResult(result); setScreen("gameover"); }} />}
    {screen === "gameover" && lastResult && <GameOverScreen result={lastResult} onPlayAgain={() => setScreen("playing")} onMenu={() => setScreen("menu")} />}
  </div></div>;
}
