# Quick Debug Guide - Error Fix

## Step 1: Backend Console Check करें

Backend terminal में ये check करें:

```bash
cd backend
npm run dev
```

**क्या दिख रहा है?**

### अगर ये error दिखे:
```
⚠️  WARNING: GOOGLE_GEMINI_API_KEY is not set
```
**Solution:** `.env` file में API key add करें

### अगर ये error दिखे:
```
❌ MongoDB Connection Error
```
**Solution:** MongoDB start करें

### अगर ये error दिखे:
```
Gemini API Error: [API_KEY_INVALID]
```
**Solution:** API key invalid है, नया key लें

## Step 2: Browser Console Check करें

Browser में F12 दबाएं और Console tab check करें:

**Network Tab में:**
- `/api/chat` request check करें
- Status code क्या है? (200, 400, 500?)
- Response में क्या error message है?

## Step 3: Quick Test

### Test 1: API Key Check
Backend terminal में:
```bash
node -e "console.log('API Key:', process.env.GOOGLE_GEMINI_API_KEY ? 'SET' : 'NOT SET')"
```

### Test 2: Direct API Test
Postman या Browser में:
```http
GET http://localhost:5000/api/health
```

अगर response आता है, backend running है।

### Test 3: Chat API Test
```http
POST http://localhost:5000/api/chat
Authorization: Bearer YOUR_TOKEN
Content-Type: application/json

{
  "message": "Hello",
  "stream": false
}
```

## Common Solutions

### Solution 1: API Key Add करें
```bash
# backend/.env file बनाएं
GOOGLE_GEMINI_API_KEY=your_key_here
MONGODB_URI=mongodb://localhost:27017/ai_chatbot
```

### Solution 2: Backend Restart
```bash
cd backend
# Ctrl+C से stop करें
npm run dev
```

### Solution 3: Frontend Restart
```bash
cd frontend
# Ctrl+C से stop करें
npm run dev
```

## Error Messages और Solutions

| Backend Console में दिखे | Solution |
|-------------------------|----------|
| "GOOGLE_GEMINI_API_KEY is not set" | `.env` file में API key add करें |
| "MongoDB Connection Error" | MongoDB start करें |
| "Port 5000 already in use" | Port change करें या process kill करें |
| "API_KEY_INVALID" | नया API key लें |

## अगर अभी भी Error आ रहा है:

1. **Backend terminal का screenshot भेजें** - वहाँ actual error दिखेगा
2. **Browser console का screenshot भेजें** - Network tab में failed request check करें
3. **`.env` file check करें** - API key properly set है या नहीं

## Quick Fix Commands

```bash
# 1. Backend folder में जाएं
cd backend

# 2. .env file check करें
cat .env

# 3. अगर .env नहीं है, बनाएं
echo "GOOGLE_GEMINI_API_KEY=your_key_here" > .env
echo "MONGODB_URI=mongodb://localhost:27017/ai_chatbot" >> .env

# 4. Backend restart करें
npm run dev
```

**Note:** Backend terminal में actual error message दिखेगा - वो share करें तो exact fix बता सकूंगा!
