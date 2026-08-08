import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { GameResult } from "../App";
import { Icon } from "../components/Icon";
import { QUESTION_BANK, QUESTION_LIMIT, TIME_LIMIT, getRank, type Question } from "../questions";
import { recordGameResult } from "../storage";

interface Props { onGameOver: (result: GameResult) => void; }
interface Choice { label: string; originalIndex: number; }
interface ActiveQuestion { question: Question; choices: Choice[]; }
const shuffle = <T,>(items: T[]) => { const result = [...items]; for (let i = result.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [result[i], result[j]] = [result[j], result[i]]; } return result; };
const poolForScore = (score: number) => {
  const rank = getRank(score);
  if (rank === "Legend") return QUESTION_BANK.map((question, index) => ({ question, index })).filter(({ question }) => question.difficulty === "hard");
  if (rank === "Veteran" || rank === "Pro") return QUESTION_BANK.map((question, index) => ({ question, index })).filter(({ question }) => question.difficulty !== "easy");
  if (rank === "Amateur") return QUESTION_BANK.map((question, index) => ({ question, index })).filter(({ question }) => question.difficulty !== "hard");
  return QUESTION_BANK.map((question, index) => ({ question, index })).filter(({ question }) => question.difficulty === "easy");
};

export function GameScreen({ onGameOver }: Props) {
  const [score, setScore] = useState(0), [lives, setLives] = useState(3), [questionNumber, setQuestionNumber] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT), [active, setActive] = useState<ActiveQuestion | null>(null);
  const [locked, setLocked] = useState(false), [selected, setSelected] = useState<number | null>(null);
  const [feedback, setFeedback] = useState("");
  const used = useRef(new Set<number>()), started = useRef(false), ended = useRef(false), lockedRef = useRef(false);
  const scoreRef = useRef(0), livesRef = useRef(3), countRef = useRef(0), correctRef = useRef(0), transitionRef = useRef<number>();
  const rank = useMemo(() => getRank(score), [score]);

  const finish = useCallback((finalScore: number) => {
    if (ended.current) return;
    ended.current = true; if (transitionRef.current) window.clearTimeout(transitionRef.current);
    const result: GameResult = { score: finalScore, rank: getRank(finalScore), questionsAnswered: countRef.current, correctAnswers: correctRef.current };
    recordGameResult(result); onGameOver(result);
  }, [onGameOver]);

  const loadQuestion = useCallback((scoreForDifficulty: number) => {
    if (ended.current) return;
    const ranked = poolForScore(scoreForDifficulty).filter(({ index }) => !used.current.has(index));
    const fallback = QUESTION_BANK.map((question, index) => ({ question, index })).filter(({ index }) => !used.current.has(index));
    const source = ranked.length ? ranked : fallback;
    if (!source.length || countRef.current >= QUESTION_LIMIT) return finish(scoreForDifficulty);
    const picked = source[Math.floor(Math.random() * source.length)]; used.current.add(picked.index);
    countRef.current += 1; setQuestionNumber(countRef.current); setActive({ question: picked.question, choices: shuffle(picked.question.options.map((label, originalIndex) => ({ label, originalIndex }))) });
    setTimeLeft(TIME_LIMIT); lockedRef.current = false; setLocked(false); setSelected(null); setFeedback("");
  }, [finish]);

  const resolveAnswer = useCallback((originalIndex: number | null) => {
    if (!active || lockedRef.current || ended.current) return;
    lockedRef.current = true; setLocked(true); setSelected(originalIndex);
    const correct = originalIndex === active.question.answerIndex;
    let nextScore = scoreRef.current, nextLives = livesRef.current;
    if (correct) { nextScore += 10; correctRef.current += 1; scoreRef.current = nextScore; setScore(nextScore); setFeedback("Correct answer. Ten points added."); }
    else { nextLives -= 1; livesRef.current = nextLives; setLives(nextLives); setFeedback(originalIndex === null ? `Time expired. The answer was ${active.question.options[active.question.answerIndex]}.` : `Incorrect. The answer was ${active.question.options[active.question.answerIndex]}.`); }
    transitionRef.current = window.setTimeout(() => {
      if (nextLives <= 0 || countRef.current >= QUESTION_LIMIT) finish(nextScore); else loadQuestion(nextScore);
    }, 900);
  }, [active, finish, loadQuestion]);

  useEffect(() => { if (!started.current) { started.current = true; loadQuestion(0); } }, [loadQuestion]);
  useEffect(() => {
    if (!active || locked || ended.current) return;
    if (timeLeft <= 0) { resolveAnswer(null); return; }
    const timer = window.setTimeout(() => setTimeLeft((value) => value - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [active, locked, resolveAnswer, timeLeft]);
  useEffect(() => () => { if (transitionRef.current) window.clearTimeout(transitionRef.current); }, []);

  if (!active) return <main className="screen game-screen" tabIndex={-1}><p className="loading-state">Preparing kick-off…</p></main>;
  const { question, choices } = active, correctIndex = question.answerIndex, timerDanger = timeLeft <= 5;
  return <main className="screen game-screen" tabIndex={-1}>
    <div className="game-hud">
      <div className="hud-score"><strong>{score}</strong><span>Points</span></div>
      <span className="status-chip status-chip--rank">{rank}</span>
      <div className="lives" aria-label={`${lives} lives remaining`}>{[0, 1, 2].map((life) => <Icon key={life} name="heart" size={18} className={life < lives ? "is-live" : ""} />)}</div>
    </div>
    <div className="timer-track" role="progressbar" aria-label="Time remaining" aria-valuemin={0} aria-valuemax={TIME_LIMIT} aria-valuenow={timeLeft}><span className={timerDanger ? "is-danger" : ""} style={{ width: `${(timeLeft / TIME_LIMIT) * 100}%` }} /></div>
    <section className="question-panel" aria-labelledby="question-title">
      <div className="question-meta"><span>Question {questionNumber} of {QUESTION_LIMIT}</span><span className={`difficulty difficulty--${question.difficulty}`}>{question.difficulty}</span><span className={timerDanger ? "time-left is-danger" : "time-left"}><Icon name="clock" size={16} /> {timeLeft}s</span></div>
      <h1 id="question-title">{question.question}</h1>
      <p className="sr-only" aria-live="assertive">{feedback}</p>
      <div className="answer-list">{choices.map((choice, index) => {
        const isCorrect = locked && choice.originalIndex === correctIndex, isWrong = locked && selected === choice.originalIndex && !isCorrect;
        return <button key={choice.originalIndex} className={`answer-button${isCorrect ? " is-correct" : ""}${isWrong ? " is-wrong" : ""}`} disabled={locked} onClick={() => resolveAnswer(choice.originalIndex)}>
          <span className="answer-key">{String.fromCharCode(65 + index)}</span><span>{choice.label}</span>{isCorrect && <Icon name="check" className="answer-result" />}
        </button>;
      })}</div>
    </section>
  </main>;
}
