import { useState } from "react";
import axios from "axios";

export default function Student() {
  const [studentId, setStudentId] = useState("");
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [cert, setCert] = useState(null);
  const [error, setError] = useState("");

  const loginHandler = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post(
        "http://localhost:5000/api/student/login",
        {
          student_id: studentId,
          password,
        }
      );

      if (res.data.success) {
        setLoggedIn(true);

        // fetch certificate
        const certRes = await axios.get(
          `http://localhost:5000/api/student/certificates/${studentId}`
        );

        setCert(certRes.data);
      }
    } catch (err) {
      setError("Invalid credentials");
    }
  };

  /* ---------------- LOGIN UI ---------------- */
  if (!loggedIn) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <form
          onSubmit={loginHandler}
          className="bg-white p-8 rounded-xl shadow w-96"
        >
          <h1 className="text-2xl font-bold mb-6 text-center">
            Student Login
          </h1>

          <input
            placeholder="Student ID"
            className="w-full border p-2 mb-4 rounded"
            onChange={(e) => setStudentId(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full border p-2 mb-4 rounded"
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button className="w-full bg-indigo-600 text-white py-2 rounded-lg">
            Login
          </button>

          {error && (
            <p className="mt-4 text-center text-red-600 text-sm">
              {error}
            </p>
          )}
        </form>
      </div>
    );
  }

  /* ---------------- CERTIFICATE VIEW ---------------- */
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow w-[500px]">
        <h1 className="text-2xl font-bold mb-6 text-center">
          My Certificate
        </h1>

        {cert ? (
          <>
            <p className="mb-2">
              <strong>Certificate ID:</strong> {cert.cert_id}
            </p>

            <p className="mb-4 break-all">
              <strong>Blockchain Tx:</strong> {cert.tx_hash}
            </p>

            <div className="mb-4">
              <strong>QR Code:</strong>
              <img
                src={cert.qr_url}
                alt="QR"
                className="w-40 mt-2 border"
              />
            </div>

            <a
              href={cert.cert_path}
              target="_blank"
              rel="noreferrer"
              className="block text-center bg-green-600 text-white py-2 rounded-lg"
            >
              Download Certificate
            </a>
          </>
        ) : (
          <p>No certificate issued yet.</p>
        )}
      </div>
    </div>
  );
}
