import React, { useState } from 'react';
import StudentList from './components/StudentList';

const App = () => {
  const [students, setStudents] = useState([
    { name: 'Nguyễn Văn A', score: 8.5 },
    { name: 'Trần Thị B', score: 4 }
  ]);

  const [newName, setNewName] = useState('');
  const [newScore, setNewScore] = useState('');

  const handleAddStudent = () => {
    if (newName.trim() !== '' && newScore.trim() !== '') {
      const newStudent = { name: newName, score: parseFloat(newScore) };
      setStudents([...students, newStudent]);
      setNewName('');
      setNewScore('');
    }
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1 style={{ color: 'red' }}>Xin chao!!!</h1>
      <h2 style={{ color: 'red' }}>Quản lý điểm sinh viên</h2>

      <div style={{ marginBottom: '20px' }}>
        <input
          type="text"
          placeholder="Tên sinh viên"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          style={{ marginRight: '5px' }}
        />
        <input
          type="number"
          placeholder="Điểm số"
          value={newScore}
          onChange={(e) => setNewScore(e.target.value)}
          style={{ marginRight: '5px' }}
        />
        <button onClick={handleAddStudent}>Thêm sinh viên</button>
      </div>

      <StudentList students={students} />
    </div>
  );
};

export default App;