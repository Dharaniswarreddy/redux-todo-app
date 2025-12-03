// src/App.jsx
import React from "react";
import { useSelector } from "react-redux";
import ThemeToggle from "./components/ThemeToggle";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import ClearAllButton from "./components/ClearAllButton";

const App = () => {
  // Read theme from Redux
  const theme = useSelector((state) => state.theme); // "light" or "dark"

  return (
    <div className={`app ${theme}`}>
      <div className="app-container">
        <header className="app-header">
          <h1>Redux TODO App</h1>
          <ThemeToggle />
        </header>

        <main>
          <TodoForm />
          <TodoList />
          <ClearAllButton />
        </main>
      </div>
    </div>
  );
};

export default App;
