import { useState } from "react";

export default function FileUpload({ label, accept, onChange }) {
  const [fileName, setFileName] = useState("");

  return (
    <div className="mb-5">
      <label className="block font-semibold mb-1">{label}</label>

      <div className="flex items-center gap-3">
        <label className="bg-indigo-600 text-white px-4 py-2 rounded cursor-pointer hover:bg-indigo-700">
          Choose File
          <input
            type="file"
            accept={accept}
            hidden
            onChange={(e) => {
              const file = e.target.files[0];
              if (file) {
                setFileName(file.name);
                onChange(e);
              }
            }}
          />
        </label>

        <span className="text-sm text-gray-600">
          {fileName || "No file chosen"}
        </span>
      </div>
    </div>
  );
}
