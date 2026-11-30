import React from 'react';
import { formatMoney } from '../data';

const History = ({ history, onClearHistory }) => {
  if (history.length === 0) {
    return (
      <div className="card">
        <h2>Lịch sử các lượt chơi</h2>
        <p>Chưa có lượt chơi nào.</p>
      </div>
    );
  }

  const sortedHistory = [...history].sort((a, b) => b.prize - a.prize);
  const maxPrize = history.reduce(
    (max, item) => (item.prize > max ? item.prize : max),
    0
  );
  const totalPrize = history.reduce((sum, item) => sum + item.prize, 0);

  return (
    <div className="card">
      <div className="history-header">
        <h2>Lịch sử các lượt chơi</h2>
        <button
          type="button"
          className="btn btn-danger"
          onClick={onClearHistory}
        >
          Xóa lịch sử
        </button>
      </div>

      <div className="history-stats">
        <p>{`Số lượt chơi: ${history.length}`}</p>
        <p>{`Tiền thưởng cao nhất: ${formatMoney(maxPrize)}`}</p>
        <p>{`Tổng tiền thưởng: ${formatMoney(totalPrize)}`}</p>
      </div>

      <table className="data-table">
        <thead>
          <tr>
            <th>Người chơi</th>
            <th>Số câu đúng</th>
            <th>Tiền thưởng</th>
            <th>Thời gian</th>
          </tr>
        </thead>
        <tbody>
          {sortedHistory.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.correctCount}</td>
              <td>{formatMoney(item.prize)}</td>
              <td>{item.playedAt}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default History;
