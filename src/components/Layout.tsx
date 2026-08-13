import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

const Layout = () => {
  return (
    <div className="h-screen flex flex-col ">
      <Navbar />
      <div className="flex-1 bg-gradient overflow-hidden">
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;
