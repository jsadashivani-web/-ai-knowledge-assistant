import { useEffect, useState } from "react";

function AskQuestion({ documentId }) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [chatHistory, setChatHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [error, setError] = useState("");

  // Fetch Previous Conversations
  const fetchChatHistory = async () => {
    try {
      setHistoryLoading(true);

      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:5000/api/documents/${documentId}/chats`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch chat history");
      }

      setChatHistory(data.chats || []);

    } catch (error) {
      setError(error.message);
    } finally {
      setHistoryLoading(false);
    }
  };

  // Load History When Component Opens
  useEffect(() => {
    fetchChatHistory();
  }, [documentId]);

  // Ask AI Question
  const handleAsk = async (e) => {
    e.preventDefault();

    if (!question.trim()) {
      setError("Please enter a question");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setAnswer("");

      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:5000/api/documents/${documentId}/ask`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ question })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to get answer");
      }

      setAnswer(data.answer);

      setQuestion("");

      // Refresh Previous Conversations
      await fetchChatHistory();

    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-4 border-t pt-4">

      <h3 className="text-lg font-bold mb-3">
        AI Knowledge Assistant
      </h3>

      {/* Ask Question */}
      <form onSubmit={handleAsk}>

        <input
          type="text"
          placeholder="Ask a question about this document..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className="w-full border p-3 rounded-lg mb-3"
        />

        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Thinking..." : "Ask AI"}
        </button>

      </form>

      {/* Error Message */}
      {error && (
        <p className="text-red-600 mt-3">
          {error}
        </p>
      )}

      {/* Latest AI Answer */}
      {answer && (
        <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg mt-4">
          <h4 className="font-bold mb-2 text-blue-700">
            Latest AI Answer
          </h4>

          <p className="text-gray-700 whitespace-pre-wrap">
            {answer}
          </p>
        </div>
      )}

      {/* Previous Conversations */}
      <div className="mt-6">

        <h3 className="text-lg font-bold mb-3">
          Chat History
        </h3>

        {historyLoading ? (
          <p className="text-gray-500">
            Loading conversations...
          </p>
        ) : chatHistory.length === 0 ? (
          <p className="text-gray-500">
            No previous conversations yet.
          </p>
        ) : (

          <div className="space-y-4">

            {chatHistory.map((chat) => (

              <div
                key={chat._id}
                className="border rounded-lg p-4 bg-gray-50"
              >

                <p className="font-semibold text-blue-700">
                  You asked:
                </p>

                <p className="mt-1 text-gray-700">
                  {chat.question}
                </p>

                <p className="font-semibold text-green-700 mt-3">
                  AI Response:
                </p>

                <p className="mt-1 text-gray-700 whitespace-pre-wrap">
                  {chat.answer}
                </p>

                <p className="text-xs text-gray-500 mt-3">
                  {new Date(chat.createdAt).toLocaleString()}
                </p>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>
  );
}

export default AskQuestion;