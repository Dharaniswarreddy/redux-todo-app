// src/redux/todosReducer.js
import { ADD_TODO, DELETE_TODO, TOGGLE_TODO, CLEAR_ALL } from "./actions";

// State shape for this reducer: an array of todo objects
// Root state will be: { todos: [...], theme: "light" }

const initialTodosState = [];

// Each todo: { id, text, completed: boolean }

export const todosReducer = (state = initialTodosState, action) => {
  switch (action.type) {
    case ADD_TODO: {
      const newTodo = {
        id: action.payload.id,
        text: action.payload.text,
        completed: false,
      };

      // IMMUTABILITY: return new array, don't modify state directly
      return [...state, newTodo];
    }

    case DELETE_TODO: {
      // Filter out todo by id
      return state.filter((todo) => todo.id !== action.payload);
    }

    case TOGGLE_TODO: {
      // Map to new array, toggle only matching todo
      return state.map((todo) =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo
      );
    }

    case CLEAR_ALL: {
      return [];
    }

    default:
      return state;
  }
};
