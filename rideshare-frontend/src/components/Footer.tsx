import React from 'react';
import '../styles/footer.css';

const Footer: React.FC = () => (
  <footer className="footer">
    <span>© {new Date().getFullYear()} RideShare. All rights reserved.</span>
  </footer>
);

export default Footer;
