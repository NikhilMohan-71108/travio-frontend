import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import LandingPage from "../pages/public/LandingPage";
import LoginPage from "../pages/public/LoginPage";
import RegisterPage from "../pages/public/RegisterPage";

// 👇 ADD THESE IMPORTS
import ProtectedRoute from "./ProtectedRoute";


import UserPage from "../pages/user/Dashboard";


const AppRoutes = () => {
  return (
    <BrowserRouter>

      <ToastContainer position="top-right" autoClose={3000} />

      <Routes>

        {/* PUBLIC ROUTES */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

       

        {/* 👤 USER ROUTE */}
        <Route
          path="/user"
          element={
            <ProtectedRoute role="USER">
              <UserPage />
            </ProtectedRoute>
          }
        />

       

      </Routes>

    </BrowserRouter>
  );
};

export default AppRoutes;