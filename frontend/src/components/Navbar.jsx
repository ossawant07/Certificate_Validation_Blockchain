import { Link } from "react-router-dom";
import { ShieldCheck } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <ShieldCheck className="w-8 h-8 text-indigo-600" />
            <span className="font-bold text-xl text-gray-900 tracking-tight">BlockCert</span>
          </Link>
          <div className="flex gap-6 text-sm font-medium text-gray-600 items-center">
            <Link to="/verifier" className="hover:text-indigo-600 transition-colors">Verify</Link>
            <Link to="/student" className="hover:text-indigo-600 transition-colors">Student Portal</Link>
            <Link to="/admin-login" className="px-4 py-2 rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 transition-colors">
              Admin Login
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
