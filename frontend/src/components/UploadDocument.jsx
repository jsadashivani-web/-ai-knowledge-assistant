import { useState } from "react";

function UploadDocument() {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpload = async (e) => {
    e.preventDefault();

    if (!file) {
      setMessage("Please select a file");
      return;
    }

    try {
      setLoading(true);
      setMessage("");

      const formData = new FormData();
      formData.append("file", file);

      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:5000/api/documents/upload",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`
          },
          body: formData
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Upload failed");
      }

      setMessage("Document uploaded successfully!");
      setFile(null);

      // Notify document list to refresh
      window.dispatchEvent(new Event("documentUploaded"));

      // Reset file input
      e.target.reset();

    } catch (error) {
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md mt-6">

      <h2 className="text-xl font-bold mb-4">
        Upload Document
      </h2>

      <form onSubmit={handleUpload}>

        <input
          type="file"
          accept=".pdf,.txt,.md"
          onChange={(e) => setFile(e.target.files[0] || null)}
          className="w-full border p-3 rounded-lg mb-4"
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Uploading..." : "Upload Document"}
        </button>

      </form>

      {message && (
        <p className="mt-4 text-blue-600">
          {message}
        </p>
      )}

    </div>
  );
}

export default UploadDocument;