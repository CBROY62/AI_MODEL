# .env File Setup - Quick Guide

## आपका MongoDB Atlas Configuration

**Connection String:**
```
mongodb+srv://bhushand620:<db_password>@milk.9obgflc.mongodb.net/?appName=Milk
```

**Database Name:** `chatBote`

## Step 1: .env File बनाएं

`backend` folder में `.env` file बनाएं:

**Windows:**
```bash
cd backend
type nul > .env
```

**Linux/Mac:**
```bash
cd backend
touch .env
```

## Step 2: .env File में ये Content Add करें

`.env` file खोलें और ये content paste करें:

```env
# MongoDB Atlas Connection
# Replace <db_password> with your actual database password
MONGODB_URI=mongodb+srv://bhushand620:YOUR_PASSWORD_HERE@milk.9obgflc.mongodb.net/chatBote?retryWrites=true&w=majority&appName=Milk

# Server Port
PORT=5000

# JWT Secret
JWT_SECRET=default_secret_key_for_testing_only_change_in_production

# Google Gemini API Key
GOOGLE_GEMINI_API_KEY=your_google_gemini_api_key_here
```

## Step 3: Password Replace करें

`YOUR_PASSWORD_HERE` की जगह अपना database password डालें।

**Example:**
अगर आपका password `mypass123` है, तो:
```env
MONGODB_URI=mongodb+srv://bhushand620:mypass123@milk.9obgflc.mongodb.net/chatBote?retryWrites=true&w=majority&appName=Milk
```

**Important:** 
- Password में special characters (`@`, `#`, `%`) हैं तो URL encode करें:
  - `@` → `%40`
  - `#` → `%23`
  - `%` → `%25`

## Step 4: Google Gemini API Key Add करें

1. Visit: https://makersuite.google.com/app/apikey
2. API key लें
3. `.env` file में `GOOGLE_GEMINI_API_KEY` में paste करें

## Step 5: Test करें

```bash
cd backend
npm run dev
```

Success message:
```
✅ MongoDB Connected Successfully
🚀 Server running on port 5000
```

## Complete Example

```env
# MongoDB Atlas Connection
MONGODB_URI=mongodb+srv://bhushand620:mypass123@milk.9obgflc.mongodb.net/chatBote?retryWrites=true&w=majority&appName=Milk

# Server Port
PORT=5000

# JWT Secret
JWT_SECRET=my_super_secret_key_12345

# Google Gemini API Key
GOOGLE_GEMINI_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

## Database Info

- **Username:** `bhushand620`
- **Cluster:** `milk.9obgflc.mongodb.net`
- **Database Name:** `chatBote`
- **App Name:** `Milk`

## Collections (Automatically Create होंगे)

जब app run होगा, ये collections automatically create होंगे:
- `users` - User accounts
- `chats` - Chat conversations

Done! 🚀
