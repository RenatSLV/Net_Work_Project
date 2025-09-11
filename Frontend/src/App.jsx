import './App.css'
import { Routes, Route } from "react-router-dom";
import { useSelector } from "react-redux";
import PrivateRoute from "./routers/PrivateRoute";

// Страницы
import LogIn from "./page/LogIn";
import Home from "./page/Home";

function App() {
  const { isAuthenticated } = useSelector((state) => state.auth);

  return (
    <Routes>
      {/* Публичный маршрут */}
      <Route path="/login" element={<LogIn />} />

      {/* Приватный маршрут */}
      <Route
        path="/"
        element={
          <PrivateRoute>
            <Home />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}

export default App;
