import React from 'react';
import logo from "../images/logo.webp";

const Navabar = () => {
  return (
    <div className="navabar">

      <img src={logo} alt="logo" />

      <ul>
        <li>MENU</li>
        <li>LOCATION</li>
        <li>ABOUT</li>
        <li>CONTACT</li>
      </ul>

      <button className="btn1">LOGIN</button>

    </div>
  );
};

export default Navabar;