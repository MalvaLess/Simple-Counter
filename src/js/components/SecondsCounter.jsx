import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";

function SecondsCounter({ alertTime = null, startFrom = 0 }) {
  const [seconds, setSeconds] = useState(startFrom);
  const [running, setRunning] = useState(true);

  useEffect(() => {
    let interval = null;
    if (running) {
      interval = setInterval(() => {
        setSeconds((prev) => {
          const next = prev + 1;
          if (alertTime && next === alertTime) {
            alert(`⏰ Has llegado a ${alertTime} segundos!`);
          }
          return next;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [running, alertTime]);

  const formatted = String(seconds).padStart(6, "0");

  return (
    <div className="counter-container">
      {/* Icono del reloj */}
      <div className="clock-box">
        <i className="fa-regular fa-clock"></i>
      </div>

      {/* Dígitos */}
      <div className="digits">
        {formatted.split("").map((digit, index) => (
          <div key={index} className="digit-box">
            {digit}
          </div>
        ))}
      </div>

      {/* Botones */}
      <div className="controls">
        <button
          className="btn btn-outline-danger btn-sm mx-1"
          onClick={() => setRunning(false)}
        >
          Stop
        </button>
        <button
          className="btn btn-outline-secondary btn-sm mx-1"
          onClick={() => setSeconds(startFrom)}
        >
          Reset
        </button>
        <button
          className="btn btn-outline-success btn-sm mx-1"
          onClick={() => setRunning(true)}
        >
          Resume
        </button>
      </div>
    </div>
  );
}

SecondsCounter.propTypes = {
  alertTime: PropTypes.number,
  startFrom: PropTypes.number,
};

export default SecondsCounter;
