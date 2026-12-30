import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";

import {
  handleUpload
} from "../middleware/uploadMiddleware.js";

import {
  askQuestion,
  getChatHistory,
  searchConversations
} from "../controllers/aiController.js";

import {
  uploadDocument,
  getDocuments,
  getDocumentById,
  downloadDocument,
  deleteDocument,
  searchDocuments
} from "../controllers/documentController.js";

const router = express.Router();

// Upload Document with Error Handling
router.post(
  "/upload",
  authMiddleware,
  handleUpload,
  uploadDocument
);

// Search Documents
router.get("/search", authMiddleware, searchDocuments);

// Search Previous Conversations
router.get("/chats/search", authMiddleware, searchConversations);

// Get All Documents
router.get("/", authMiddleware, getDocuments);

// Ask AI Question
router.post("/:id/ask", authMiddleware, askQuestion);

// Get Chat History
router.get("/:id/chats", authMiddleware, getChatHistory);

// Download Document
router.get("/:id/download", authMiddleware, downloadDocument);

// Get Single Document
router.get("/:id", authMiddleware, getDocumentById);

// Delete Document
router.delete("/:id", authMiddleware, deleteDocument);

export default router;