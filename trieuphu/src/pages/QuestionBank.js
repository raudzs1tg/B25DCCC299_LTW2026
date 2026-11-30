import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { LEVELS } from '../data';

const QuestionBank = ({ questions }) => {
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [searchText, setSearchText] = useState('');

  const handleLevelChange = (e) => {
    setSelectedLevel(e.target.value);
  };

  const handleSearchChange = (e) => {
    setSearchText(e.target.value);
  };

  const normalizedQuery = searchText.trim().toLowerCase();

  const filteredQuestions = questions.filter((q) => {
    const matchesLevel =
      selectedLevel === 'all' || q.level === Number(selectedLevel);
    const matchesSearch = q.question.toLowerCase().includes(normalizedQuery);
    return matchesLevel && matchesSearch;
  });

  return (
    <div className="card">
      <h2>Ngân hàng câu hỏi</h2>

      <div className="filter-bar">
        <label htmlFor="level-filter">Mức độ:</label>
        <select
          id="level-filter"
          value={selectedLevel}
          onChange={handleLevelChange}
        >
          <option value="all">Tất cả</option>
          <option value="1">Dễ</option>
          <option value="2">Trung bình</option>
          <option value="3">Khó</option>
        </select>

        <input
          type="text"
          placeholder="Tìm kiếm theo nội dung câu hỏi..."
          value={searchText}
          onChange={handleSearchChange}
        />
      </div>

      <p>{`Có ${filteredQuestions.length} câu hỏi`}</p>

      <table className="data-table">
        <thead>
          <tr>
            <th>STT</th>
            <th>Mức độ</th>
            <th>Câu hỏi</th>
          </tr>
        </thead>
        <tbody>
          {filteredQuestions.map((q) => (
            <tr key={q.id}>
              <td>{q.id}</td>
              <td>{LEVELS[q.level]}</td>
              <td>
                <Link to={`/questions/${q.id}`} className="question-link">
                  {q.question}
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default QuestionBank;
