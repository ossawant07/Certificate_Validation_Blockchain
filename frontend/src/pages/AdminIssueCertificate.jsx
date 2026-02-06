import { useState } from "react";
import axios from "axios";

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

      // files
      formData.append("certificate", marksheet);
      formData.append("photo", photo);

      const res = await axios.post(
        "http://localhost:5000/api/admin/issue-certificate",
        formData
      );

      setResult(res.data);
    } catch (err) {
      alert("Error issuing certificate");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold mb-8 text-center">
        Issue Certificate
      </h1>

      <form
        onSubmit={submitHandler}
        className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow"
      >
        {/* Student Details */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <input
            name="studentName"
            placeholder="Student Name"
            className="border p-2 rounded"
            onChange={handleChange}
            required
          />

          <input
            name="studentId"
            placeholder="Student ID"
            className="border p-2 rounded"
            onChange={handleChange}
            required
          />

          <input
            name="department"
            placeholder="Department"
            className="border p-2 rounded"
            onChange={handleChange}
            required
          />

          <input
            name="percentage"
            placeholder="Percentage"
            className="border p-2 rounded"
            onChange={handleChange}
            required
          />

          <input
            name="year"
            placeholder="Year of Passing"
            className="border p-2 rounded col-span-2"
            onChange={handleChange}
            required
          />
        </div>

        {/* Uploads */}
        <div className="mb-6">
          <label className="block mb-2 font-semibold">
            Upload Marksheet (PDF)
          </label>
          <input
            type="file"
            accept=".pdf"
            onChange={(e) => setMarksheet(e.target.files[0])}
            required
          />
        </div>

        <div className="mb-6">
          <label className="block mb-2 font-semibold">
            Upload Profile Photo
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setPhoto(e.target.files[0])}
            required
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700"
        >
          {loading ? "Issuing..." : "Issue Certificate"}
        </button>
      </form>

      {/* RESULT SECTION */}
      {result && (
        <div className="max-w-2xl mx-auto bg-white p-6 mt-8 rounded-xl shadow">
          <h2 className="text-xl font-bold mb-4 text-green-600">
            Certificate Issued Successfully
          </h2>

          <p className="mb-2">
            <strong>Certificate ID:</strong> {result.cert_id}
          </p>

          <p className="mb-2 break-all">
            <strong>Blockchain Transaction:</strong> {result.blockchain_tx}
          </p>

          <div className="mt-4">
            <strong>QR Code:</strong>
            <img
              src={result.qr_url}
              alt="QR Code"
              className="w-40 mt-2 border"
            />
          </div>
        </div>
      )}
    </div>
  );
}
