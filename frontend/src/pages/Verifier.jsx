import { useState } from "react";
import axios from "axios";
import jsQR from "jsqr";
import FileUpload from "../components/FileUpload";
import { Search, QrCode, Loader2, CheckCircle, XCircle, FileLock } from "lucide-react";

export default function Verifier() {
  const [certId, setCertId] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const verifyCertificate = async (id) => {
    if (!id) {
      setError("Please enter a Certificate ID or upload a QR code.");
      return;
    }

    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await axios.get(
        `http://${window.location.hostname}:5000/api/verify/${id}`
      );
      setResult(res.data);
    } catch {
      setError("Certificate not found or verification failed.");
    } finally {
      setLoading(false);
    }
  };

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
          setError("Invalid QR code image. Please ensure the QR code is clearly visible.");
        }
      };
    };

    reader.readAsDataURL(file);
  };

  return (
    <div className="w-full max-w-4xl mx-auto py-8">
      <div className="text-center mb-10 animate-fade-in-up">
        <div className="mx-auto w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center mb-4 transform rotate-3 shadow-sm border border-indigo-100">
           <FileLock className="w-8 h-8 text-indigo-600 transform -rotate-3" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
          Verify Blockchain Certificate
        </h1>
        <p className="text-gray-500 mt-2 max-w-lg mx-auto">
          Confirm the authenticity of an academic credential instantly by checking its cryptographic proof.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        {/* Verification Inputs */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col gap-6">
          <div className="relative">
             <label className="block text-sm font-semibold text-gray-700 mb-2">Search by Certificate ID</label>
             <div className="relative flex items-center">
                <Search className="w-5 h-5 absolute left-3 text-gray-400" />
                <input
                    value={certId}
                    onChange={(e) => setCertId(e.target.value)}
                    placeholder="e.g. CERT_12345678"
                    className="w-full border border-gray-300 pl-10 pr-4 py-3 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-shadow outline-none"
                    spellCheck="false"
                />
             </div>
             <button
              onClick={() => verifyCertificate(certId)}
              disabled={loading || !certId.trim()}
              className="mt-3 w-full bg-gray-900 text-white font-medium py-2.5 rounded-xl hover:bg-gray-800 transition-colors disabled:opacity-50 flex justify-center items-center"
            >
              Verify ID
            </button>
          </div>

          <div className="relative flex items-center py-2">
             <div className="flex-grow border-t border-gray-200"></div>
             <span className="flex-shrink-0 mx-4 text-gray-400 text-sm font-medium">OR</span>
             <div className="flex-grow border-t border-gray-200"></div>
          </div>

          <div>
             <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                 <QrCode className="w-4 h-4 text-gray-500" /> Upload QR Code image
             </label>
             <FileUpload
                label=""
                accept="image/*"
                onChange={handleQRUpload}
             />
          </div>
        </div>

        {/* Status Area */}
        <div className="min-h-[350px]">
            {loading ? (
                <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 h-full flex flex-col items-center justify-center text-center">
                    <Loader2 className="w-10 h-10 text-indigo-600 animate-spin mb-4" />
                    <h3 className="text-lg font-medium text-gray-800 mb-1">Verifying On-Chain...</h3>
                    <p className="text-sm text-gray-500">Checking cryptographic signature against the blockchain ledger.</p>
                </div>
            ) : error ? (
                <div className="bg-red-50 p-8 rounded-2xl border border-red-200 h-full flex flex-col items-center justify-center text-center">
                    <XCircle className="w-12 h-12 text-red-500 mb-4" />
                    <h3 className="text-lg font-bold text-red-800 mb-2">Verification Failed</h3>
                    <p className="text-red-600 font-medium text-sm px-4">{error}</p>
                </div>
            ) : result ? (
                 <div className={`p-8 rounded-2xl shadow-xl border h-full flex flex-col animate-fade-in-up relative overflow-hidden ${result.valid ? 'bg-white border-green-200' : 'bg-red-50 border-red-300'}`}>
                    {result.valid && <div className="absolute top-0 left-0 w-full h-2 bg-green-500"></div>}
                    {!result.valid && <div className="absolute top-0 left-0 w-full h-2 bg-red-500"></div>}

                    {result.valid ? (
                        <>
                            <div className="flex items-center gap-3 mb-6">
                                <span className="bg-green-100 p-2 rounded-full"><CheckCircle className="w-8 h-8 text-green-600" /></span>
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-900">Valid Certificate</h2>
                                    <p className="text-green-700 text-sm font-medium">Authenticity mathematically verified.</p>
                                </div>
                            </div>
                            
                            <div className="bg-gray-50 border border-gray-100 rounded-xl p-5 mb-6 space-y-4">
                                <div>
                                    <span className="block text-xs font-semibold uppercase text-gray-400 tracking-wider mb-1">ID NUMBER</span>
                                    <span className="font-mono text-gray-900 bg-white px-2 py-1 border border-gray-200 rounded text-sm">{result.certId}</span>
                                </div>
                                <div>
                                    <span className="block text-xs font-semibold uppercase text-gray-400 tracking-wider mb-1">TRANSACTION HASH</span>
                                    <span className="font-mono text-indigo-600 text-xs break-all leading-tight">{result.tx_hash}</span>
                                </div>
                            </div>

                            <div className="mt-auto pt-4 flex items-center justify-between border-t border-gray-100 gap-4">
                                {result.photo_path && (
                                    <img
                                      src={result.photo_path}
                                      className="w-14 h-14 object-cover rounded-full border-2 border-white shadow-md"
                                      alt="Student Profile"
                                    />
                                )}
                                
                                {result.cert_path && (
                                    <a
                                    href={result.cert_path}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex-1 bg-green-50 text-green-700 font-semibold text-center py-2.5 rounded-lg border border-green-200 hover:bg-green-100 transition-colors"
                                    >
                                    View Original PDF
                                    </a>
                                )}
                            </div>
                        </>
                    ) : (
                        <div className="flex-1 flex flex-col items-center justify-center text-center">
                            <XCircle className="w-16 h-16 text-red-500 mb-4" />
                            <h2 className="text-2xl font-extrabold text-red-800 mb-2">Invalid Certificate</h2>
                            <p className="text-red-700 text-sm">This certificate does not exist on the blockchain or has been tampered with. It is NOT authentic.</p>
                        </div>
                    )}
                 </div>
            ) : (
                 <div className="hidden md:flex bg-gray-50/50 rounded-2xl p-6 border border-gray-100 border-dashed h-full flex-col items-center justify-center text-center">
                    <Search className="w-10 h-10 text-gray-300 mb-3" />
                    <h3 className="text-gray-500 font-medium">Awaiting Input</h3>
                    <p className="text-sm text-gray-400 mt-1 px-4">Enter an ID or scan a QR code to view results here.</p>
                 </div>
            )}
        </div>
      </div>
    </div>
  );
}
