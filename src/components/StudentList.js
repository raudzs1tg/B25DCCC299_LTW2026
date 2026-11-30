import React from 'react';
import StudentItem from './StudentItem';

const StudentList = ({ students }) => {
  return (
    <ul>
      {students.map((student, index) => (
        <StudentItem 
          key={index} 
          name={student.name} 
          score={student.score} 
        />
      ))}
    </ul>
  );
};

export default StudentList;