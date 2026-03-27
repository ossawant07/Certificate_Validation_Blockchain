import { useState } from "react";
import axios from "axios";
import { UserPlus, Loader2, CheckCircle2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function AdminRegisterStudent() {
  const [name, setName] = useState("");
  const [rollNo, setRollNo] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submitHandler = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const res = await axios.post(
        `http://${window.location.hostname}:5000/api/admin/register-student`,
        {
          name,
          roll_no: rollNo,
          password,
        }
      );

      setMessage(res.data.message);
      setName("");
      setRollNo("");
      setPassword("");
      
      // Redirect back to admin dashboard after successful registration
      setTimeout(() => {
        navigate("/admin");
      }, 1500);
      
    } catch (err) {
      setMessage("Error registering student");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in-up pb-10 max-w-2xl">
      <div className="mb-8 border-b border-gray-200 pb-5">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight flex items-center gap-3">
          <UserPlus className="w-8 h-8 text-indigo-600" />
          Register Student
        </h1>
        <p className="text-gray-500 mt-2">Create new student accounts so they can access their blockchain certificates.</p>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
        <form onSubmit={submitHandler} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Student Name</label>
              <input
                type="text"
                placeholder="e.g. Jane Doe"
                className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors outline-none"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Student ID / Roll No</label>
              <input
                type="text"
                placeholder="e.g. STU-2024-001"
                className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors outline-none"
                value={rollNo}
                onChange={(e) => setRollNo(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Temporary Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors outline-none"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full flex justify-center items-center bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-70 disabled:cursor-not-allowed mt-4"
          >
            {loading ? (
              <><Loader2 className="w-5 h-5 animate-spin mr-2" /> Registering...</>
            ) : (
              "Complete Registration"
            )}
          </button>

          {message && (
            <div className={`mt-4 p-4 rounded-lg flex items-center gap-3 text-sm font-medium ${message.includes("Error") ? "bg-red-50 text-red-700 border border-red-100" : "bg-green-50 text-green-700 border border-green-100"}`}>
              {!message.includes("Error") && <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-green-500" />}
              {message}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
