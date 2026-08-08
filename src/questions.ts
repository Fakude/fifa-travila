export type Difficulty = "easy" | "medium" | "hard";
export type Rank = "Rookie" | "Amateur" | "Pro" | "Veteran" | "Legend";

export interface Question {
  question: string;
  options: string[];
  answerIndex: number;
  difficulty: Difficulty;
}

export const QUESTION_BANK: Question[] = [
  // ── EASY ───────────────────────────────────────────────
  { question: "Which country won the 2022 FIFA World Cup?", options: ["France", "Argentina", "Brazil", "Germany"], answerIndex: 1, difficulty: "easy" },
  { question: "How many players are on the field for one team?", options: ["9", "10", "11", "12"], answerIndex: 2, difficulty: "easy" },
  { question: "Which country hosted the 2018 FIFA World Cup?", options: ["Russia", "Qatar", "South Africa", "Spain"], answerIndex: 0, difficulty: "easy" },
  { question: "What color card sends a player off?", options: ["Blue", "Red", "Green", "White"], answerIndex: 1, difficulty: "easy" },
  { question: "How long is a standard football match?", options: ["60 min", "75 min", "90 min", "120 min"], answerIndex: 2, difficulty: "easy" },
  { question: "Which country won the 2014 FIFA World Cup?", options: ["Argentina", "Netherlands", "Germany", "Italy"], answerIndex: 2, difficulty: "easy" },
  { question: "What is the main object used in football?", options: ["Puck", "Ball", "Bat", "Hoop"], answerIndex: 1, difficulty: "easy" },
  { question: "Which continent is Brazil in?", options: ["Europe", "Asia", "South America", "Africa"], answerIndex: 2, difficulty: "easy" },
  { question: "Which country won the 1966 FIFA World Cup?", options: ["England", "Scotland", "France", "Portugal"], answerIndex: 0, difficulty: "easy" },
  { question: "What does FIFA stand for?", options: ["Football International Federation Association", "Fédération Internationale de Football Association", "Final International Football Alliance", "Federation of International Fans and Athletes"], answerIndex: 1, difficulty: "easy" },

  // ── MEDIUM ─────────────────────────────────────────────
  { question: "Who holds the World Cup all-time goals record?", options: ["Pelé", "Miroslav Klose", "Ronaldo Nazário", "Lionel Messi"], answerIndex: 1, difficulty: "medium" },
  { question: "Which country has won the most FIFA World Cups?", options: ["Germany", "Argentina", "Brazil", "Italy"], answerIndex: 2, difficulty: "medium" },
  { question: "Who is known as 'The King of Football'?", options: ["Maradona", "Pelé", "Zidane", "Cruyff"], answerIndex: 1, difficulty: "medium" },
  { question: "In which year was the first FIFA World Cup held?", options: ["1928", "1930", "1934", "1942"], answerIndex: 1, difficulty: "medium" },
  { question: "Which stadium hosted the 2014 World Cup Final?", options: ["Wembley", "Maracanã", "Allianz Arena", "Camp Nou"], answerIndex: 1, difficulty: "medium" },
  { question: "Which country did France beat in the 2018 Final?", options: ["Croatia", "Germany", "Belgium", "England"], answerIndex: 0, difficulty: "medium" },
  { question: "How many teams played in the 2022 World Cup?", options: ["24", "28", "32", "36"], answerIndex: 2, difficulty: "medium" },
  { question: "Who scored the 'Hand of God' goal?", options: ["Pelé", "Maradona", "Ronaldo", "Ronaldinho"], answerIndex: 1, difficulty: "medium" },
  { question: "Which team did Uruguay beat in the 1930 Final?", options: ["Argentina", "Brazil", "Italy", "France"], answerIndex: 0, difficulty: "medium" },
  { question: "What was the original FIFA World Cup trophy called?", options: ["Golden Boot", "FIFA Trophy", "Jules Rimet Trophy", "Ballon d'Or"], answerIndex: 2, difficulty: "medium" },

  // ── HARD ───────────────────────────────────────────────
  { question: "Who scored the winner in the 2010 Final?", options: ["Xavi", "Iniesta", "Villa", "Torres"], answerIndex: 1, difficulty: "hard" },
  { question: "First African nation in the World Cup quarter-finals?", options: ["Nigeria", "Cameroon", "Ghana", "Morocco"], answerIndex: 1, difficulty: "hard" },
  { question: "Who scored a hat-trick in the 1966 Final?", options: ["Geoff Hurst", "Bobby Charlton", "Eusebio", "Pelé"], answerIndex: 0, difficulty: "hard" },
  { question: "In which city was the 1970 World Cup Final played?", options: ["Mexico City", "Guadalajara", "Monterrey", "Puebla"], answerIndex: 0, difficulty: "hard" },
  { question: "Which country did Croatia beat to reach the 2018 Final?", options: ["Belgium", "France", "England", "Russia"], answerIndex: 2, difficulty: "hard" },
  { question: "Which country hosted the 1994 FIFA World Cup?", options: ["USA", "Japan", "Mexico", "South Korea"], answerIndex: 0, difficulty: "hard" },
  { question: "Who has made the most men's World Cup appearances?", options: ["Messi", "Matthäus", "Ronaldo", "Maradona"], answerIndex: 0, difficulty: "hard" },
  { question: "Which match is called 'The Miracle of Bern'?", options: ["W.Germany vs Hungary 1954", "Italy vs Brazil 1970", "Argentina vs Netherlands 1978", "France vs Brazil 1998"], answerIndex: 0, difficulty: "hard" },
  { question: "Which country won the 1950 World Cup?", options: ["Brazil", "Uruguay", "Sweden", "England"], answerIndex: 1, difficulty: "hard" },
  { question: "Which team won the very first FIFA World Cup?", options: ["Brazil", "Argentina", "Uruguay", "Italy"], answerIndex: 2, difficulty: "hard" },
];

export const RANK_THRESHOLDS: [number, Rank][] = [
  [180, "Legend"],
  [130, "Veteran"],
  [80, "Pro"],
  [40, "Amateur"],
  [0, "Rookie"],
];

export function getRank(score: number): Rank {
  for (const [threshold, rank] of RANK_THRESHOLDS) {
    if (score >= threshold) return rank;
  }
  return "Rookie";
}

export function getRankProgress(score: number) {
  const levels = [...RANK_THRESHOLDS].reverse();
  const currentRank = getRank(score);
  const index = levels.findIndex(([, rank]) => rank === currentRank);
  if (index === levels.length - 1) return { currentRank, nextRank: null as Rank | null, pointsToNext: 0, percent: 100 };
  const [currentThreshold] = levels[index];
  const [nextThreshold, nextRank] = levels[index + 1];
  const percent = Math.max(0, Math.min(100, ((score - currentThreshold) / (nextThreshold - currentThreshold)) * 100));
  return { currentRank, nextRank, pointsToNext: Math.max(0, nextThreshold - score), percent };
}

export const QUESTION_LIMIT = 20;
export const TIME_LIMIT = 15;
