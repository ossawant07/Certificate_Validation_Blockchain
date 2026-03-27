import { useState } from "react";
import axios from "axios";
import { GraduationCap, Loader2, ArrowRight } from "lucide-react";

export default function Student() {
  const [studentId, setStudentId] = useState("");
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [certs, setCerts] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const loginHandler = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await axios.post(
        `http://${window.location.hostname}:5000/api/student/login`,
        {
          student_id: studentId,
          password,
        }
      );

      if (res.data.success) {
        setLoggedIn(true);
        // fetch certificates
        const certRes = await axios.get(
          `http://${window.location.hostname}:5000/api/student/certificates/${studentId}`
        );
        setCerts(Array.isArray(certRes.data) ? certRes.data : []);
      }
    } catch (err) {
      setError("Invalid Student ID or password.");
    } finally {
      setLoading(false);
    }
  };

  /* ---------------- LOGIN UI ---------------- */
  if (!loggedIn) {
    return (
      <div className="w-full max-w-md mx-auto mt-10 md:mt-20">
        <div className="bg-white p-8 sm:p-10 rounded-2xl shadow-xl border border-gray-100">
          <div className="mx-auto w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center mb-6">
            <GraduationCap className="w-6 h-6 text-indigo-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 text-center mb-2">
            Student Portal
          </h1>
          <p className="text-center text-gray-500 mb-8 text-sm">
            Access your verified academic records securely.
          </p>

          <form onSubmit={loginHandler} className="space-y-5">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Student ID</label>
                <input
                placeholder="e.g. STU-2024-001"
                className="w-full border border-gray-300 px-4 py-2.5 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors"
                onChange={(e) => setStudentId(e.target.value)}
                required
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <input
                type="password"
                placeholder="••••••••"
                className="w-full border border-gray-300 px-4 py-2.5 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors"
                onChange={(e) => setPassword(e.target.value)}
                required
                />
            </div>

            <button disabled={loading} className="w-full flex items-center justify-center bg-indigo-600 text-white font-semibold py-2.5 rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-70 mt-2">
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Sign In"}
            </button>

            {error && (
              <div className="mt-4 p-3 bg-red-50 text-red-700 rounded-lg text-sm text-center font-medium border border-red-100">
                {error}
              </div>
            )}
          </form>
        </div>
      </div>
    );
  }

  /* ---------------- CERTIFICATE VIEW ---------------- */
  return (
    <div className="w-full max-w-2xl mx-auto py-10 animate-fade-in-up">
      <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-gray-100">
        <div className="flex items-center gap-4 mb-8 border-b border-gray-100 pb-6">
            <div className="w-14 h-14 bg-green-50 rounded-xl flex items-center justify-center">
                <GraduationCap className="w-7 h-7 text-green-600" />
            </div>
            <div>
                <h1 className="text-2xl font-bold text-gray-900">
                My Official Records
                </h1>
                <p className="text-sm text-gray-500">Your immutable credentials, securely verified.</p>
            </div>
        </div>

        {certs.length > 0 ? (
          <div className="space-y-8">
            {certs.map((cert) => (
             <div key={cert.cert_id} className="space-y-6 pt-6 border-t border-gray-100 first:border-0 first:pt-0">
               <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
                   <div className="mb-4 flex items-center justify-between">
                       <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Credential Details</span>
                   </div>
                   
                   <div className="space-y-4">
                       <div>
                           <span className="block text-sm text-gray-500 font-medium mb-1">Certificate ID Number</span>
                           <span className="font-mono text-gray-900 bg-white px-3 py-1.5 border border-gray-300 rounded-md text-sm font-semibold">{cert.cert_id}</span>
                       </div>

                       <div>
                           <span className="block text-sm text-gray-500 font-medium mb-1">Blockchain Transaction Record</span>
                           <div className="bg-white px-3 py-2 border border-blue-100 rounded-md break-all">
                               <span className="font-mono text-blue-600 text-sm leading-relaxed">{cert.tx_hash}</span>
                           </div>
                       </div>
                   </div>
               </div>

               <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-2">
                  <div className="text-center md:text-left">
                     <span className="block text-sm font-semibold text-gray-700 mb-2">Scan to Verify:</span>
                     <div className="bg-white p-2 inline-block rounded-lg shadow-sm border border-gray-200">
                       <img
                           src={cert.qr_url}
                           alt="Verification QR"
                           className="w-32 h-32 object-contain"
                       />
                     </div>
                  </div>

                   <a
                     href={cert.cert_path}
                     target="_blank"
                     rel="noreferrer"
                     className="flex items-center gap-2 flex-grow max-w-xs justify-center bg-gray-900 text-white font-medium py-3 px-6 rounded-xl hover:bg-gray-800 hover:-translate-y-0.5 transition-all shadow-md group"
                   >
                     View Original PDF
                     <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                   </a>
               </div>
             </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-10">
              <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                   <GraduationCap className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No Records Found</h3>
              <p className="text-gray-500 max-w-sm mx-auto">You do not have any blockchain certificates issued yet. Please contact your administrator if you believe this is an error.</p>
          </div>
        )}
      </div>
    </div>
  );
}
