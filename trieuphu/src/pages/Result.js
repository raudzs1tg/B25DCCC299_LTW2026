import React from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { formatMoney } from '../data';

const REASON_MESSAGES = {
  win: 'Chúc mừng! Bạn đã trở thành triệu phú',
  wrong: 'Rất tiếc, bạn đã trả lời sai',
  timeout: 'Hết giờ!',
  stop: 'Bạn đã dừng cuộc chơi',
};

const Result = () => {
  const location = useLocation();
  const navigate = useNavigate();

  if (!location.state) {
    return <Navigate to="/" replace />;
  }

  const { name, prize, correctCount, reason } = location.state;
  const heading = REASON_MESSAGES[reason] || 'Kết thúc lượt chơi';

  return (
    <div className="card result-card">
      <h2>{heading}</h2>

      <div className="result-summary">
        <p>{`Người chơi: ${name}`}</p>
        <p>{`Số câu trả lời đúng: ${correctCount}`}</p>
        <p className="result-prize">{`Tiền thưởng: ${formatMoney(prize)}`}</p>
      </div>

      <div className="result-actions">
        <button
          type="button"
          className="btn"
          onClick={() => navigate('/play')}
        >
          Chơi lại
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={() => navigate('/')}
        >
          Về trang chủ
        </button>
      </div>
    </div>
  );
};

export default Result;
