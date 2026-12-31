import { useState } from "react";

const API_URL = "https://ai-knowledge-assistant-nv85.onrender.com";

function DocumentPreview({ documentId }) {
  const [content, setContent] = useState("");
  const [showPreview, setShowPreview] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePreview = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("Please log in to preview this document.");
      }

      const response = await fetch(
        `${API_URL}/api/documents/${documentId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to preview document");
      }

      const document = data.document || data;

      setContent(document.extractedText || "No text content available.");
      setShowPreview(true);

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-3">
      <button
        onClick={handlePreview}
        disabled={loading}
        className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
      >
        {loading ? "Loading..." : "View Document"}
      </button>

      {error && (
        <p className="text-red-600 mt-2">{error}</p>
      )}

      {showPreview && (
        <div className="mt-4 bg-gray-50 border rounded-lg p-5">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-bold text-lg">
              Document Preview
            </h3>

            <button
              onClick={() => setShowPreview(false)}
              className="text-red-600 font-semibold"
            >
              Close
            </button>
          </div>

          <pre className="whitespace-pre-wrap text-gray-700 text-sm">
            {content}
          </pre>
        </div>
      )}
    </div>
  );
}

export default DocumentPreview;