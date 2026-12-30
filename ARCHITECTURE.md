# System Architecture

## 1. Project Overview

The AI-Powered Knowledge Base Assistant is a full-stack application that allows users to upload documents and ask questions using Google Gemini AI.

The application uses a frontend, backend, database, file storage, and AI integration.

## 2. Project Structure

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
├── ARCHITECTURE.md
└── .gitignore
```

## 3. Frontend Architecture

Technologies:
- React.js
- Vite
- Tailwind CSS
- React Router

Responsibilities:
- User registration and login.
- Document upload and preview.
- AI question interface.
- Chat history.
- Document search.
- Dashboard and statistics.

## 4. Backend Architecture

Technologies:
- Node.js
- Express.js
- Multer
- JWT

Responsibilities:
- Handle REST API requests.
- Authenticate users.
- Validate uploaded documents.
- Manage documents and conversations.
- Communicate with Google Gemini API.
- Handle application errors.

## 5. Database Design

Database: MongoDB

The application uses three main collections.

### Users Collection

Stores:
- Name
- Email
- Password (hashed)

### Documents Collection

Stores:
- User reference
- Document title
- File name
- File path
- File type
- Extracted document text

### Chats Collection

Stores:
- User reference
- Document reference
- Question
- AI answer
- Created and updated timestamps

## 6. Authentication Approach

JWT (JSON Web Token) authentication is used.

Authentication flow:

1. User registers with name, email, and password.
2. Password is hashed before storage.
3. User logs in with email and password.
4. Backend verifies credentials.
5. Backend issues a JWT token.
6. Frontend uses the token when accessing protected APIs.
7. Authentication middleware verifies the token.

## 7. Major Engineering Decisions

- React was selected to build reusable frontend components.
- Express.js was selected to create REST APIs.
- MongoDB was selected for flexible document and conversation storage.
- JWT was selected for authentication.
- Multer was selected for document uploads.
- Google Gemini was selected for AI-powered question answering.
- Local storage is used for uploaded document files.

## 8. Application Flow

```text
User
  |
  v
React Frontend
  |
  v
Express REST API
  |
  v
JWT Authentication
  |
  +----------------+
  |                |
  v                v
MongoDB         File Storage
  |
  v
Gemini AI
  |
  v
AI Response
  |
  v
Chat History
```

## 9. Security

- JWT authentication.
- Password hashing.
- Protected API routes.
- File type validation.
- File size validation.
- Helmet security middleware.
- CORS configuration.
- API rate limiting.

## 10. Future Improvements and Scalability

If the application needs to support more users and larger workloads, I would:

- Move uploaded documents to cloud storage.
- Add pagination for documents and conversations.
- Add automated unit and integration tests.
- Introduce Redis caching for frequently accessed data.
- Add role-based access control.
- Implement streaming AI responses.
- Add OCR support for scanned documents.
- Deploy the frontend and backend to cloud platforms.

## 11. Conclusion

The application follows a modular full-stack architecture. Separating frontend, backend, database, file storage, and AI responsibilities makes the application easier to maintain and extend.