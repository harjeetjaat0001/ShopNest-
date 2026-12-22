
import { Outlet } from "react-router-dom";
import Sidebar from "./components/Sidebar.jsx";
import AdminNavbar from "./components/AdminNavbar.jsx";
import "./AdminLayout.css";

const AdminLayout = () => {
  return (
    <div className="admin-layout">
      <Sidebar />

      <div className="admin-main">
        <AdminNavbar />

        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
