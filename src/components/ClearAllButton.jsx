// src/components/ClearAllButton.jsx
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearAllTodos } from "../redux/actions";

const ClearAllButton = () => {
  const dispatch = useDispatch();
  const todos = useSelector((state) => state.todos);

  if (todos.length === 0) return null; // hide if no todos

  const handleClear = () => {
    if (confirm("Are you sure you want to clear all todos?")) {
      dispatch(clearAllTodos());
    }
  };

  return (
    <button className="clear-all-btn" onClick={handleClear}>
      Clear All
    </button>
  );
};

export default ClearAllButton;
