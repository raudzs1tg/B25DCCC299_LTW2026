import React from 'react';

const AnswerButton = ({ letter, text, state, hidden, disabled, onClick }) => {
  if (hidden) {
    return (
      <button
        type="button"
        className="answer-btn answer-hidden"
        disabled
        aria-hidden="true"
      />
    );
  }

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
