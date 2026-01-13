# Quick Setup Guide - AI Chatbot

## 🚀 Automatic Setup (Recommended)

### Step 1: Setup Script Run करें

```bash
cd backend
npm run setup
```

यह script आपसे पूछेगी:
- MongoDB Connection String
- Google Gemini API Key
- JWT Secret (optional)
- Server Port (optional)

और automatically `.env` file बना देगी!

## 📝 Manual Setup

अगर automatic setup नहीं चाहिए, तो manually करें:

### Step 1: .env File बनाएं

`backend` folder में `.env` file बनाएं:

```bash
cd backend
# Windows
type nul > .env

# Linux/Mac
touch .env
```

### Step 2: .env File में Content Add करें

`.env.example` file को copy करें:

```bash
# Windows
copy .env.example .env

# Linux/Mac
cp .env.example .env
```

### Step 3: Values Update करें

`.env` file खोलें और अपने values add करें:

```env
# MongoDB Atlas Connection String
MONGODB_URI=mongodb+srv://username:password@milk.xxxxx.mongodb.net/ai_chatbot?retryWrites=true&w=majority

# Server Port
PORT=5000

# JWT Secret
JWT_SECRET=your_secret_key_here

# Google Gemini API Key
GOOGLE_GEMINI_API_KEY=your_api_key_here
```

## 🔑 MongoDB Atlas Connection String कैसे लें

1. **MongoDB Atlas** में जाएं: https://cloud.mongodb.com
2. **Cluster** select करें (आपका "Milk" cluster)
3. **"Connect"** button click करें
4. **"Connect your application"** select करें
5. **Driver:** Node.js select करें
6. **Connection string** copy करें
7. `<username>` और `<password>` replace करें
8. Database name add करें: `/ai_chatbot`

**Example:**
```
mongodb+srv://myuser:mypass123@milk.abc123.mongodb.net/ai_chatbot?retryWrites=true&w=majority
```

## 🔑 Google Gemini API Key कैसे लें

1. Visit: https://makersuite.google.com/app/apikey
2. Google account से sign in करें
3. **"Create API Key"** click करें
4. API key copy करें
5. `.env` file में paste करें

## ✅ Setup Complete Check करें

### Step 1: Backend Start करें

```bash
cd backend
npm run dev
```

### Step 2: Success Messages Check करें

अगर सब ठीक है, तो ये messages दिखेंगे:

```
✅ MongoDB Connected Successfully
🚀 Server running on port 5000
📍 API: http://localhost:5000/api
```

### Step 3: Health Check करें

Browser में या Postman में:
```
GET http://localhost:5000/api/health
```

Response:
```json
{
  "status": "OK",
  "message": "Server is running"
}
```

## 🐛 Troubleshooting

### Error: "MongoDB Connection Error"

**Solutions:**
1. MongoDB Atlas में IP whitelist करें
2. Connection string में username/password check करें
3. Database user exists है या नहीं check करें

### Error: "GOOGLE_GEMINI_API_KEY is not set"

**Solution:**
- `.env` file में API key add करें
- Backend restart करें

### Error: "Port 5000 already in use"

**Solution:**
- `.env` file में PORT change करें
- या process kill करें: `taskkill /F /IM node.exe` (Windows)

## 📋 Setup Checklist

- [ ] MongoDB Atlas connection string लिया
- [ ] Database user create किया
- [ ] IP address whitelist किया
- [ ] Google Gemini API key लिया
- [ ] `.env` file बनाई
- [ ] All values `.env` में add किए
- [ ] Backend start किया
- [ ] Connection successful message देखा

## 🎯 Quick Commands

```bash
# Setup script run करें
cd backend && npm run setup

# Backend start करें
npm run dev

# Health check करें
curl http://localhost:5000/api/health
```

## 💡 Tips

1. **.env file** को कभी commit न करें (already in .gitignore)
2. **Production** में strong JWT_SECRET use करें
3. **MongoDB Atlas** में IP whitelist properly configure करें
4. **API keys** को secure रखें

Happy Coding! 🚀
