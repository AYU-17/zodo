import React, { useState, useEffect } from "react";

const ranks = [
  "Private",
  "Private First Class",
  "Lance Corporal",
  "Corporal",
  "Sergeant",
  "Staff Sergeant",
  "Master Sergeant",
  "First Sergeant",
  "Sergeant Major",
  "Command Sergeant Major",
  "Second Lieutenant",
  "First Lieutenant",
  "Captain",
  "Major",
  "Lieutenant Colonel",
  "Colonel",
  "Brigadier General",
  "Major General",
  "Lieutenant General",
  "General",
  "Field Marshal",
  "Knight",
  "Baron",
  "Viscount",
  "Earl",
  "Duke",
  "Grand Duke",
  "Archduke",
  "Prince",
  "King",
  "Emperor",
  "Conqueror",
  "Gladiator",
  "Warlord",
  "Champion",
  "Hero",
  "Legend",
  "Mythic",
  "Immortal",
  "Eternal",
  "Titan",
  "Demigod",
  "Godlike",
  "Supreme Being",
  "Ultimate Master 🎉",
];

export default function MotivationTracker() {
  const [day, setDay] = useState(1);
  const [history, setHistory] = useState([]);
  const [journeyStart, setJourneyStart] = useState(Date.now()); // stopwatch start
  const [dayStart, setDayStart] = useState(Date.now()); // countdown start
  const [elapsed, setElapsed] = useState("00:00:00");
  const [remaining, setRemaining] = useState("24:00:00");
  const [progressAngle, setProgressAngle] = useState(0); // for glowing edge

  useEffect(() => {
    document.title = `🔥 Motivation Tracker`;
  }, []);

  // Load saved data once
  useEffect(() => {
    const savedDay = localStorage.getItem("day");
    const savedHistory = localStorage.getItem("history");
    const savedJourney = localStorage.getItem("journeyStart");
    const savedDayStart = localStorage.getItem("dayStart");

    setDay(savedDay ? Number(savedDay) : 1);
    setHistory(savedHistory ? JSON.parse(savedHistory) : []);
    setJourneyStart(savedJourney ? Number(savedJourney) : Date.now());
    setDayStart(savedDayStart ? Number(savedDayStart) : Date.now());
  }, []);

  // Save whenever state changes
  useEffect(() => {
    localStorage.setItem("day", day);
    localStorage.setItem("history", JSON.stringify(history));
    localStorage.setItem("journeyStart", journeyStart);
    localStorage.setItem("dayStart", dayStart);
  }, [day, history, journeyStart, dayStart]);

  // Stopwatch + Countdown + Glowing Edge
  useEffect(() => {
    const timer = setInterval(() => {
      const now = Date.now();

      // Stopwatch (never resets)
      const diffJourney = now - journeyStart;
      const elapsedH = Math.floor(diffJourney / 1000 / 3600);
      const elapsedM = Math.floor((diffJourney / 1000 / 60) % 60);
      const elapsedS = Math.floor((diffJourney / 1000) % 60);
      setElapsed(
        `${String(elapsedH).padStart(2, "0")}:${String(elapsedM).padStart(
          2,
          "0"
        )}:${String(elapsedS).padStart(2, "0")}`
      );

      // Countdown (resets daily)
      const diffDay = now - dayStart;
      const remainingMs = 24 * 3600 * 1000 - diffDay;

      if (remainingMs > 0) {
        const remH = Math.floor(remainingMs / 1000 / 3600);
        const remM = Math.floor((remainingMs / 1000 / 60) % 60);
        const remS = Math.floor((remainingMs / 1000) % 60);
        setRemaining(
          `${String(remH).padStart(2, "0")}:${String(remM).padStart(
            2,
            "0"
          )}:${String(remS).padStart(2, "0")}`
        );

        // Glowing edge angle
        const percent =
          ((24 * 3600 * 1000 - remainingMs) / (24 * 3600 * 1000)) * 360;
        setProgressAngle(percent);
      } else {
        // Auto next day when 24h passed
        if (day < 45) {
          setHistory((prev) => [
            ...prev,
            `Day ${day} → ${ranks[day - 1]} [Elapsed: ${elapsed}] (Auto)`,
          ]);
          setDay((prev) => prev + 1);
          setDayStart(Date.now());
          setProgressAngle(0);
        }
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [day, journeyStart, dayStart, elapsed]);

  // Manual next day
  const nextDay = () => {
    if (day < 45) {
      setHistory([
        ...history,
        `Day ${day} → ${ranks[day - 1]} [Elapsed: ${elapsed}]`,
      ]);
      setDay(day + 1);
      setDayStart(Date.now()); // reset countdown
      setProgressAngle(0);
    }
  };

  // Panic Reset
  const reset = () => {
    setHistory([...history, `❌ Reset at Day ${day} [Elapsed: ${elapsed}]`]);
    setDay(1);
    setJourneyStart(Date.now());
    setDayStart(Date.now());
    setProgressAngle(0);
  };

  const progress = Math.round((day / 45) * 100);
  const daysRemaining = 45 - day;

  return (
    <div className="app">
      <header className="hero">
        <h1>🚀 45-Day Motivation Challenge</h1>
        <p className="quote">“Rise every day stronger than yesterday.”</p>
      </header>

      {/* Progress Bar */}
      <div className="progress-container">
        <div className="progress-bar" style={{ width: `${progress}%` }}>
          {progress}%
        </div>
      </div>
      <p className="progress-info">
        {day} of 45 complete – {daysRemaining} to go
      </p>

      {/* Card with glowing edge */}
      <div
        className="card-wrapper"
        style={{ "--progress-angle": `${progressAngle}deg` }}
      >
        <div className="card">
          <h2>Day {day}</h2>
          <p>{ranks[day - 1]}</p>
          <p className="start-label">⏱️ Elapsed: {elapsed}</p>
          <div className="countdown-badge">{remaining}</div>
          <p className="next-day-label">⏳ Next day unlocks in: {remaining}</p>
        </div>
      </div>

      {/* Buttons */}
      <div className="buttons">
        <button onClick={nextDay} disabled={day >= 45} className="btn success">
          ✅ Mark as Done
        </button>
        <button onClick={reset} className="btn danger">
          🚨 Panic Reset
        </button>
      </div>

      {/* History */}
      <div className="history">
        <h3>📜 Your Journey</h3>
        <div className="history-box">
          {history.length === 0 ? (
            <p>No history yet. Start your journey today!</p>
          ) : (
            <ul>
              {history.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
