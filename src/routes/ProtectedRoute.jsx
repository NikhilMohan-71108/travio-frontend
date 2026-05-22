import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, role }) => {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");

  // 1. If there's no token, bounce to landing page
  if (!token) {
    return <Navigate to="/" replace />;
  }

  // 2. Make the check case-insensitive by turning both sides to uppercase
  if (role && userRole?.toUpperCase() !== role.toUpperCase()) {
    console.log(`Access Denied! Route needs: ${role}, LocalStorage has: ${userRole}`);
    return <Navigate to="/" replace />;
  }

  // 3. Everything matches perfectly, allow the page to load
  return children;
};

export default ProtectedRoute;