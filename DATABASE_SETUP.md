# Database Setup Guide - MongoDB

## Database कहाँ Set है?

### 1. **Database Connection** 
📍 **Location:** `backend/server.js` (Line 34-40)

```javascript
// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ai_chatbot';
const PORT = process.env.PORT || 5000;

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
```

**Default Connection:**
- **Host:** `localhost`
- **Port:** `27017` (MongoDB default port)
- **Database Name:** `ai_chatbot`

### 2. **Database Models**
📍 **Location:** `backend/models/` folder

#### Models:
- **`User.js`** - User authentication data
  - Fields: name, email, password (hashed)
  - Collection name: `users`

- **`Chat.js`** - Chat conversations data
  - Fields: userId, title, messages array, timestamps
  - Collection name: `chats`

## Database Setup करने के Steps

### Option 1: Local MongoDB (Recommended for Development)

#### Step 1: MongoDB Install करें

**Windows:**
1. Download MongoDB: https://www.mongodb.com/try/download/community
2. Install MongoDB Community Edition
3. MongoDB automatically start होगा service के रूप में

**Linux:**
```bash
sudo apt-get update
sudo apt-get install -y mongodb
sudo systemctl start mongodb
```

**Mac:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

#### Step 2: MongoDB Start करें

**Windows:**
- MongoDB automatically start होता है
- या manually: `mongod` command run करें

**Linux/Mac:**
```bash
sudo systemctl start mongod
# या
mongod
```

#### Step 3: .env File बनाएं (Optional)

`backend/.env` file बनाएं:
```env
MONGODB_URI=mongodb://localhost:27017/ai_chatbot
PORT=5000
```

**Note:** अगर `.env` file नहीं है, तो default connection use होगा: `mongodb://localhost:27017/ai_chatbot`

### Option 2: MongoDB Atlas (Cloud - Free)

#### Step 1: MongoDB Atlas Account बनाएं
1. Visit: https://www.mongodb.com/cloud/atlas
2. Free account बनाएं
3. Create a new cluster (Free tier available)

#### Step 2: Connection String लें
1. Atlas dashboard में "Connect" button click करें
2. "Connect your application" select करें
3. Connection string copy करें

#### Step 3: .env File में Add करें
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ai_chatbot?retryWrites=true&w=majority
PORT=5000
```

**Example:**
```
MONGODB_URI=mongodb+srv://myuser:mypassword@cluster0.xxxxx.mongodb.net/ai_chatbot?retryWrites=true&w=majority
```

## Database Structure

### Collections:

#### 1. **users** Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  createdAt: Date,
  updatedAt: Date
}
```

#### 2. **chats** Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (reference to users),
  title: String,
  messages: [
    {
      role: "user" | "assistant",
      content: String,
      timestamp: Date
    }
  ],
  lastMessageAt: Date,
  createdAt: Date,
  updatedAt: Date
}
```

## Database Connection Check करना

### Method 1: Backend Console में
Backend start करने पर:
```
✅ MongoDB Connected Successfully
🚀 Server running on port 5000
```

अगर error आए:
```
❌ MongoDB Connection Error: ...
```

### Method 2: MongoDB Shell से
```bash
# MongoDB shell open करें
mongosh

# Database list देखें
show dbs

# ai_chatbot database use करें
use ai_chatbot

# Collections देखें
show collections

# Users देखें
db.users.find()

# Chats देखें
db.chats.find()
```

### Method 3: MongoDB Compass (GUI Tool)
1. Download: https://www.mongodb.com/try/download/compass
2. Install करें
3. Connect: `mongodb://localhost:27017`
4. Database `ai_chatbot` देखें

## Common Issues और Solutions

### Issue 1: "MongoDB Connection Error"

**Solution:**
```bash
# MongoDB start करें
# Windows
mongod

# Linux/Mac
sudo systemctl start mongod
```

### Issue 2: "Port 27017 already in use"

**Solution:**
- MongoDB already running है
- या port change करें `.env` में:
```env
MONGODB_URI=mongodb://localhost:27018/ai_chatbot
```

### Issue 3: "Authentication failed" (Atlas)

**Solution:**
- Atlas में database user बनाएं
- IP address whitelist करें (0.0.0.0/0 for all)
- Connection string में correct password use करें

### Issue 4: Database नहीं दिख रहा

**Solution:**
- Database automatically create होगा जब पहली data save होगी
- Manual create करने की जरूरत नहीं

## Database Location (Local)

### Windows:
```
C:\Program Files\MongoDB\Server\<version>\data\db\
```

### Linux:
```
/var/lib/mongodb/
```

### Mac:
```
/usr/local/var/mongodb/
```

## Quick Setup Commands

### 1. MongoDB Start (Windows)
```bash
# Command Prompt में
mongod
```

### 2. MongoDB Start (Linux/Mac)
```bash
sudo systemctl start mongod
# या
brew services start mongodb-community
```

### 3. Backend Start
```bash
cd backend
npm run dev
```

### 4. Check Connection
Browser में: `http://localhost:5000/api/health`

## Environment Variables

### `.env` File Structure:
```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/ai_chatbot

# Server Port
PORT=5000

# JWT Secret
JWT_SECRET=your_secret_key_here

# Google Gemini API Key
GOOGLE_GEMINI_API_KEY=your_api_key_here
```

## Database Backup (Optional)

### Export Data:
```bash
mongodump --db=ai_chatbot --out=./backup
```

### Import Data:
```bash
mongorestore --db=ai_chatbot ./backup/ai_chatbot
```

## Summary

✅ **Database Connection:** `backend/server.js` (Line 34)
✅ **Database Models:** `backend/models/` folder
✅ **Default Database:** `ai_chatbot`
✅ **Default Connection:** `mongodb://localhost:27017/ai_chatbot`
✅ **Collections:** `users`, `chats`

**Quick Start:**
1. MongoDB install करें
2. MongoDB start करें
3. Backend start करें (`npm run dev`)
4. Database automatically connect होगा!
