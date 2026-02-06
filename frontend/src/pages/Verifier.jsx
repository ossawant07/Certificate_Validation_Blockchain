import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function Verifier() {
  const { certId } = useParams();
  const [result, setResult] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/verify/${certId}`)
      .then((res) => setResult(res.data))
      .catch(() =>
        setResult({ valid: false, message: "Verification failed" })
      );
  }, [certId]);

  if (!result) return <p className="p-10">Verifying...</p>;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-10 rounded-xl shadow text-center">
        <h1 className="text-2xl font-bold mb-4">
          {result.valid ? "✅ CERTIFICATE VALID" : "❌ CERTIFICATE INVALID"}
        </h1>

        <p className="mb-2">Certificate ID:</p>
        <p className="font-mono">{certId}</p>
      </div>
    </div>
  );
}
