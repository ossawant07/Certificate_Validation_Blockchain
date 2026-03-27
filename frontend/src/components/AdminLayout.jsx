import { Outlet, Navigate } from "react-router-dom";
import Sidebar from "./Sidebar";

export default function AdminLayout() {
  if (!localStorage.getItem("admin")) {
    return <Navigate to="/admin-login" replace />;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans text-gray-900 selection:bg-indigo-100 selection:text-indigo-900">
      <Sidebar />
      <main className="flex-1 p-8 overflow-y-auto h-screen relative">
        <div className="max-w-6xl mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
