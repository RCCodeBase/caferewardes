import { Navigate, Outlet } from "react-router-dom";
import { isScreenshotsVerified } from "../lib/session";

const ProtectedRoute = () => {
  if (!isScreenshotsVerified()) {
    return <Navigate to="/tasks" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
