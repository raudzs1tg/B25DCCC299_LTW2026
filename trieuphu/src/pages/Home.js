import React from 'react';
import { useNavigate } from 'react-router-dom';
import { PRIZES, TIME_PER_QUESTION, formatMoney } from '../data';

const Home = ({ playerName, setPlayerName, history }) => {
  const navigate = useNavigate();

  const bestRecord =
    history.length > 0
      ? history.reduce(
          (best, item) => (item.prize > best.prize ? item : best),
          history[0]
        )
      : null;

  const handleNameChange = (e) => {
    setPlayerName(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!playerName.trim()) {
      return;
    }
    navigate('/play');
  };

  return (
    <div className="card home-card">
      <h1>Ai là triệu phú</h1>
      <p className="subtitle">Phiên bản Lập trình Web</p>

      {bestRecord && (
        <p className="record-banner">
          {`Kỷ lục: ${formatMoney(bestRecord.prize)} – ${bestRecord.name}`}
        </p>
      )}

      <div className="rules-box">
        <h3>Luật chơi</h3>
        <ul>
          <li>{`Gồm 15 câu hỏi trắc nghiệm về HTML, CSS, ES6 và React.`}</li>
          <li>{`Mỗi câu hỏi có ${TIME_PER_QUESTION} giây để trả lời; hết giờ được tính như trả lời sai.`}</li>
          <li>{`Câu 5 (${formatMoney(PRIZES[4])}), câu 10 (${formatMoney(PRIZES[9])}) và câu 15 (${formatMoney(PRIZES[14])}) là các mốc an toàn.`}</li>
          <li>{`Có 3 quyền trợ giúp: 50:50, Hỏi khán giả và Dừng cuộc chơi.`}</li>
          <li>{`Trả lời đúng cả 15 câu để giành giải thưởng cao nhất ${formatMoney(PRIZES[PRIZES.length - 1])}.`}</li>
        </ul>
      </div>

      <form className="start-form" onSubmit={handleSubmit}>
        <label htmlFor="player-name">Tên người chơi</label>
        <input
          id="player-name"
          type="text"
          placeholder="Nhập tên của bạn..."
          value={playerName}
          onChange={handleNameChange}
        />
        <button
          type="submit"
          className="btn"
          disabled={!playerName.trim()}
        >
          Bắt đầu
        </button>
      </form>
    </div>
  );
};

export default Home;
