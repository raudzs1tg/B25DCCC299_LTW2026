import React from 'react';
import { PRIZES, MILESTONES, formatMoney } from '../data';

const MoneyLadder = ({ currentIndex }) => {
  const ladderItems = [...PRIZES]
    .map((prize, index) => ({
      questionNumber: index + 1,
      prize,
    }))
    .reverse();

  return (
    <div className="money-ladder">
      <h4>Thang tiền thưởng</h4>
      <ul className="ladder-list">
        {ladderItems.map(({ questionNumber, prize }) => {
          const isCurrent = questionNumber === currentIndex + 1;
          const isMilestone = MILESTONES.includes(questionNumber);
          const itemClass = [
            'ladder-item',
            isCurrent ? 'ladder-current' : '',
            isMilestone ? 'ladder-milestone' : '',
          ]
            .filter(Boolean)
            .join(' ');

          return (
            <li key={questionNumber} className={itemClass}>
              <span>{`Câu ${questionNumber}`}</span>
              <span>{formatMoney(prize)}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default MoneyLadder;
