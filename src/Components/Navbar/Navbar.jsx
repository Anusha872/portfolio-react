import React from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h1 className="logo">My Portfolio</h1>
      <ul className="nav-menu">
        <li>
          <NavLink to="/">Home</NavLink>
        </li>

        <li>
          <NavLink to="/about">About Me</NavLink>
        </li>

        <li>
          <NavLink to="/services">Services</NavLink>
        </li>


         <li>
          <NavLink to="/mywork">My Work</NavLink>
        </li>
        
        <li>
          <NavLink to="/contact">Contact</NavLink>
        </li>

        
      </ul>
      <button className="nav-connect">Connect With Me</button>
    </nav>
  );
};

export default Navbar;
