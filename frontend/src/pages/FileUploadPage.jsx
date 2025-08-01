import React, { useState } from "react";
import axios from "axios";

function FileUploadPage() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");

  const handleUpload = async () => {
    if (!file) return;

    const apiUrl = import.meta.env.VITE_API_URL;
    const formData = new FormData();
    formData.append("file", file);

    setStatus("Uploading...");

    try {
      await axios.post(`${apiUrl}/upload`, formData);
      setStatus("Scan in progress. Check dashboard.");
    } catch (error) {
      console.error("Upload error:", error);
      setStatus("Error uploading file.");
    }
  };

  return (
    <div className="container">
      <h2>📤 Upload File</h2>
      <input
        type="file"
        accept=".pdf,.docx,.jpg,.png"
        onChange={(e) => setFile(e.target.files[0])}
      />
      <button onClick={handleUpload}>Upload</button>
      <p>{status}</p>
      <a href="/dashboard">Go to Dashboard →</a>
    </div>
  );
}

export default FileUploadPage;
