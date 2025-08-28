import React from 'react';
// import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
// import { clearCredentials } from '../store/authSlice';
import '../styles/header.css';

const Header: React.FC = () => {
//   const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    // dispatch(clearCredentials());
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="header-child">
        <div className="header-logo">BarkatSpaces</div>
      <button className="header-logout" onClick={handleLogout}>Logout</button>
      </div>
    </header>
  );
};

export default Header;

