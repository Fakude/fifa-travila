import type { Rank } from "./questions";

export interface PlayerProfile {
  id: string; displayName: string; country: string; ageRange: string; createdAt: number;
  gamesPlayed: number; bestScore: number; bestRank: Rank; totalCorrect: number; totalQuestions: number; lastPlayedAt?: number;
}
export interface LeaderboardEntry { playerId: string; displayName: string; country: string; score: number; rank: Rank; timestamp: number; }
export interface GameHistoryEntry { id: string; score: number; rank: Rank; questionsAnswered: number; correctAnswers: number; timestamp: number; }
export interface CompletedGame { score: number; rank: Rank; questionsAnswered: number; correctAnswers: number; }

const PROFILE_KEY = "players:profile";
const LEADERBOARD_KEY = "leaderboard";
const HISTORY_KEY = "players:history";
const VALID_RANKS: Rank[] = ["Rookie", "Amateur", "Pro", "Veteran", "Legend"];
const isRank = (value: unknown): value is Rank => typeof value === "string" && VALID_RANKS.includes(value as Rank);
const safeWrite = (key: string, value: unknown) => { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; } };
const safeArray = (key: string): unknown[] => { try { const value = JSON.parse(localStorage.getItem(key) || "[]"); return Array.isArray(value) ? value : []; } catch { return []; } };

function normalizeProfile(value: unknown): PlayerProfile | null {
  if (!value || typeof value !== "object") return null;
  const p = value as Partial<PlayerProfile>;
  if (typeof p.id !== "string" || typeof p.displayName !== "string" || typeof p.country !== "string" || typeof p.ageRange !== "string" || typeof p.createdAt !== "number") return null;
  return { id: p.id, displayName: p.displayName, country: p.country, ageRange: p.ageRange, createdAt: p.createdAt,
    gamesPlayed: typeof p.gamesPlayed === "number" ? p.gamesPlayed : 0, bestScore: typeof p.bestScore === "number" ? p.bestScore : 0,
    bestRank: isRank(p.bestRank) ? p.bestRank : "Rookie", totalCorrect: typeof p.totalCorrect === "number" ? p.totalCorrect : 0,
    totalQuestions: typeof p.totalQuestions === "number" ? p.totalQuestions : 0, lastPlayedAt: typeof p.lastPlayedAt === "number" ? p.lastPlayedAt : undefined };
}

export function getProfile(): PlayerProfile | null {
  try { return normalizeProfile(JSON.parse(localStorage.getItem(PROFILE_KEY) || "null")); } catch { return null; }
}
export function saveProfile(profile: PlayerProfile): boolean { return safeWrite(PROFILE_KEY, profile); }
export function isNameTaken(name: string): boolean {
  const normalized = name.trim().toLocaleLowerCase();
  if (!normalized) return false;
  const current = getProfile();
  return current?.displayName.toLocaleLowerCase() === normalized || getLeaderboard().some((entry) => entry.displayName.toLocaleLowerCase() === normalized);
}

export function getLeaderboard(): LeaderboardEntry[] {
  return safeArray(LEADERBOARD_KEY).filter((value): value is LeaderboardEntry => {
    const e = value as Partial<LeaderboardEntry>;
    return typeof e.playerId === "string" && typeof e.displayName === "string" && typeof e.country === "string" && typeof e.score === "number" && isRank(e.rank) && typeof e.timestamp === "number";
  }).sort((a, b) => b.score - a.score).slice(0, 20);
}

export function getGameHistory(): GameHistoryEntry[] {
  return safeArray(HISTORY_KEY).filter((value): value is GameHistoryEntry => {
    const e = value as Partial<GameHistoryEntry>;
    return typeof e.id === "string" && typeof e.score === "number" && isRank(e.rank) && typeof e.questionsAnswered === "number" && typeof e.correctAnswers === "number" && typeof e.timestamp === "number";
  }).sort((a, b) => b.timestamp - a.timestamp).slice(0, 10);
}

export function recordGameResult(game: CompletedGame): void {
  const profile = getProfile();
  if (!profile) return;
  const timestamp = Date.now();
  const nextProfile: PlayerProfile = { ...profile, gamesPlayed: profile.gamesPlayed + 1,
    bestScore: Math.max(profile.bestScore, game.score), bestRank: game.score > profile.bestScore ? game.rank : profile.bestRank,
    totalCorrect: profile.totalCorrect + game.correctAnswers, totalQuestions: profile.totalQuestions + game.questionsAnswered, lastPlayedAt: timestamp };
  saveProfile(nextProfile);
  const history: GameHistoryEntry[] = [{ id: crypto.randomUUID?.() || `${timestamp}`, ...game, timestamp }, ...getGameHistory()].slice(0, 10);
  safeWrite(HISTORY_KEY, history);
  const leaderboard = getLeaderboard();
  const index = leaderboard.findIndex((entry) => entry.playerId === profile.id);
  const entry: LeaderboardEntry = { playerId: profile.id, displayName: profile.displayName, country: profile.country, score: game.score, rank: game.rank, timestamp };
  if (index < 0) leaderboard.push(entry); else if (game.score > leaderboard[index].score) leaderboard[index] = entry;
  safeWrite(LEADERBOARD_KEY, leaderboard.sort((a, b) => b.score - a.score).slice(0, 20));
}

export const COUNTRIES = [
  ["AR", "Argentina"], ["AU", "Australia"], ["BE", "Belgium"], ["BR", "Brazil"], ["CM", "Cameroon"], ["CA", "Canada"],
  ["CL", "Chile"], ["CO", "Colombia"], ["CR", "Costa Rica"], ["HR", "Croatia"], ["DK", "Denmark"], ["EC", "Ecuador"],
  ["EG", "Egypt"], ["EN", "England"], ["FR", "France"], ["DE", "Germany"], ["GH", "Ghana"], ["IR", "Iran"], ["IT", "Italy"],
  ["JP", "Japan"], ["KR", "South Korea"], ["MA", "Morocco"], ["MX", "Mexico"], ["NL", "Netherlands"], ["NG", "Nigeria"],
  ["NO", "Norway"], ["PL", "Poland"], ["PT", "Portugal"], ["QA", "Qatar"], ["SA", "Saudi Arabia"], ["SN", "Senegal"],
  ["RS", "Serbia"], ["ZA", "South Africa"], ["ES", "Spain"], ["SE", "Sweden"], ["CH", "Switzerland"], ["TN", "Tunisia"],
  ["TR", "Turkey"], ["US", "United States"], ["UY", "Uruguay"], ["WL", "Wales"]
].map(([code, name]) => ({ code, name }));
export const AGE_RANGES = ["Under 18", "18–24", "25–34", "35–44", "45+"];
