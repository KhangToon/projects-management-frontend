import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaProjectDiagram, FaTasks, FaHome, FaCog } from 'react-icons/fa';
import './Sidebar.css';

const Sidebar = () => {
    return (
        <div className="sidebar glass-panel">
            <div className="sidebar-header">
                <h2>PM System</h2>
            </div>
            <nav className="sidebar-nav">
                <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
                    <FaHome className="icon" /> Dashboard
                </NavLink>
                <NavLink to="/projects" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
                    <FaProjectDiagram className="icon" /> Projects
                </NavLink>
                <NavLink to="/tasks" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
                    <FaTasks className="icon" /> My Tasks
                </NavLink>
                <NavLink to="/settings" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
                    <FaCog className="icon" /> Settings
                </NavLink>
            </nav>
        </div>
    );
};

export default Sidebar;
