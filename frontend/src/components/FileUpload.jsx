import { useState } from "react";
import { UploadCloud } from "lucide-react";

export default function FileUpload({ label, accept, onChange }) {
  const [fileName, setFileName] = useState("");

  return (
    <div className="mb-6 w-full">
      <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>

      <label className="relative flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-xl cursor-pointer bg-gray-50 hover:bg-gray-100 hover:border-indigo-400 transition-colors group">
        <div className="flex flex-col items-center justify-center pt-5 pb-6 px-4 text-center">
          <UploadCloud className="w-8 h-8 mb-3 text-gray-400 group-hover:text-indigo-500 transition-colors" />
          <p className="mb-1 text-sm text-gray-500">
            <span className="font-semibold text-indigo-600">Click to upload</span> or drag and drop
          </p>
          <p className="text-xs text-gray-400 truncate max-w-[250px] mt-1 font-medium">
            {fileName || "No file chosen"}
          </p>
        </div>
        <input
          type="file"
          accept={accept}
          className="hidden"
          onChange={(e) => {
            const file = e.target.files[0];
            if (file) {
              setFileName(file.name);
              onChange(e);
            }
          }}
        />
      </label>
    </div>
  );
}
