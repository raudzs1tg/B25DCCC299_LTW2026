import React from 'react';
import { LETTERS } from '../data';

const AudienceChart = ({ votes }) => {
  if (!votes) {
    return null;
  }

  return (
    <div className="audience-chart">
      <h4>Ý kiến khán giả trong trường quay</h4>
      <div className="audience-bars">
        {votes.map((percent, index) => (
          <div key={LETTERS[index]} className="audience-row">
            <span className="audience-label">{`${LETTERS[index]}: ${percent}%`}</span>
            <div className="audience-track">
              <div
                className="audience-bar"
                style={{ width: `${percent}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AudienceChart;
