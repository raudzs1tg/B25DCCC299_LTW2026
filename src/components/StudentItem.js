import React from 'react';

const StudentItem = ({ name, score }) => {
  const isPassed = score >= 5;
  const statusText = isPassed ? 'Đạt' : 'Trượt';
  const textColor = isPassed ? 'green' : 'red';

  return (
    <li style={{ color: textColor }}>
      {`Họ tên: ${name} - Điểm: ${score} (${statusText})`}
    </li>
  );
};

export default StudentItem;