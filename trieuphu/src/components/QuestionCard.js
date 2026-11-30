import React from 'react';
import { LETTERS } from '../data';
import AnswerButton from './AnswerButton';

const QuestionCard = ({
  question,
  currentIndex,
  totalQuestions,
  selectedIndex,
  status,
  onSelect,
}) => {
  const getButtonState = (index) => {
    if (status === 'locked' && selectedIndex === index) {
      return 'locked';
    }
    if (status === 'revealed') {
      if (index === question.answer) {
        return 'correct';
      }
      if (index === selectedIndex && selectedIndex !== question.answer) {
        return 'wrong';
      }
    }
    return '';
  };

  return (
    <div className="question-card">
      <div className="question-header">
        {`Câu ${currentIndex + 1}/${totalQuestions}`}
      </div>
      <h3 className="question-text">{question.question}</h3>
      <div className="answers-grid">
        {question.options.map((option, index) => (
          <AnswerButton
            key={`${question.id}-${index}`}
            letter={LETTERS[index]}
            text={option}
            state={getButtonState(index)}
            disabled={status !== 'answering'}
            onClick={() => onSelect(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default QuestionCard;
