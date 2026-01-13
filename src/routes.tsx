import React from "react";
import { Routes, Route, Navigate } from "react-router";
import LoginPage from "./pages/auth/login.page";
import RegisterPage from "./pages/auth/register.page";
import AuthLayout from "./layouts/auth.layout";
import AppLayout from "./layouts/app.layout";
import InsuracePage from "./pages/insurances/insurances.page";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="auth" element={<AuthLayout />}>
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
      </Route>
      <Route path="insurances" element={<AppLayout />}>
        <Route path="" element={<InsuracePage />} />
      </Route>
      <Route path="*" element={<Navigate to="/insurances" />} />
    </Routes>
  );
};

export default AppRoutes;
