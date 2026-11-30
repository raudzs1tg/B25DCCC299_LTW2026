import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { LEVELS, LETTERS } from '../data';

const QuestionDetail = ({ questions }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const question = questions.find((q) => q.id === Number(id));

  const handleBack = () => {
    navigate(-1);
  };

  if (!question) {
    return (
      <div className="card">
        <h2>Không tìm thấy câu hỏi</h2>
        <button type="button" className="btn btn-secondary" onClick={handleBack}>
          Quay lại
        </button>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>{`Câu hỏi số ${question.id} (${LEVELS[question.level]})`}</h2>
      <p>{question.question}</p>

      <ul className="detail-options">
        {question.options.map((option, index) => {
          const isCorrect = index === question.answer;
          return (
            <li
              key={`${question.id}-${index}`}
              className={isCorrect ? 'detail-option correct' : 'detail-option'}
            >
              {`${LETTERS[index]}. ${option}${isCorrect ? ' (Đáp án đúng)' : ''}`}
            </li>
          );
        })}
      </ul>

      <button type="button" className="btn btn-secondary" onClick={handleBack}>
        Quay lại
      </button>
    </div>
  );
};

export default QuestionDetail;
