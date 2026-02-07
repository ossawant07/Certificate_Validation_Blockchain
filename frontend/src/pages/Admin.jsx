import PortalCard from "../components/PortalCard";
import { Navigate } from "react-router-dom";

export default function Admin() 

 {
  if (!localStorage.getItem("admin")) {
    return <Navigate to="/admin-login" />;
  }
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center">
      <h1 className="text-3xl font-bold mb-10">Admin Panel</h1>

      <div className="flex gap-8">
        <PortalCard
          title="Register Student"
          description="Add new student to the system"
          path="/admin/register"
        />

        <PortalCard
          title="Issue Certificate"
          description="Upload marksheet and generate certificate"
          path="/admin/issue"
        />
      </div>
    </div>
  );
}
