import { useState } from "react";
import axios from "axios";
import FileUpload from "../components/FileUpload";
import { FileBadge, Loader2, CheckCircle, ExternalLink } from "lucide-react";

export default function AdminIssueCertificate() {
  const [form, setForm] = useState({
    studentName: "",
    studentId: "",
    department: "",
    percentage: "",
    year: "",
  });

  const [marksheet, setMarksheet] = useState(null);
  const [photo, setPhoto] = useState(null);

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const formData = new FormData();
      formData.append("student_id", form.studentId);
      formData.append("certificate", marksheet);
      formData.append("photo", photo);

      const res = await axios.post(
        `http://${window.location.hostname}:5000/api/admin/issue-certificate`,
        formData
      );

      setResult(res.data);
    } catch (err) {
      alert("Error issuing certificate. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in-up pb-10 max-w-4xl mx-auto">
      <div className="mb-8 border-b border-gray-200 pb-5">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight flex items-center gap-3">
          <FileBadge className="w-8 h-8 text-indigo-600" />
          Issue Certificate
        </h1>
        <p className="text-gray-500 mt-2">Mint a new tamper-proof blockchain certificate for a student's graduation.</p>
      </div>

      <div className="grid lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3">
          <form
            onSubmit={submitHandler}
            className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100"
          >
            <h2 className="text-xl font-bold mb-6 text-gray-800">Student & Academic Details</h2>
            
            <div className="grid grid-cols-2 gap-5 mb-8">
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Student Name</label>
                <input
                  name="studentName"
                  placeholder="e.g. John Doe"
                  className="w-full border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-shadow"
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Student ID / Roll No</label>
                <input
                  name="studentId"
                  placeholder="e.g. STU-001"
                  className="w-full border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-shadow"
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                <input
                  name="department"
                  placeholder="e.g. Computer Science"
                  className="w-full border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-shadow"
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Percentage/CGPA</label>
                <input
                  name="percentage"
                  placeholder="e.g. 85%"
                  className="w-full border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-shadow"
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Year of Passing</label>
                <input
                  name="year"
                  placeholder="e.g. 2024"
                  className="w-full border border-gray-300 p-2.5 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-shadow"
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="mb-8 pt-6 border-t border-gray-100">
                <h2 className="text-xl font-bold mb-4 text-gray-800">Required Documents</h2>
                <div className="grid md:grid-cols-2 gap-5">
                  <FileUpload
                    label="Upload Marksheet (PDF)"
                    accept=".pdf"
                    onChange={(e) => setMarksheet(e.target.files[0])}
                  />

                  <FileUpload
                    label="Upload Profile Photo"
                    accept="image/*"
                    onChange={(e) => setPhoto(e.target.files[0])}
                  />
                </div>
            </div>

            <button
              type="submit"
              disabled={loading || !marksheet || !photo}
              className="w-full flex justify-center items-center bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? <><Loader2 className="w-5 h-5 animate-spin mr-2" /> Issuing onto Blockchain...</> : "Issue Certificate"}
            </button>
          </form>
        </div>

        {/* Dynamic Context Sidebar / Results */}
        <div className="lg:col-span-2">
            {!result ? (
               <div className="bg-indigo-50/50 rounded-2xl p-6 border border-indigo-100/50 h-full flex flex-col items-center justify-center text-center opacity-80">
                  <FileBadge className="w-16 h-16 text-indigo-200 mb-4" />
                  <h3 className="text-lg font-semibold text-gray-700 mb-2">Ready to Mint</h3>
                  <p className="text-sm text-gray-500 px-4">Fill out the details on the left and submit documents. The data will be immutably stored.</p>
               </div>
            ) : (
                <div className="bg-white p-6 rounded-2xl shadow-xl border border-green-100 relative overflow-hidden animate-fade-in-up">
                    <div className="absolute top-0 left-0 w-full h-2 bg-green-500"></div>
                    <div className="flex items-center gap-3 mb-6 mt-2">
                        <CheckCircle className="w-7 h-7 text-green-500" />
                        <h2 className="text-xl font-bold text-gray-900">Certificate Issued</h2>
                    </div>

                    <div className="space-y-4 text-sm bg-gray-50 rounded-xl p-4 mb-6 border border-gray-100">
                        <div>
                            <span className="block text-gray-500 font-medium mb-1">Certificate ID</span>
                            <span className="font-mono text-gray-900 bg-white px-2 py-1 border border-gray-200 rounded text-xs break-all">{result.cert_id}</span>
                        </div>
                        <div>
                            <span className="block text-gray-500 font-medium mb-1">Blockchain Tx Hash</span>
                            <div className="flex items-center gap-2">
                                <span className="font-mono text-indigo-600 text-xs break-all truncate">{result.blockchain_tx}</span>
                                <ExternalLink className="w-4 h-4 text-gray-400 flex-shrink-0" />
                            </div>
                        </div>
                    </div>

                    <div className="text-center">
                        <span className="block font-semibold text-gray-700 mb-3 text-sm">Official Verification QR Code:</span>
                        <div className="bg-white p-3 inline-block rounded-xl border border-gray-200 shadow-sm mx-auto">
                            <img
                            src={result.qr_url}
                            alt="Verification QR Code"
                            className="w-40 h-40 object-contain"
                            />
                        </div>
                        <p className="mt-4 text-xs text-gray-500 max-w-[200px] mx-auto">This QR code acts as instant verification of authenticity.</p>
                    </div>
                </div>
            )}
        </div>
      </div>
    </div>
  );
}
