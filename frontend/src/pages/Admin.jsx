import PortalCard from "../components/PortalCard";
import { UserPlus, FileBadge, AppWindow } from "lucide-react";

export default function Admin() {
  return (
    <div className="animate-fade-in-up pb-10">
      <div className="mb-8 border-b border-gray-200 pb-5">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Dashboard Overview</h1>
        <p className="text-gray-500 mt-2">Manage blockchain activities, student registrations, and certificate issuance.</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <PortalCard
          title="Register Student"
          description="Enroll a new student into the system to allow them to receive blockchain verifications."
          path="/admin/register"
          icon={UserPlus}
        />

        <PortalCard
          title="Issue Certificate"
          description="Upload academic marksheets and mint an immutable certificate on the Ethereum network."
          path="/admin/issue"
          icon={FileBadge}
        />
        
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-8 text-white shadow-lg relative overflow-hidden flex flex-col justify-end min-h-[220px]">
          <AppWindow className="absolute top-6 right-6 w-24 h-24 text-white/10" />
          <div className="relative z-10">
            <h3 className="text-2xl font-bold mb-1">System Status</h3>
            <p className="text-white/80 text-sm mb-4">Blockchain Sync: Connected</p>
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full text-sm font-medium">
              <span className="w-2 h-2 rounded-full bg-green-400"></span> Smart Contracts Responsive
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
