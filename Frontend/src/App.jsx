import React from "react";
import './App.css'
import { Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import PrivateRoute from "./routers/PrivateRoute";
import { useDispatch, useSelector } from "react-redux";
import { fetchUser } from "./store/auth/authSlice";

// Страницы
import AuthPage from "./page/Auth/AuthPage";
import Home from "./page/Home";
import ResetPassword from './page/Auth/ResetPassword';
import VerifyCode from './page/Auth/VerifyCode';
import ChangePassword from './page/Auth/ChangePassword';
import Profile from "./page/Profile";


function App() {

  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    if (localStorage.getItem('access')) {
      dispatch(fetchUser());
    }
  }, [dispatch]);

  return (
    <Routes>
      {/* Публичный маршрут */}
      <Route path="/login" element={<AuthPage />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/verify-code" element={<VerifyCode />} />
      <Route path="/change-password" element={<ChangePassword />} />

      {/* Приватный маршрут */}
      {isAuthenticated && (
        <Route element={<PrivateRoute />}>
          <Route path="/" element={<Home />}></Route>
          <Route path="/profile/me" element={<Profile />}></Route>
        </Route>
      )}
    </Routes>
  );
}

export default App;
