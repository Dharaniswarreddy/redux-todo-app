// src/components/ThemeToggle.jsx
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { toggleTheme } from "../redux/actions";

const ThemeToggle = () => {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme);

  const handleClick = () => {
    dispatch(toggleTheme());
  };

  return (
    <button className="theme-toggle-btn" onClick={handleClick}>
      {theme === "light" ? "Switch to Dark Mode" : "Switch to Light Mode"}
    </button>
  );
};

export default ThemeToggle;
