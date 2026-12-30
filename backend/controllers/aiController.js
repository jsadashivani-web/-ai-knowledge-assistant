import { GoogleGenAI } from "@google/genai";
import Document from "../models/Document.js";
import Chat from "../models/Chat.js";

// Ask Question About Document
export const askQuestion = async (req, res) => {
  try {
    const { question } = req.body;

    if (typeof question !== "string" || !question.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter a question"
      });
    }

    // Find user's document
    const document = await Document.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found"
      });
    }

    // Check Gemini API key
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        success: false,
        message: "Gemini API key is missing"
      });
    }

    // Initialize Gemini AI
    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY
    });

    const prompt = `
You are a helpful AI assistant.

Instructions:
1. First, check the uploaded document for the answer.
2. If the answer is available, answer using the document.
3. If it is not available, use your general knowledge.
4. Keep answers simple and clear.

Uploaded Document:
${document.extractedText}

User Question:
${question.trim()}
`;

    // Generate AI response
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt
    });

    const answer = response.text;

    if (!answer) {
      throw new Error("AI returned an empty response");
    }

    // Save conversation in MongoDB
    const chat = await Chat.create({
      user: req.user.id,
      document: document._id,
      question: question.trim(),
      answer
    });

    return res.status(200).json({
      success: true,
      message: "Answer generated successfully",
      answer,
      chat
    });

  } catch (error) {
    console.error("AI Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to generate answer",
      error: error.message
    });
  }
};


// Get Chat History for a Document
export const getChatHistory = async (req, res) => {
  try {
    const document = await Document.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!document) {
      return res.status(404).json({
        success: false,
        message: "Document not found"
      });
    }

    const chats = await Chat.find({
      user: req.user.id,
      document: document._id
    })
      .populate("document", "title")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "Chat history fetched successfully",
      count: chats.length,
      chats
    });

  } catch (error) {
    console.error("Chat History Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch chat history",
      error: error.message
    });
  }
};


// Search Previous Conversations
export const searchConversations = async (req, res) => {
  try {
    const search = req.query.search?.trim() || "";

    const filter = {
      user: req.user.id
    };

    if (search) {
      const safeSearch = search.replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
      );

      filter.question = {
        $regex: safeSearch,
        $options: "i"
      };
    }

    const conversations = await Chat.find(filter)
      .populate("document", "title")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      message: "Conversations fetched successfully",
      count: conversations.length,
      conversations
    });

  } catch (error) {
    console.error("Conversation Search Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to search conversations",
      error: error.message
    });
  }
};

export default askQuestion;