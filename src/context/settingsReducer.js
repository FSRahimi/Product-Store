export const initialState = {
  darkMode: false,
  view: "grid",
  selectedCategory: "all"
};

export function settingsReducer(state, action) {
  switch (action.type) {
    case "TOGGLE_THEME":
      return {
        ...state,
        darkMode: !state.darkMode
      };

    case "TOGGLE_VIEW":
      return {
        ...state,
        view: state.view === "grid" ? "list" : "grid"
      };

    case "SET_CATEGORY":
      return {
        ...state,
        selectedCategory: action.payload
      };

    default:
      return state;
  }
}
