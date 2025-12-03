// src/redux/actions.js

// Action type constants
export const ADD_TODO = "ADD_TODO";
export const DELETE_TODO = "DELETE_TODO";
export const TOGGLE_TODO = "TOGGLE_TODO";
export const CLEAR_ALL = "CLEAR_ALL";

export const TOGGLE_THEME = "TOGGLE_THEME";

// Action creators

export const addTodo = (text) => ({
  type: ADD_TODO,
  payload: {
    id: Date.now(),       // simple unique id
    text,
  },
});

export const deleteTodo = (id) => ({
  type: DELETE_TODO,
  payload: id,
});

export const toggleTodo = (id) => ({
  type: TOGGLE_TODO,
  payload: id,
});

export const clearAllTodos = () => ({
  type: CLEAR_ALL,
});

export const toggleTheme = () => ({
  type: TOGGLE_THEME,
});
