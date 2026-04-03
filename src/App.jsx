import React, { useState, useRef } from "react";

const App = () => {
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(false);
  const interval = useRef(null);

  // Start Timer
  const startTimer = () => {
    if (running) return;

    setRunning(true);
    interval.current = setInterval(() => {
      setTime((prev) => prev + 1);
    }, 1000);
  };

  // Stop Timer
  const stopTimer = () => {
    clearInterval(interval.current);
    interval.current = null;
    setRunning(false);
  };

  // Reset Timer
  const resetTimer = () => {
    stopTimer();
    setTime(0);
  };

  return (
    <div>
      <h1>Time: {time} s</h1>

      <button onClick={startTimer}>Start</button>
      <button onClick={stopTimer} > Stop</button>
      <button onClick={resetTimer}>Reset</button>
    </div>
  );
};

export default App;