import React from 'react';

const AnswerButton = ({ letter, text, state, disabled, onClick }) => {
  const className = `answer-btn ${state ? `answer-${state}` : ''}`.trim();

  return (
    <button
      type="button"
      className={className}
      disabled={disabled}
      onClick={onClick}
    >
      {`${letter}. ${text}`}
    </button>
  );
};

export default AnswerButton;
