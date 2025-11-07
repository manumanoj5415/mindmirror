import React from "react";
import { NavLink } from "react-router-dom";
import {
  FaBook,
  FaLeaf,
  FaWind,
  FaChartLine,
  FaBullseye,
  FaHome,
} from "react-icons/fa";
import "./Sidebar.css";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h2 className="logo">🧠 MindMirror</h2>
      <ul>
        <li>
          <NavLink to="/" className={({ isActive }) => (isActive ? "active" : "")}>
            <FaHome /> Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink to="/journal" className={({ isActive }) => (isActive ? "active" : "")}>
            <FaBook /> AI Journal
          </NavLink>
        </li>
        <li>
          <NavLink to="/meditations" className={({ isActive }) => (isActive ? "active" : "")}>
  <FaLeaf /> Meditations
</NavLink>

        </li>
        <li>
            <NavLink to="/Breathing" className={({ isActive }) => (isActive ? "active" : "")}>
  <FaLeaf /> Breathing
</NavLink>
         
        </li>
        <li>
               <NavLink to="/Progress" className={({ isActive }) => (isActive ? "active" : "")}>
  <FaLeaf /> Progress
</NavLink>
         
        </li>
        <li>
                         <NavLink to="/goals" className={({ isActive }) => (isActive ? "active" : "")}>
  <FaLeaf /> Goals
</NavLink>
            
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
