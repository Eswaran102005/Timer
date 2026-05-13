import React, { useState, useEffect } from "react";
import './App.css';

function App() {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    let interval;
    if (running) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [running]);

  return (
    <div className="container">
      <h1>Timer App</h1>
      <div className="timer-text">
        {time}s
      </div>
      <div className="button-group">
        <button className="btn-start" onClick={() => setRunning(true)}>
          Start
        </button>
        <button className="btn-pause" onClick={() => setRunning(false)}>
          Pause
        </button>
        <button className="btn-reset" onClick={() => { setRunning(false); setTime(0); }}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default App;