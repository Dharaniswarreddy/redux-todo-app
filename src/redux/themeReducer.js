// src/redux/themeReducer.js
import { TOGGLE_THEME } from "./actions";

// State shape: "light" | "dark"

const initialThemeState = "light";

export const themeReducer = (state = initialThemeState, action) => {
  switch (action.type) {
    case TOGGLE_THEME:
      return state === "light" ? "dark" : "light";

    default:
      return state;
  }
};
