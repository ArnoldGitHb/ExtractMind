import { useState } from "react";
import { extractPDF } from "../services/api";

export default function FileUpload({ rules, setResult }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) return;

    setLoading(true);

    try {
      const data = await extractPDF(file, rules);
      setResult(data);
    } catch (err) {
      console.error(err);
      alert("Error extracting PDF");
    }

    setLoading(false);
  };

  return (
    <div>
      <h2>📄 Upload PDF</h2>

      <input
        type="file"
        accept="application/pdf"
        onChange={(e) => setFile(e.target.files[0])}
      />

      <button onClick={handleUpload} disabled={loading}>
        {loading ? "⏳ Extracting..." : "🚀 Extract"}
      </button>
    </div>
  );
}