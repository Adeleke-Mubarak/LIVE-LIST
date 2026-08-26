import React from 'react';

export default function ProgressBar({ completed = 0, total = 0, color }) {
  const percentage = total > 0 ? Math.min((completed / total) * 100, 100) : 0;
  return (
    <div className="progress-container">
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${percentage}%`, backgroundColor: color, boxShadow: `0 0 8px ${color}` }}
        ></div>
      </div>
      <span className="progress-text">{completed} / {total} completed</span>
    </div>
  );
}
