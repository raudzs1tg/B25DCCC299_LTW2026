import React, { useEffect, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { TIME_PER_QUESTION } from '../data';
import { calcPrize } from '../utils';
import QuestionCard from '../components/QuestionCard';
import Timer from '../components/Timer';
import MoneyLadder from '../components/MoneyLadder';

const Play = ({ questions, playerName }) => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [status, setStatus] = useState('answering');
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [timeLeft, setTimeLeft] = useState(TIME_PER_QUESTION);

  const trimmedName = playerName.trim();
  const currentQuestion = questions[currentIndex];

  useEffect(() => {
    if (!trimmedName || !currentQuestion || status !== 'answering') {
      return undefined;
    }

    const intervalId = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, [trimmedName, currentQuestion, status, currentIndex]);

  useEffect(() => {
    if (!trimmedName || !currentQuestion) {
      return;
    }

    if (status === 'answering' && timeLeft === 0) {
      const prize = calcPrize(currentIndex, 'timeout');
      navigate('/result', {
        replace: true,
        state: {
          name: trimmedName,
          prize,
          correctCount: currentIndex,
          reason: 'timeout',
        },
      });
    }
  }, [trimmedName, currentQuestion, status, timeLeft, currentIndex, navigate]);

  useEffect(() => {
    if (!trimmedName || !currentQuestion) {
      return undefined;
    }

    if (status === 'locked') {
      const revealTimer = setTimeout(() => {
        setStatus('revealed');
      }, 1000);

      return () => {
        clearTimeout(revealTimer);
      };
    }

    if (status === 'revealed') {
      const nextTimer = setTimeout(() => {
        const isCorrect = selectedIndex === currentQuestion.answer;

        if (isCorrect) {
          const nextCorrectCount = currentIndex + 1;
          if (nextCorrectCount >= questions.length) {
            const prize = calcPrize(nextCorrectCount, 'win');
            navigate('/result', {
              replace: true,
              state: {
                name: trimmedName,
                prize,
                correctCount: nextCorrectCount,
                reason: 'win',
              },
            });
          } else {
            setCurrentIndex(nextCorrectCount);
            setSelectedIndex(null);
            setTimeLeft(TIME_PER_QUESTION);
            setStatus('answering');
          }
        } else {
          const prize = calcPrize(currentIndex, 'wrong');
          navigate('/result', {
            replace: true,
            state: {
              name: trimmedName,
              prize,
              correctCount: currentIndex,
              reason: 'wrong',
            },
          });
        }
      }, 2000);

      return () => {
        clearTimeout(nextTimer);
      };
    }

    return undefined;
  }, [
    trimmedName,
    currentQuestion,
    status,
    selectedIndex,
    currentIndex,
    questions.length,
    navigate,
  ]);

  if (!trimmedName) {
    return <Navigate to="/" replace />;
  }

  if (!currentQuestion) {
    return (
      <div className="card">
        <p>Không có dữ liệu câu hỏi.</p>
      </div>
    );
  }

  const handleSelectAnswer = (index) => {
    if (status !== 'answering') {
      return;
    }
    setSelectedIndex(index);
    setStatus('locked');
  };

  return (
    <div className="play-layout">
      <div className="play-main card">
        <div className="play-topbar">
          <span className="player-badge">{`Người chơi: ${trimmedName}`}</span>
          <Timer timeLeft={timeLeft} />
        </div>

        <QuestionCard
          question={currentQuestion}
          currentIndex={currentIndex}
          totalQuestions={questions.length}
          selectedIndex={selectedIndex}
          status={status}
          onSelect={handleSelectAnswer}
        />
      </div>

      <MoneyLadder currentIndex={currentIndex} />
    </div>
  );
};

export default Play;
