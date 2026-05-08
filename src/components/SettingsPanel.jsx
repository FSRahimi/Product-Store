import { useContext } from "react";
import { SettingsContext } from "../context/SettingsContext";

function SettingsPanel() {
  const { state, dispatch } = useContext(SettingsContext);

  return (
    <div>
      <button onClick={() => dispatch({ type: "TOGGLE_THEME" })}>
        Toggle Theme
      </button>

      <button onClick={() => dispatch({ type: "TOGGLE_VIEW" })}>
        Change View
      </button>
    </div>
  );
}

export default SettingsPanel;
