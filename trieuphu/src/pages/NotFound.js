import React from 'react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="card">
      <h2>404 - Không tìm thấy trang</h2>
      <p>Đường dẫn bạn truy cập không tồn tại.</p>
      <Link to="/" className="question-link">
        Về trang chủ
      </Link>
    </div>
  );
};

export default NotFound;
