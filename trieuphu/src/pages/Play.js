import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { LETTERS, TIME_PER_QUESTION } from '../data';
import {
  calcPrize,
  generateAudienceVotes,
  pickHiddenOptions,
} from '../utils';
import QuestionCard from '../components/QuestionCard';
import Timer from '../components/Timer';
import MoneyLadder from '../components/MoneyLadder';
import Lifelines from '../components/Lifelines';
import AudienceChart from '../components/AudienceChart';

const Play = ({ questions, playerName, onGameEnd }) => {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [status, setStatus] = useState('answering');
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [timeLeft, setTimeLeft] = useState(TIME_PER_QUESTION);

  const [usedFifty, setUsedFifty] = useState(false);
  const [usedAudience, setUsedAudience] = useState(false);
  const [usedStop, setUsedStop] = useState(false);
  const [hiddenOptions, setHiddenOptions] = useState([]);
  const [audienceVotes, setAudienceVotes] = useState(null);

  const hasEndedRef = useRef(false);

  const trimmedName = playerName.trim();
  const currentQuestion = questions[currentIndex];

  const finishGame = useCallback(
    (correctCount, reason) => {
      if (hasEndedRef.current) {
        return;
      }
      hasEndedRef.current = true;

      const prize = calcPrize(correctCount, reason);
      onGameEnd({
        id: Date.now(),
        name: trimmedName,
        prize,
        correctCount,
        playedAt: new Date().toLocaleString('vi-VN'),
      });

      navigate('/result', {
        replace: true,
        state: {
          name: trimmedName,
          prize,
          correctCount,
          reason,
        },
      });
    },
    [navigate, onGameEnd, trimmedName]
  );

  const handleSelectAnswer = useCallback(
    (index) => {
      if (status !== 'answering' || hiddenOptions.includes(index)) {
        return;
      }
      setSelectedIndex(index);
      setStatus('locked');
    },
    [status, hiddenOptions]
  );

  // Tiêu đề tab trình duyệt
  useEffect(() => {
    if (!trimmedName || !currentQuestion) {
      return undefined;
    }

    document.title = `Câu ${currentIndex + 1}/${questions.length} – ${trimmedName}`;

    return () => {
      document.title = 'Ai là triệu phú';
    };
  }, [trimmedName, currentQuestion, currentIndex, questions.length]);

  // Đồng hồ đếm ngược 30 giây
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

  // Xử lý hết giờ
  useEffect(() => {
    if (!trimmedName || !currentQuestion) {
      return;
    }

    if (status === 'answering' && timeLeft === 0) {
      finishGame(currentIndex, 'timeout');
    }
  }, [trimmedName, currentQuestion, status, timeLeft, currentIndex, finishGame]);

  // Chờ 1 giây lộ kết quả, 2 giây sang câu tiếp theo hoặc kết thúc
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
            finishGame(nextCorrectCount, 'win');
          } else {
            setCurrentIndex(nextCorrectCount);
            setSelectedIndex(null);
            setHiddenOptions([]);
            setAudienceVotes(null);
            setTimeLeft(TIME_PER_QUESTION);
            setStatus('answering');
          }
        } else {
          finishGame(currentIndex, 'wrong');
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
    finishGame,
  ]);

  // Phím tắt A, B, C, D
  useEffect(() => {
    if (!trimmedName || !currentQuestion) {
      return undefined;
    }

    const handleKey = (e) => {
      if (status !== 'answering') {
        return;
      }
      const key = e.key.toUpperCase();
      const optionIndex = LETTERS.indexOf(key);
      if (optionIndex === -1 || hiddenOptions.includes(optionIndex)) {
        return;
      }
      handleSelectAnswer(optionIndex);
    };

    window.addEventListener('keydown', handleKey);

    return () => {
      window.removeEventListener('keydown', handleKey);
    };
  }, [trimmedName, currentQuestion, status, hiddenOptions, handleSelectAnswer]);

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

  const handleUseFifty = () => {
    if (usedFifty || status !== 'answering') {
      return;
    }
    setUsedFifty(true);
    setHiddenOptions(pickHiddenOptions(currentQuestion.answer));
  };

  const handleUseAudience = () => {
    if (usedAudience || status !== 'answering') {
      return;
    }
    setUsedAudience(true);
    setAudienceVotes(
      generateAudienceVotes(currentQuestion.answer, hiddenOptions)
    );
  };

  const handleUseStop = () => {
    if (usedStop || status !== 'answering') {
      return;
    }
    setUsedStop(true);
    finishGame(currentIndex, 'stop');
  };

  return (
    <div className="play-layout">
      <div className="play-main card">
        <div className="play-topbar">
          <span className="player-badge">{`Người chơi: ${trimmedName}`}</span>
          <Timer timeLeft={timeLeft} />
        </div>

        <Lifelines
          usedFifty={usedFifty}
          usedAudience={usedAudience}
          usedStop={usedStop}
          disabled={status !== 'answering'}
          onUseFifty={handleUseFifty}
          onUseAudience={handleUseAudience}
          onUseStop={handleUseStop}
        />

        <AudienceChart votes={audienceVotes} />

        <QuestionCard
          question={currentQuestion}
          currentIndex={currentIndex}
          totalQuestions={questions.length}
          selectedIndex={selectedIndex}
          status={status}
          hiddenOptions={hiddenOptions}
          onSelect={handleSelectAnswer}
        />

        <p className="shortcut-hint">
          Mẹo: Nhấn phím A, B, C, D trên bàn phím để chọn nhanh đáp án.
        </p>
      </div>

      <MoneyLadder currentIndex={currentIndex} />
    </div>
  );
};

export default Play;
