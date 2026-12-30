# Debugging Notes

During development, I encountered and resolved the following issues.

## Issue 1: Backend Connection Error

**Problem:**
The frontend or API testing tool showed `ECONNREFUSED 127.0.0.1:5000`.

**Root Cause:**
The backend server was not running on port 5000.

**Investigation:**
Checked the backend terminal and verified whether the server was running.

**Solution:**
Navigated to the backend directory and started the server using:

```bash
npm run dev
```

## Issue 2: Duplicate Email Registration

**Problem:**
Registration returned a `409 Conflict` response.

**Root Cause:**
The email address was already registered in MongoDB.

**Investigation:**
Checked the registration request and identified that the email already existed.

**Solution:**
Tested registration with a different email address and verified the login functionality.

## Issue 3: Unsupported File Upload

**Problem:**
Uploading video or other unsupported files returned an error.

**Root Cause:**
The application only supports PDF, TXT, and MD documents.

**Investigation:**
Checked the Multer upload middleware and file validation configuration.

**Solution:**
Implemented file type validation and clear error messages for unsupported files.

## Issue 4: AI Question Answering Error

**Problem:**
The AI assistant initially failed to return answers correctly.

**Root Cause:**
There were issues with AI controller response handling and API configuration.

**Investigation:**
Reviewed the Gemini integration and tested the backend API response.

**Solution:**
Corrected the AI controller and verified that questions and answers were saved successfully.

## Issue 5: Chat History Display Issue

**Problem:**
Previous conversations were not displaying correctly.

**Root Cause:**
The chat history API response and frontend fetching logic needed correction.

**Investigation:**
Checked the chat history controller and React component.

**Solution:**
Updated the API response handling and tested chat history after refreshing the page.

## Conclusion

Debugging helped improve application reliability, error handling, API integration, and overall functionality.