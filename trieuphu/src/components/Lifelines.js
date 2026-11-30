import React from 'react';

const Lifelines = ({
  usedFifty,
  usedAudience,
  usedStop,
  disabled,
  onUseFifty,
  onUseAudience,
  onUseStop,
}) => {
  return (
    <div className="lifelines">
      <button
        type="button"
        className="btn lifeline-btn"
        disabled={disabled || usedFifty}
        onClick={onUseFifty}
      >
        50:50
      </button>
      <button
        type="button"
        className="btn lifeline-btn"
        disabled={disabled || usedAudience}
        onClick={onUseAudience}
      >
        Hỏi khán giả
      </button>
      <button
        type="button"
        className="btn btn-warning lifeline-btn"
        disabled={disabled || usedStop}
        onClick={onUseStop}
      >
        Dừng cuộc chơi
      </button>
    </div>
  );
};

export default Lifelines;
