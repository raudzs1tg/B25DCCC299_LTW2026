import React from 'react';
import { Outlet } from 'react-router-dom';
import NavBar from './NavBar';

const Layout = ({ loading, error }) => {
  return (
    <div>
      <NavBar />
      <main className="app-container">
        {loading ? (
          <p className="status-message">Đang tải câu hỏi...</p>
        ) : error ? (
          <p className="status-message status-error">{error}</p>
        ) : (
          <Outlet />
        )}
      </main>
    </div>
  );
};

export default Layout;
