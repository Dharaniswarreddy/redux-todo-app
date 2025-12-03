// src/components/TodoItem.jsx
import React from "react";
import { useDispatch } from "react-redux";
import { toggleTodo, deleteTodo } from "../redux/actions";

const TodoItem = ({ todo }) => {
  const dispatch = useDispatch();

  const handleToggle = () => {
    dispatch(toggleTodo(todo.id));
  };

  const handleDelete = () => {
    dispatch(deleteTodo(todo.id));
  };

  return (
    <li className="todo-item">
      <span
        className={`todo-text ${todo.completed ? "completed" : ""}`}
        onClick={handleToggle}
      >
        {todo.text}
      </span>
      <button className="delete-btn" onClick={handleDelete}>
        ✕
      </button>
    </li>
  );
};

export default TodoItem;
