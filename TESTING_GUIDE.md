# Testing Guide - AI Chatbot

## Quick Setup for Testing

### 1. Backend Setup

```bash
cd backend
npm install
```

### 2. Create `.env` file (Optional - Default values will work)

Create `backend/.env`:
```env
MONGODB_URI=mongodb://localhost:27017/ai_chatbot
JWT_SECRET=your_secret_key_here
GOOGLE_GEMINI_API_KEY=your_gemini_api_key_here
PORT=5000
```

**Note:** अगर `.env` file नहीं है, तो default values use होंगी:
- JWT_SECRET: `default_secret_key_for_testing_only_change_in_production`
- MongoDB: `mongodb://localhost:27017/ai_chatbot`

### 3. Start MongoDB

```bash
# Windows
mongod

# Linux/Mac
sudo systemctl start mongod
```

### 4. Start Backend

```bash
cd backend
npm run dev
```

Backend `http://localhost:5000` पर चलेगा।

### 5. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Frontend `http://localhost:3000` पर चलेगा।

## Testing Login

### Option 1: Register New User

1. Browser में `http://localhost:3000` खोलें
2. "Sign up" पर click करें
3. Form भरें:
   - Name: कोई भी नाम
   - Email: test@example.com
   - Password: password123 (minimum 6 characters)
4. Register करें
5. Automatically login हो जाएगा

### Option 2: Quick Login (Testing के लिए)

अगर user पहले से exist करता है, तो:

1. Browser में `http://localhost:3000/login` खोलें
2. Email और Password enter करें
3. Login करें

### Option 3: API से Direct Login (Postman/Thunder Client)

**Register:**
```http
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Test User",
  "email": "test@example.com",
  "password": "password123"
}
```

**Login:**
```http
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123"
}
```

**Quick Login (Simplified):**
```http
POST http://localhost:5000/api/auth/quick-login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123"
}
```

## Common Issues & Solutions

### 1. JWT_SECRET Error

**Error:** `secretOrPrivateKey must have a value`

**Solution:** 
- `.env` file में `JWT_SECRET` add करें, या
- Code में default secret use होगा (testing के लिए OK है)

### 2. MongoDB Connection Error

**Error:** `MongoDB Connection Error`

**Solution:**
- MongoDB start करें: `mongod`
- या MongoDB Atlas use करें और connection string update करें

### 3. Google Gemini API Error

**Error:** `Failed to generate response`

**Solution:**
- Google Gemini API key लें: https://makersuite.google.com/app/apikey
- `.env` file में add करें:
  ```
  GOOGLE_GEMINI_API_KEY=your_api_key_here
  ```

### 4. CORS Error

**Error:** `CORS policy blocked`

**Solution:**
- Backend में CORS already configured है
- Frontend `http://localhost:3000` से run करें
- Backend `http://localhost:5000` पर run करें

## Testing Flow

1. ✅ Backend start करें
2. ✅ Frontend start करें
3. ✅ Browser में `http://localhost:3000` खोलें
4. ✅ Register/Login करें
5. ✅ Chat interface में message send करें
6. ✅ AI response check करें
7. ✅ Chat history check करें (sidebar में)

## Default Test Credentials

Testing के लिए आप ये credentials use कर सकते हैं:

```
Email: test@example.com
Password: password123
```

या कोई भी email/password से register करें।

## API Testing with cURL

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Send Chat Message
```bash
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{"message":"Hello, how are you?"}'
```

## Notes

- JWT_SECRET के बिना भी app चलेगा (default secret use होगा)
- Production में हमेशा strong JWT_SECRET use करें
- MongoDB local या Atlas दोनों काम करेंगे
- Google Gemini API key free tier में available है

Happy Testing! 🚀
