import { useEffect, useMemo, useReducer, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import Home from "./components/Home";
import { initialAttendances } from "./data/data";
import useLocalStorage from "./hooks/useLocalStorage";

const attendanceActions = {
  DELETE: "DELETE",
  TOGGLE_STATUS: "TOGGLE_STATUS",
};

function attendanceReducer(state, action) {
  switch (action.type) {
    case attendanceActions.DELETE:
      return state.filter((attendance) => attendance.id !== action.payload);
    case attendanceActions.TOGGLE_STATUS:
      return state.map((attendance) =>
        attendance.id === action.payload
          ? {
              ...attendance,
              status: attendance.status === "PRESENT" ? "ABSENT" : "PRESENT",
            }
          : attendance
      );
    default:
      return state;
  }
}

function App() {
  const [savedAttendances, setSavedAttendances] = useLocalStorage(
    "fer202-attendances",
    initialAttendances
  );
  const [attendances, dispatch] = useReducer(
    attendanceReducer,
    savedAttendances
  );
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    setSavedAttendances(attendances);
  }, [attendances, setSavedAttendances]);

  const appClassName = useMemo(
    () => (isDarkMode ? "app app-dark" : "app"),
    [isDarkMode]
  );

  const handleDelete = (id) => {
    const shouldDelete = window.confirm("Bạn có chắc muốn xóa bản ghi này?");

    if (!shouldDelete) {
      return;
    }

    dispatch({ type: attendanceActions.DELETE, payload: id });
  };

  const handleToggleStatus = (id) => {
    dispatch({ type: attendanceActions.TOGGLE_STATUS, payload: id });
  };

  return (
    <div className={appClassName}>
      <Home
        data={attendances}
        onDelete={handleDelete}
        onToggleStatus={handleToggleStatus}
        isDarkMode={isDarkMode}
        onToggleTheme={() => setIsDarkMode((currentMode) => !currentMode)}
      />
    </div>
  );
}

export default App;
