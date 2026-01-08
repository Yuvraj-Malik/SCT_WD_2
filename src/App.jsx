import React, { useState, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState([]);
  const intervalRef = useRef(null);

  const toggleTimer = () => {
    if (isRunning) {
      clearInterval(intervalRef.current);
      setIsRunning(false);
    } else {
      setIsRunning(true);
      const startTime = Date.now() - time;
      intervalRef.current = setInterval(() => {
        setTime(Date.now() - startTime);
      }, 10);
    }
  };

  const resetTimer = () => {
    clearInterval(intervalRef.current);
    setIsRunning(false);
    setTime(0);
    setLaps([]);
  };

  const recordLap = () => {
    setLaps([...laps, time]);
  };

  // New Function: Clear only the history
  const clearHistory = (e) => {
    e.stopPropagation(); // Stop event bubbling
    setLaps([]);
  };

  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  const formatTime = (timeInMs) => {
    const minutes = Math.floor(timeInMs / 60000);
    const seconds = Math.floor((timeInMs % 60000) / 1000);
    const milliseconds = Math.floor((timeInMs % 1000) / 10);
    return `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}:${milliseconds.toString().padStart(2, "0")}`;
  };

  return (
    <div className="app-container">
      <div className="stopwatch-card">
        <h1 className="title">
          SkillCraft <span className="highlight">Stopwatch</span>
        </h1>

        <div className="timer-display">{formatTime(time)}</div>

        <div className="controls">
          <button
            className={`btn ${isRunning ? "stop" : "start"}`}
            onClick={toggleTimer}
          >
            {isRunning ? "Pause" : "Start"}
          </button>

          <button className="btn lap" onClick={recordLap} disabled={!isRunning}>
            Lap
          </button>

          <button className="btn reset" onClick={resetTimer}>
            Reset
          </button>
        </div>

        {/* Laps Section (Always visible to keep layout stable, or conditional) */}
        <div className="laps-container">
          <div className="laps-header">
            <h3>Lap History</h3>
            {laps.length > 0 && (
              <button className="clear-btn" onClick={clearHistory}>
                Clear
              </button>
            )}
          </div>

          <ul className="laps-list">
            {/* We map in reverse so the newest lap shows first */}
            {[...laps].reverse().map((lap, index) => (
              <li key={index} className="lap-item">
                <span>Lap {laps.length - index}</span>
                <span>{formatTime(lap)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default App;
