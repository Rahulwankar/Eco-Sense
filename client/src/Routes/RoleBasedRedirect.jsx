
import { Navigate } from "react-router-dom";

const RoleBasedRedirect = () => {

  const userData = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  const role = userData?.UserRole?.toLowerCase();

  switch (role) {

    case "admin":
      return <Navigate to="/admin/dashboard" replace />;

    case "technician":
      return <Navigate to="/technician/dashboard" replace />;

    case "user":
      return <Navigate to="/user/dashboard" replace />;

    default:
      return <Navigate to="/login" replace />;
  }
};

export default RoleBasedRedirect;
