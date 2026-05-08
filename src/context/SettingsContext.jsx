import { createContext, useReducer } from "react";
import { settingsReducer, initialState } from "./settingsReducer";

// IMPORTANT → export this
export const SettingsContext = createContext();

function SettingsProvider({ children }) {
  const [state, dispatch] = useReducer(settingsReducer, initialState);

  return (
    <SettingsContext.Provider value={{ state, dispatch }}>
      {children}
    </SettingsContext.Provider>
  );
}

// export provider
export default SettingsProvider;
