import { useState } from "react";
import axios from "axios";
import jsQR from "jsqr";
import FileUpload from "../components/FileUpload";


export default function Verifier() {
  const [certId, setCertId] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  // 🔹 Verify function (called only on user action)
  const verifyCertificate = async (id) => {
    if (!id) {
      setError("Please enter Certificate ID or upload QR code");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await axios.get(
        `http://localhost:5000/api/verify/${id}`
      );
      setResult(res.data);
    } catch {
      setError("Certificate not found or verification failed");
    }

    setLoading(false);
  };

  // 🔹 QR Upload handler
  const handleQRUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.src = reader.result;

      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0);

        const imageData = ctx.getImageData(
          0,
          0,
          canvas.width,
          canvas.height
        );

        const qr = jsQR(
          imageData.data,
          canvas.width,
          canvas.height
        );

        if (qr) {
          const parts = qr.data.split("/");
          const extractedId = parts[parts.length - 1];
          setCertId(extractedId);
          verifyCertificate(extractedId);
        } else {
          setError("Invalid QR code");
        }
      };
    };

    reader.readAsDataURL(file);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-3xl font-bold text-center mb-8">
        Certificate Verification
      </h1>

      {/* OPTIONS FIRST */}
      <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow mb-8">
        {/* Manual Entry */}
        <label className="block font-semibold mb-2">
          Enter Certificate ID
        </label>

        <input
          value={certId}
          onChange={(e) => setCertId(e.target.value)}
          placeholder="CERT_XXXXXXXX"
          className="w-full border p-2 rounded mb-4"
        />

        <button
          onClick={() => verifyCertificate(certId)}
          className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700"
        >
          Verify Certificate
        </button>

        {/* QR Upload */}
        <p className="text-center font-semibold my-4">OR</p>

        <FileUpload
          label="Upload QR Code"
          accept="image/*"
          onChange={handleQRUpload}
        />

      </div>

      {/* LOADING */}
      {loading && (
        <p className="text-center font-semibold">
          Verifying...
        </p>
      )}

      {/* ERROR */}
      {error && (
        <p className="text-center text-red-600 font-semibold">
          {error}
        </p>
      )}

      {/* RESULT SHOWN ONLY AFTER VERIFY */}
      {result && (
        <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow">
          {result.valid ? (
            <>
              <h2 className="text-2xl font-bold text-green-600 mb-4">
                ✅ Certificate is VALID
              </h2>

              <p className="mb-2">
                <strong>Certificate ID:</strong> {result.certId}
              </p>

              <p className="mb-4 break-all">
                <strong>Blockchain Transaction:</strong>{" "}
                {result.tx_hash}
              </p>

              {result.photo_path && (
                <div className="mb-4">
                  <strong>Student Photo:</strong>
                  <img
                    src={result.photo_path}
                    className="w-32 mt-2 border rounded"
                    alt="Student"
                  />
                </div>
              )}

              {result.cert_path && (
                <a
                  href={result.cert_path}
                  target="_blank"
                  rel="noreferrer"
                  className="block bg-green-600 text-white text-center py-2 rounded-lg"
                >
                  View Certificate PDF
                </a>
              )}
            </>
          ) : (
            <h2 className="text-2xl font-bold text-red-600">
              ❌ Certificate is INVALID
            </h2>
          )}
        </div>
      )}
    </div>
  );
}
