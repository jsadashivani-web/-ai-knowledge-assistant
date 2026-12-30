import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import UploadDocument from "../components/UploadDocument.jsx";
import DocumentList from "../components/DocumentList.jsx";
import ConversationSearch from "../components/ConversationSearch.jsx";

function Dashboard() {
  const navigate = useNavigate();

  const [documentCount, setDocumentCount] = useState(0);
  const [questionCount, setQuestionCount] = useState(0);
  const [recentUploads, setRecentUploads] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch Dashboard Statistics
  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:5000/api/documents",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      if (response.status === 401) {
        localStorage.removeItem("token");
        navigate("/login");
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to fetch documents");
      }

      const documents = data.documents || data;

      setDocumentCount(documents.length);

      // Display three recent uploads
      setRecentUploads(documents.slice(0, 3));

      // Calculate total questions from document chat histories
      const chatResponses = await Promise.all(
        documents.map(async (document) => {
          const chatResponse = await fetch(
            `http://localhost:5000/api/documents/${document._id}/chats`,
            {
              headers: {
                Authorization: `Bearer ${token}`
              }
            }
          );

          if (!chatResponse.ok) {
            return [];
          }

          const chatData = await chatResponse.json();
          return chatData.chats || [];
        })
      );

      const totalQuestions = chatResponses.reduce(
        (total, chats) => total + chats.length,
        0
      );

      setQuestionCount(totalQuestions);

    } catch (error) {
      console.error("Dashboard Error:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();

    window.addEventListener("documentUploaded", fetchDashboardData);
    window.addEventListener("documentDeleted", fetchDashboardData);

    return () => {
      window.removeEventListener("documentUploaded", fetchDashboardData);
      window.removeEventListener("documentDeleted", fetchDashboardData);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Navbar */}
      <nav className="bg-white shadow-sm px-6 py-4">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-xl md:text-2xl font-bold text-blue-700">
            AI Knowledge Assistant
          </h1>

          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600"
          >
            Logout
          </button>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-10">

        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-8 rounded-2xl shadow-lg">
          <h2 className="text-3xl font-bold mb-3">
            Welcome to Your Dashboard!
          </h2>

          <p className="text-blue-100 text-lg">
            Upload your documents and use AI to find answers to your questions.
          </p>
        </div>

        {/* Statistics Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">

          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-gray-500 font-medium">
              Total Documents
            </h3>

            <p className="text-3xl font-bold text-blue-600 mt-2">
              {loading ? "..." : documentCount}
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-gray-500 font-medium">
              Questions Asked
            </h3>

            <p className="text-3xl font-bold text-purple-600 mt-2">
              {loading ? "..." : questionCount}
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-gray-500 font-medium">
              Supported Files
            </h3>

            <p className="text-2xl font-bold text-green-600 mt-2">
              PDF, TXT, MD
            </p>
          </div>

        </div>

        {/* Recent Uploads */}
        <section className="mt-8 bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-xl font-bold text-gray-800 mb-4">
            Recent Uploads
          </h2>

          {loading ? (
            <p className="text-gray-500">Loading recent uploads...</p>
          ) : recentUploads.length === 0 ? (
            <p className="text-gray-500">
              No documents uploaded yet.
            </p>
          ) : (
            <div className="space-y-3">
              {recentUploads.map((document) => (
                <div
                  key={document._id}
                  className="border rounded-lg p-4 flex flex-col sm:flex-row sm:justify-between gap-2"
                >
                  <span className="font-medium text-gray-700">
                    {document.title}
                  </span>

                  <span className="text-sm text-gray-500">
                    {new Date(document.createdAt).toLocaleDateString()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Upload Section */}
        <section className="mt-8">
          <UploadDocument />
        </section>

        {/* Conversation Search */}
        <section className="mt-8">
          <ConversationSearch />
        </section>

        {/* Documents Section */}
        <section className="mt-8">
          <DocumentList />
        </section>

      </main>

      {/* Footer */}
      <footer className="text-center text-gray-500 py-6">
        © 2026 AI Knowledge Assistant. All rights reserved.
      </footer>

    </div>
  );
}

export default Dashboard;