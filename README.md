# AI-Powered Knowledge Base Assistant

## Project Overview

The AI-Powered Knowledge Base Assistant is a full-stack web application that allows users to upload documents and ask questions about their content using Artificial Intelligence.

Users can upload PDF, TXT, and MD files, view and download documents, and receive AI-generated answers.

## Features

- User registration and login
- JWT authentication
- Secure document upload
- PDF, TXT, and MD file support
- Document preview and download
- Delete uploaded documents
- AI-powered question answering using Gemini
- Chat history
- Search documents
- Search previous conversations
- Dashboard with document and question statistics
- File validation and error handling
- Responsive user interface

## Technologies Used

### Frontend
- React.js
- Vite
- Tailwind CSS
- React Router

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Multer
- PDFParse

### AI Integration
- Google Gemini API

## Project Structure

```text
ai-knowledge-assistant/
│
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
├── README.md
├── AI_USAGE.md
├── DEBUG_NOTES.md
└── ARCHITECTURE.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone  https://github.com/jsadashivani-web/-ai-knowledge-assistant.git
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder.

Add the following environment variables:

```env
PORT=5000
MONGODB_URI=mongodb+srv://jsadashivani_db_user:SlDtVWLNEfQDleqY@cluster0.gty94vq.mongodb.net/ai_knowledge_assistant?retryWrites=true&w=majority

JWT_SECRET=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjZiMzNkMzUzMmYzZjQ5MjQxNGI5OTI0MCIsImlhdCI6MTc5ODYxMzI3NSwiZXhwIjoxNzk4Njk5Njc1fQ.eK7_3FdVH4w8QNeXbEtrTADewnWYM2kc4Lui7hO7LUo 
GEMINI_API_KEY = ***************************
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local frontend URL displayed in the terminal.

## Supported File Types

- PDF
- TXT
- MD

Maximum upload size: 10 MB.

## Main Application Functionalities

1. Register or log in.
2. Upload a supported document.
3. View uploaded documents.
4. Ask questions about uploaded documents.
5. Receive AI-generated answers.
6. View previous conversations.
7. Search documents and conversations.
8. Download or delete documents.

## Security

- JWT-based authentication
- Protected API routes
- Password hashing
- File type validation
- File size validation
- CORS configuration
- Helmet security middleware
- API rate limiting

## Design Decisions

1. **React.js:** Selected for building a reusable and interactive frontend.
2. **Node.js and Express.js:** Used to create REST APIs and handle backend operations.
3. **MongoDB:** Selected as the database for storing users, documents, and conversations.
4. **JWT Authentication:** Used to protect private API routes and authenticate users.
5. **Multer:** Used for handling document uploads with file type and size validation.
6. **Google Gemini API:** Integrated to provide AI-powered question answering.
7. **Local File Storage:** Uploaded documents are stored in the backend uploads directory.

## Future Improvements

- Cloud document storage
- More document formats
- Improved AI responses
- Live application deployment
- Advanced dashboard analytics

## Author

Developed as a Full Stack Developer Assessment Project.
