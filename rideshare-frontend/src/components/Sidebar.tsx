import React from "react";
import { NavLink } from "react-router-dom"; // <-- import this
import "../styles/sidebar.css";

type SidebarProps = {
  collapsed: boolean;
  onToggle: () => void;
};

const Sidebar: React.FC<SidebarProps> = ({ collapsed, onToggle }) => (
  <aside
    className={`sidebar${collapsed ? " collapsed" : ""}`}
    style={{
      width: collapsed ? 120 : 240,
      transition: "width 0.3s",
      minHeight: "100vh",
    }}
  >
    <button
      style={{
        display: "flex",
        alignItems: "end",
        justifyContent: "end",
        cursor: "pointer",
        width: "100%",
        background: "transparent",
        border: "none",
      }}
      onClick={onToggle}
    >
      {collapsed ? (
        <span style={{ fontSize: 24, color: "white" }}>▶</span>
      ) : (
        <span style={{ fontSize: 24, color: "white" }}>◀</span>
      )}
    </button>
   
    <nav className="sidebar-nav">
      <NavLink
        to="/"
        className={({ isActive }) => `sidebar-link ${isActive ? "active" : ""}`}
        end
      >
        Home
      </NavLink>
      <hr
        style={{
          border: "none",
          borderTop: "1px solid white",
          margin: "16px 0",
        }}
      />
      <NavLink
        to="/about"
        className={({ isActive }) => `sidebar-link ${isActive ? "active" : ""}`}
      >
        About
      </NavLink>
      <hr
        style={{
          border: "none",
          borderTop: "1px solid white",
          margin: "16px 0",
        }}
      />
      <NavLink
        to="/dashboard"
        className={({ isActive }) => `sidebar-link ${isActive ? "active" : ""}`}
      >
        Dashboard
      </NavLink>
    </nav>
  </aside>
);

export default Sidebar;
