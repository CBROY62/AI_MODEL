# ChatGPT-like AI Chatbot - MERN Stack

A full-stack AI chatbot application built with MERN stack (MongoDB, Express, React, Node.js) and Google Gemini API.

## Features

- 🤖 **AI Chat Interface** - ChatGPT-like conversation experience
- 💬 **Streaming Responses** - Real-time AI responses with typing effect
- 📝 **Markdown Support** - Rich text formatting with code syntax highlighting
- 💾 **Chat History** - Save and manage conversation history
- 🔐 **User Authentication** - Secure JWT-based authentication
- 🌙 **Dark Mode** - Beautiful dark/light theme toggle
- 📱 **Responsive Design** - Works on desktop and mobile devices

## Technology Stack

### Backend
- Node.js & Express.js
- MongoDB & Mongoose
- Google Gemini API
- JWT Authentication
- bcryptjs for password hashing

### Frontend
- React 18
- React Router DOM
- Axios for API calls
- React Markdown for message rendering
- React Syntax Highlighter for code blocks
- Tailwind CSS for styling
- Vite for build tool

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- Google Gemini API Key ([Get it here](https://makersuite.google.com/app/apikey))

## Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd AI_MODEL
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory:

```env
MONGODB_URI=mongodb://localhost:27017/ai_chatbot
JWT_SECRET=your_super_secret_jwt_key_change_this
GOOGLE_GEMINI_API_KEY=your_google_gemini_api_key_here
PORT=5000
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

Create a `.env` file in the `frontend` directory (optional):

```env
VITE_API_URL=http://localhost:5000/api
```

### 4. Start MongoDB

Make sure MongoDB is running on your system:

```bash
# Windows
mongod

# Linux/Mac
sudo systemctl start mongod
# or
brew services start mongodb-community
```

## Running the Application

### Start Backend Server

```bash
cd backend
npm run dev
```

Backend will run on `http://localhost:5000`

### Start Frontend Server

```bash
cd frontend
npm run dev
```

Frontend will run on `http://localhost:3000`

## Usage

1. Open `http://localhost:3000` in your browser
2. Register a new account or login
3. Start chatting with the AI!
4. Your conversations are automatically saved
5. Access previous conversations from the sidebar

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout user

### Chat
- `POST /api/chat` - Send message (supports streaming)
- `GET /api/chat/conversations` - Get all conversations
- `GET /api/chat/conversations/:id` - Get specific conversation
- `DELETE /api/chat/conversations/:id` - Delete conversation
- `POST /api/chat/conversations/:id/title` - Update conversation title

## Project Structure

```
AI_MODEL/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Chat.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── chatRoutes.js
│   ├── services/
│   │   └── geminiService.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Auth/
│   │   │   ├── Chat/
│   │   │   └── Common/
│   │   ├── context/
│   │   ├── services/
│   │   └── App.jsx
│   └── package.json
│
└── README_CHATBOT.md
```

## Features in Detail

### Streaming Responses
The app uses Server-Sent Events (SSE) to stream AI responses in real-time, providing a ChatGPT-like experience.

### Markdown Support
- Code blocks with syntax highlighting
- Lists, links, headings
- Inline code formatting

### Chat History
- All conversations are saved in MongoDB
- Auto-generated titles from first message
- Search and filter conversations
- Delete conversations

### Authentication
- Secure password hashing with bcrypt
- JWT token-based authentication
- Protected routes

### Dark Mode
- Toggle between light and dark themes
- Theme preference saved in localStorage
- Smooth transitions

## Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running
- Check `MONGODB_URI` in `.env` file
- For MongoDB Atlas, use the connection string from Atlas dashboard

### Google Gemini API Error
- Verify your API key is correct
- Check API quota/limits
- Ensure API key has proper permissions

### CORS Issues
- Backend CORS is configured for `http://localhost:3000`
- Update CORS settings in `backend/server.js` if using different port

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
