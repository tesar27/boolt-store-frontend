import React, { useRef, useState } from "react";

const MAX_BYTES = 1_048_576; // 1 MB
const API_BASE_URL = "http://localhost:3001/api/files"; // Backend URL

const uploadFileToBackend = async (file: File): Promise<any> => {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${API_BASE_URL}/upload`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Upload failed");
  }

  return response.json();
};

export default function FileUpload() {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState<string | null>(null);

  const onFile = async (file?: File) => {
    setError(null);
    if (!file) return;
    if (file.size > MAX_BYTES) {
      setError("File exceeds 1 MB limit");
      return;
    }
    setLoading(true);
    try {
      const result = await uploadFileToBackend(file);
      setName(result.file.originalName);
    } catch (e: any) {
      setError(e?.message || "Upload failed");
    } finally {
      setLoading(false);
    }
  };

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    onFile(e.target.files?.[0]);

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    onFile(e.dataTransfer.files?.[0]);
  };

  return (
    <div
      onDrop={onDrop}
      onDragOver={(e) => e.preventDefault()}
      style={{
        border: "2px dashed #0070f3",
        padding: "40px",
        borderRadius: "12px",
        textAlign: "center",
        maxWidth: "400px",
        margin: "0 auto",
        backgroundColor: "#f9f9f9",
        cursor: "pointer",
        transition: "border-color 0.3s ease",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.borderColor = "#005bb5")}
      onMouseLeave={(e) => (e.currentTarget.style.borderColor = "#0070f3")}
    >
      <input
        ref={inputRef}
        type="file"
        accept="*/*"
        onChange={onChange}
        style={{ display: "none" }}
      />
      <div style={{ marginBottom: "20px" }}>
        <svg
          width="64"
          height="64"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ color: "#0070f3", marginBottom: "16px" }}
        >
          <path
            d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points="14,2 14,8 20,8"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="16"
            y1="13"
            x2="8"
            y2="13"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="16"
            y1="17"
            x2="8"
            y2="17"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polyline
            points="10,9 9,9 8,9"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <h2 style={{ color: "#333", margin: "0 0 8px 0", fontSize: "24px" }}>
          Drop files here or click to upload
        </h2>
        <p style={{ color: "#666", margin: "0", fontSize: "16px" }}>
          Maximum file size: 1 MB
        </p>
      </div>
      <button
        onClick={() => inputRef.current?.click()}
        disabled={loading}
        style={{
          backgroundColor: "#0070f3",
          color: "white",
          border: "none",
          padding: "12px 24px",
          borderRadius: "6px",
          fontSize: "16px",
          cursor: loading ? "not-allowed" : "pointer",
          transition: "background-color 0.3s ease",
        }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.backgroundColor = "#005bb5")
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.backgroundColor = "#0070f3")
        }
      >
        {loading ? "Uploading..." : "Choose File"}
      </button>
      {name && (
        <div style={{ marginTop: "20px", color: "#28a745" }}>
          Uploaded: {name}
        </div>
      )}
      {error && (
        <div style={{ marginTop: "20px", color: "#dc3545" }}>{error}</div>
      )}
    </div>
  );
}
