import React from 'react';
import { NavLink } from 'react-router-dom';
import './Dashboardsidebar.css';

const Dashboardsidebar = () => {
  const menuItems = [
    { name: "User Profile", path: "/profile" },
    { name: "Current Topics", path: "/topics" },
    { name: "Discover", path: "/p/discover" },
    { name: "Community", path: "/p/community" },
    { name: "Settings", path: "/settings" }
  ];

  return (
    <aside className="dashboard-sidebar">
      <ul className="sidebar-menu">
        {menuItems.map((item, index) => (
          <li key={index}>
            <NavLink 
              to={item.path} 
              className={({ isActive }) => isActive ? "sidebar-item active" : "sidebar-item"}
            >
              {item.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Dashboardsidebar;