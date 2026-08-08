import { useState, type FormEvent } from "react";
import { Icon } from "../components/Icon";
import { AGE_RANGES, COUNTRIES, isNameTaken, saveProfile, type PlayerProfile } from "../storage";

interface Props { onComplete: () => void; }

export function SignUpScreen({ onComplete }: Props) {
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [ageRange, setAgeRange] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!name.trim()) return setError("Enter your display name.");
    if (!country) return setError("Select your country.");
    if (!ageRange) return setError("Select your age range.");
    if (isNameTaken(name)) return setError("That name already exists on this device. Choose another.");
    const profile: PlayerProfile = {
      id: crypto.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      displayName: name.trim(), country, ageRange, createdAt: Date.now(), gamesPlayed: 0,
      bestScore: 0, bestRank: "Rookie", totalCorrect: 0, totalQuestions: 0,
    };
    if (!saveProfile(profile)) return setError("Your profile could not be saved. Check browser storage settings.");
    onComplete();
  };

  return <main className="screen auth-screen" tabIndex={-1}>
    <header className="auth-hero">
      <span className="brand-mark"><Icon name="trophy" size={30} /></span>
      <p className="eyebrow">World Cup Trivia</p>
      <h1>Build your player card</h1>
      <p>One profile keeps your scores and match history on this device.</p>
    </header>
    <form className="profile-form surface-card" onSubmit={handleSubmit} noValidate>
      <div className="field"><label htmlFor="player-name">Display name</label><input id="player-name" className="input" value={name} onChange={(e) => { setName(e.target.value); setError(""); }} maxLength={20} autoComplete="nickname" placeholder="e.g. GoalMaster" aria-describedby={error ? "form-error" : undefined} /></div>
      <div className="field"><label htmlFor="country">Country</label><select id="country" className="input" value={country} onChange={(e) => { setCountry(e.target.value); setError(""); }}><option value="">Choose a country</option>{COUNTRIES.map((item) => <option value={item.code} key={item.code}>{item.name} ({item.code})</option>)}</select></div>
      <fieldset className="field"><legend>Age range</legend><div className="choice-grid">{AGE_RANGES.map((range) => <button type="button" key={range} className={`choice-chip${ageRange === range ? " is-selected" : ""}`} aria-pressed={ageRange === range} onClick={() => { setAgeRange(range); setError(""); }}>{range}</button>)}</div></fieldset>
      {error && <p className="form-error" id="form-error" role="alert">{error}</p>}
      <button className="primary-button" type="submit"><Icon name="play" /> Create profile</button>
      <p className="privacy-note"><Icon name="shield" size={15} /> Stored locally. Names are unique only within this browser.</p>
    </form>
  </main>;
}
