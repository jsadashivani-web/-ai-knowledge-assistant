import { useEffect, useState } from "react";

function ConversationSearch() {
  const [search, setSearch] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [conversations, setConversations] = useState([]);
  const [documents, setDocuments] = useState([]);
  const [selectedDocument, setSelectedDocument] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch documents and previous conversations
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError("");

        const token = localStorage.getItem("token");

        if (!token) {
          throw new Error("Please login again.");
        }

        const headers = {
          Authorization: `Bearer ${token}`
        };

        const [documentResponse, conversationResponse] =
          await Promise.all([
            fetch("http://localhost:5000/api/documents", {
              headers
            }),
            fetch("http://localhost:5000/api/documents/chats/search", {
              headers
            })
          ]);

        const documentData = await documentResponse.json();
        const conversationData = await conversationResponse.json();

        if (!documentResponse.ok) {
          throw new Error(
            documentData.message || "Failed to load documents"
          );
        }

        if (!conversationResponse.ok) {
          throw new Error(
            conversationData.message || "Failed to load conversations"
          );
        }

        const documentList =
          documentData.documents || documentData;

        setDocuments(
          Array.isArray(documentList) ? documentList : []
        );

        setConversations(
          Array.isArray(conversationData.conversations)
            ? conversationData.conversations
            : []
        );

      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Search conversations
  const handleSearch = (e) => {
    e.preventDefault();
    setAppliedSearch(search.trim().toLowerCase());
  };

  // Filter conversations
  const filteredConversations = conversations.filter((chat) => {
    const searchText = [
      chat.question || "",
      chat.answer || "",
      chat.document?.title || ""
    ].join(" ").toLowerCase();

    const matchesSearch =
      !appliedSearch || searchText.includes(appliedSearch);

    const matchesDocument =
      !selectedDocument ||
      chat.document?._id === selectedDocument;

    return matchesSearch && matchesDocument;
  });

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">

      <h2 className="text-xl font-bold mb-4">
        Search & Filter Conversations
      </h2>

      {/* Search and Filter */}
      <form
        onSubmit={handleSearch}
        className="flex flex-col md:flex-row gap-3 mb-5"
      >
        <input
          type="text"
          placeholder="Search previous questions or answers..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 border rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
        />

        <select
          value={selectedDocument}
          onChange={(e) => setSelectedDocument(e.target.value)}
          className="border rounded-lg px-4 py-2"
        >
          <option value="">All Documents</option>

          {documents.map((document) => (
            <option key={document._id} value={document._id}>
              {document.title}
            </option>
          ))}
        </select>

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          Search
        </button>

        <button
          type="button"
          onClick={() => {
            setSearch("");
            setAppliedSearch("");
            setSelectedDocument("");
          }}
          className="bg-gray-200 text-gray-700 px-5 py-2 rounded-lg hover:bg-gray-300"
        >
          Clear
        </button>
      </form>

      {/* Loading */}
      {loading && (
        <p className="text-blue-600">
          Loading previous conversations...
        </p>
      )}

      {/* Error */}
      {error && (
        <p className="text-red-600 mb-4">
          {error}
        </p>
      )}

      {/* Results Count */}
      {!loading && !error && (
        <p className="text-sm text-gray-500 mb-4">
          {filteredConversations.length} conversation(s) found
        </p>
      )}

      {/* Conversation Results */}
      {!loading && !error && filteredConversations.length > 0 && (
        <div className="space-y-4">
          {filteredConversations.map((chat) => (
            <div
              key={chat._id}
              className="border rounded-lg p-5 hover:shadow-md transition"
            >
              <p className="text-sm text-blue-600 font-medium mb-3">
                Document:{" "}
                {chat.document?.title || "Document unavailable"}
              </p>

              <p className="font-semibold text-gray-800">
                Question:
              </p>

              <p className="text-gray-700 mt-1">
                {chat.question}
              </p>

              <p className="font-semibold text-gray-800 mt-4">
                AI Answer:
              </p>

              <p className="text-gray-700 mt-1 whitespace-pre-wrap">
                {chat.answer}
              </p>

              <p className="text-xs text-gray-400 mt-4">
                {new Date(chat.createdAt).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && filteredConversations.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No matching conversations found.
        </div>
      )}

    </div>
  );
}

export default ConversationSearch;