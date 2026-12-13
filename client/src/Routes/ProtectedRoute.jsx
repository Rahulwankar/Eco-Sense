
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ children, allowedRoles = [] }) => {

  const token = localStorage.getItem("access_token");

  const userData = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  // Check whether user is logged in
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // Check whether user data exists
  if (!userData || !userData.UserRole) {
    return <Navigate to="/unauthorized" replace />;
  }

  // Get user role
  const role = userData.UserRole.toLowerCase();

  // Check user permissions
  const permittedRoles = allowedRoles.map(
    (r) => r.toLowerCase()
  );

  if (!permittedRoles.includes(role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

export default ProtectedRoute;
