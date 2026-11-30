import React from 'react';

const Timer = ({ timeLeft }) => {
  const isDanger = timeLeft <= 10;

  return (
    <div className={isDanger ? 'timer timer-danger' : 'timer'}>
      {`Còn ${timeLeft} giây`}
    </div>
  );
};

export default Timer;
