import { useEffect, useState } from "react";
import AskQuestion from "./AskQuestion.jsx";
import DocumentPreview from "./DocumentPreview.jsx";

const API_URL = "https://ai-knowledge-assistant-nv85.onrender.com";

function DocumentList() {
  const [documents, setDocuments] = useState([]);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const [downloading, setDownloading] = useState("");

  const fetchDocuments = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setMessage("Please log in to view your documents.");
        return;
      }

      const url = search.trim()
        ? `${API_URL}/api/documents/search?search=${encodeURIComponent(search)}`
        : `${API_URL}/api/documents`;

      const response = await fetch(url, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch documents");
      }

      setDocuments(data.documents || data);
      setMessage("");
    } catch (error) {
      setMessage(error.message);
    }
  };

  useEffect(() => {
    fetchDocuments();

    window.addEventListener("documentUploaded", fetchDocuments);

    return () => {
      window.removeEventListener("documentUploaded", fetchDocuments);
    };
  }, [search]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this document?")) {
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/api/documents/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Delete failed");
      }

      setDocuments((previous) =>
        previous.filter((doc) => doc._id !== id)
      );

      setMessage("Document deleted successfully!");

      window.dispatchEvent(new Event("documentDeleted"));

    } catch (error) {
      setMessage(error.message);
    }
  };

  const handleDownload = async (id, fileName) => {
    try {
      setDownloading(id);
      setMessage("");

      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/api/documents/${id}/download`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || "Download failed");
      }

      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();

      link.remove();
      window.URL.revokeObjectURL(downloadUrl);

      setMessage("Document downloaded successfully!");

    } catch (error) {
      setMessage(error.message);
    } finally {
      setDownloading("");
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md mt-6">
      <h2 className="text-xl font-bold mb-4">
        Uploaded Documents
      </h2>

      <input
        type="text"
        placeholder="Search documents by title..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full border p-3 rounded-lg mb-4"
      />

      {message && (
        <p className="mb-4 text-blue-600">{message}</p>
      )}

      {documents.length === 0 ? (
        <p className="text-gray-500">
          No documents found.
        </p>
      ) : (
        documents.map((document) => (
          <div
            key={document._id}
            className="border p-4 rounded-lg mb-3"
          >
            <div className="flex flex-wrap justify-between items-center gap-3">
              <div>
                <h3 className="font-semibold">
                  {document.title}
                </h3>

                <p className="text-sm text-gray-500">
                  {document.fileName}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() =>
                    handleDownload(document._id, document.title)
                  }
                  disabled={downloading === document._id}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 disabled:opacity-50"
                >
                  {downloading === document._id
                    ? "Downloading..."
                    : "Download"}
                </button>

                <button
                  onClick={() => handleDelete(document._id)}
                  className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700"
                >
                  Delete
                </button>
              </div>
            </div>

            <AskQuestion documentId={document._id} />

            <DocumentPreview documentId={document._id} />
          </div>
        ))
      )}
    </div>
  );
}

export default DocumentList;