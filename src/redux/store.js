// src/redux/store.js
import { legacy_createStore as createStore, combineReducers } from "redux";
import { todosReducer } from "./todosReducer";
import { themeReducer } from "./themeReducer";

// combineReducers will produce a root state shape like:
// {
//   todos: [...],
//   theme: "light"
// }

const rootReducer = combineReducers({
  todos: todosReducer,
  theme: themeReducer,
});

export const store = createStore(
  rootReducer,
  // For Redux DevTools in browser:
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__()
);
