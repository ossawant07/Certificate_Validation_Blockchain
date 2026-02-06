import { useState } from "react";
import axios from "axios";
import jsQR from "jsqr";

export default function Verifier() {
  const [status, setStatus] = useState("");
  const [message, setMessage] = useState("");
  const [certId, setCertId] = useState("");

  const handleQRUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = async () => {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");

        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);

        const imageData = ctx.getImageData(
          0,
          0,
          canvas.width,
          canvas.height
        );

        const code = jsQR(
          imageData.data,
          canvas.width,
          canvas.height
        );

        if (!code) {
          setStatus("invalid");
          setMessage("QR code not detected");
          return;
        }

        // QR contains URL like http://localhost:5173/verifier/CERT_xxx
        const parts = code.data.split("/");
        const extractedCertId = parts[parts.length - 1];
        setCertId(extractedCertId);

        try {
          const res = await axios.get(
            `http://localhost:5000/api/verify/${extractedCertId}`
          );

          if (res.data.valid) {
            setStatus("valid");
            setMessage(res.data.message);
          } else {
            setStatus("invalid");
            setMessage(res.data.message);
          }
        } catch {
          setStatus("invalid");
          setMessage("Verification failed");
        }
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-10 rounded-xl shadow-xl w-[420px] text-center">
        <h1 className="text-2xl font-bold mb-6">
          Certificate Verification
        </h1>

        <input
          type="file"
          accept="image/*"
          onChange={handleQRUpload}
          className="mb-6"
        />

        {status === "valid" && (
          <>
            <div className="text-green-600 text-5xl mb-2">✔</div>
            <h2 className="text-xl font-bold text-green-600">
              CERTIFICATE VALID
            </h2>
            <p className="mt-2">{message}</p>
          </>
        )}

        {status === "invalid" && (
          <>
            <div className="text-red-600 text-5xl mb-2">✖</div>
            <h2 className="text-xl font-bold text-red-600">
              CERTIFICATE INVALID
            </h2>
            <p className="mt-2">{message}</p>
          </>
        )}

        {certId && (
          <p className="mt-4 text-sm text-gray-500 break-all">
            Certificate ID: <span className="font-mono">{certId}</span>
          </p>
        )}
      </div>
    </div>
  );
}
