import Document from "../models/Document.js";
import fs from "fs/promises";
import { PDFParse } from "pdf-parse";

// 1. Upload Document
export const uploadDocument = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Please upload a file"
      });
    }

    let extractedText = "";

    if (req.file.mimetype === "application/pdf") {
      const parser = new PDFParse({
        data: await fs.readFile(req.file.path)
      });

      const result = await parser.getText();
      extractedText = result.text;

      await parser.destroy();
    } else {
      extractedText = await fs.readFile(req.file.path, "utf8");
    }

    const document = await Document.create({
      user: req.user.id,
      title: req.file.originalname,
      fileName: req.file.filename,
      filePath: req.file.path,
      fileType: req.file.mimetype,
      extractedText
    });

    res.status(201).json({
      message: "Document uploaded successfully",
      document
    });

  } catch (error) {
    console.error("Upload error:", error);

    res.status(500).json({
      message: "Document upload failed",
      error: error.message
    });
  }
};


// 2. Get All Documents
export const getDocuments = async (req, res) => {
  try {
    const documents = await Document.find({
      user: req.user.id
    }).sort({ createdAt: -1 });

    res.status(200).json({
      message: "Documents fetched successfully",
      count: documents.length,
      documents
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch documents",
      error: error.message
    });
  }
};


// 3. Get Single Document
export const getDocumentById = async (req, res) => {
  try {
    const document = await Document.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!document) {
      return res.status(404).json({
        message: "Document not found"
      });
    }

    res.status(200).json({
      message: "Document fetched successfully",
      document
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch document",
      error: error.message
    });
  }
};


// 4. Download Document
export const downloadDocument = async (req, res) => {
  try {
    const document = await Document.findOne({
      _id: req.params.id,
      user: req.user.id
    });

    if (!document) {
      return res.status(404).json({
        message: "Document not found"
      });
    }

    await fs.access(document.filePath);

    res.download(document.filePath, document.title, (error) => {
      if (error && !res.headersSent) {
        console.error("Download error:", error);

        res.status(500).json({
          message: "Failed to download document"
        });
      }
    });

  } catch (error) {
    console.error("Download error:", error);

    res.status(500).json({
      message: "Failed to download document"
    });
  }
};


// 5. Delete Document
export const deleteDocument = async (req, res) => {
  try {
    const document = await Document.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id
    });

    if (!document) {
      return res.status(404).json({
        message: "Document not found"
      });
    }

    await fs.unlink(document.filePath).catch(() => {});

    res.status(200).json({
      message: "Document deleted successfully"
    });

  } catch (error) {
    console.error("Delete error:", error);

    res.status(500).json({
      message: "Failed to delete document",
      error: error.message
    });
  }
};


// 6. Search Documents
export const searchDocuments = async (req, res) => {
  try {
    const { search } = req.query;

    if (!search || !search.trim()) {
      return res.status(400).json({
        message: "Please enter a search keyword"
      });
    }

    const documents = await Document.find({
      user: req.user.id,
      title: {
        $regex: search.trim(),
        $options: "i"
      }
    }).sort({ createdAt: -1 });

    res.status(200).json({
      message: "Search results fetched successfully",
      count: documents.length,
      documents
    });

  } catch (error) {
    console.error("Search error:", error);

    res.status(500).json({
      message: "Failed to search documents",
      error: error.message
    });
  }
};