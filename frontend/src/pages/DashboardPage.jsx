import React, { useEffect, useState } from "react";
import axios from "axios";

function DashboardPage() {
  const [files, setFiles] = useState([]);
  const apiUrl=import.meta.env.VITE_API_URL;
  const fetchFiles = async () => {
    try {
      const res = await axios.get(`${apiUrl}/files`);
      setFiles(res.data);
    } catch (err) {
      console.error("Failed to fetch files", err);
    }
  };

  useEffect(() => {
    fetchFiles();
    const interval = setInterval(fetchFiles, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container">
      <h2>📊 Dashboard</h2>
      <table>
        <thead>
          <tr>
            <th>Filename</th>
            <th>Status</th>
            <th>Result</th>
            <th>Uploaded</th>
            <th>Scanned</th>
          </tr>
        </thead>
        <tbody>
          {files.map((file) => (
            <tr key={file._id}>
              <td>{file.filename}</td>
              <td>{file.status}</td>
              <td className={file.result}>{file.result || "-"}</td>
              <td>{new Date(file.uploadedAt).toLocaleString()}</td>
              <td>{file.scannedAt ? new Date(file.scannedAt).toLocaleString() : "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <a href="/">← Back to Upload</a>
    </div>
  );
}

export default DashboardPage;
