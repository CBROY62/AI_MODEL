# Error Fix Guide - "Sorry, I encountered an error"

## Main Issues और Solutions

### 1. Google Gemini API Key Missing (सबसे common issue)

**Error:** "Sorry, I encountered an error. Please try again."

**Solution:**

1. Google Gemini API key लें:
   - Visit: https://makersuite.google.com/app/apikey
   - Sign in with Google account
   - Create new API key
   - Copy the API key

2. Backend folder में `.env` file बनाएं:
   ```env
   GOOGLE_GEMINI_API_KEY=your_api_key_here
   MONGODB_URI=mongodb://localhost:27017/ai_chatbot
   JWT_SECRET=your_secret_key
   PORT=5000
   ```

3. Backend restart करें:
   ```bash
   cd backend
   npm run dev
   ```

### 2. Backend Server Not Running

**Error:** "Failed to connect to server"

**Solution:**
- Backend server start करें:
  ```bash
  cd backend
  npm run dev
  ```
- Check करें कि server `http://localhost:5000` पर run हो रहा है

### 3. MongoDB Not Running

**Error:** "MongoDB Connection Error"

**Solution:**
- MongoDB start करें:
  ```bash
  # Windows
  mongod

  # Linux/Mac
  sudo systemctl start mongod
  ```
- या MongoDB Atlas use करें और connection string update करें

### 4. CORS Error

**Error:** CORS policy blocked

**Solution:**
- Backend में CORS already configured है
- Frontend `http://localhost:3000` से run करें
- Backend `http://localhost:5000` पर run करें

### 5. Network/Connection Issues

**Error:** Network error या timeout

**Solution:**
- Internet connection check करें
- Firewall settings check करें
- Backend और Frontend दोनों same network पर होने चाहिए

## Step-by-Step Debugging

### Step 1: Check Backend Console

Backend terminal में errors check करें:
```bash
cd backend
npm run dev
```

Common errors:
- `GOOGLE_GEMINI_API_KEY is not set` → API key add करें
- `MongoDB Connection Error` → MongoDB start करें
- `Port 5000 already in use` → Port change करें या process kill करें

### Step 2: Check Frontend Console

Browser console (F12) में errors check करें:
- Network tab में API calls check करें
- Console tab में JavaScript errors check करें

### Step 3: Test API Directly

Postman या Thunder Client में test करें:

```http
POST http://localhost:5000/api/chat
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json

{
  "message": "Hello",
  "stream": false
}
```

### Step 4: Check Environment Variables

Backend में `.env` file check करें:
```bash
cd backend
cat .env
```

Required variables:
- `GOOGLE_GEMINI_API_KEY` (required)
- `MONGODB_URI` (optional, default: mongodb://localhost:27017/ai_chatbot)
- `JWT_SECRET` (optional, default secret will be used)

## Quick Fix Checklist

- [ ] Google Gemini API key `.env` file में set है
- [ ] Backend server running है (`npm run dev`)
- [ ] Frontend server running है (`npm run dev`)
- [ ] MongoDB running है
- [ ] Browser console में कोई errors नहीं हैं
- [ ] Network tab में API calls successful हैं
- [ ] User logged in है (token valid है)

## Common Error Messages और Solutions

| Error Message | Solution |
|--------------|----------|
| "Google Gemini API key is not configured" | `.env` file में `GOOGLE_GEMINI_API_KEY` add करें |
| "Failed to connect to server" | Backend server start करें |
| "Invalid credentials" | Login करें या register करें |
| "Token expired" | Logout करके फिर से login करें |
| "MongoDB Connection Error" | MongoDB start करें |

## Still Not Working?

1. **Backend logs check करें** - Terminal में detailed errors दिखेंगे
2. **Browser Network tab check करें** - Failed requests देखें
3. **Console errors check करें** - JavaScript errors देखें
4. **API key verify करें** - Gemini API key valid है या नहीं

## Test API Key

Backend में test करें:
```javascript
// Test in backend console
const { GoogleGenerativeAI } = require('@google/generative-ai');
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
const result = await model.generateContent('Hello');
console.log(result.response.text());
```

अगर यह काम करता है, तो API key valid है!
