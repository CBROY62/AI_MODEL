# MongoDB Atlas Setup Guide - Step by Step

## आपके MongoDB Atlas में Connection String कैसे लें

### Step 1: MongoDB Atlas में Cluster Select करें
1. MongoDB Atlas dashboard में जाएं
2. "Milk" cluster पर click करें (जो आपके screenshot में दिख रहा है)

### Step 2: Connect Button Click करें
1. Cluster के बगल में **"Connect"** button click करें
2. या cluster के details page में "Connect" button दिखेगा

### Step 3: Connection Method Select करें
1. **"Connect your application"** option select करें
2. Driver: **Node.js** select करें
3. Version: Latest version (4.1 या higher)

### Step 4: Connection String Copy करें
आपको ये जैसा string मिलेगा:
```
mongodb+srv://<username>:<password>@milk.xxxxx.mongodb.net/?retryWrites=true&w=majority
```

### Step 5: Username और Password Add करें
1. `<username>` की जगह अपना database username डालें
2. `<password>` की जगह अपना database password डालें
3. अगर username/password नहीं है, तो "Database Access" section में create करें

### Step 6: Database Name Add करें
Connection string में database name add करें:
```
mongodb+srv://username:password@milk.xxxxx.mongodb.net/ai_chatbot?retryWrites=true&w=majority
```
**Note:** `/ai_chatbot` database name है (आप चाहें तो कोई और name भी use कर सकते हैं)

### Step 7: IP Address Whitelist करें
1. "Network Access" section में जाएं
2. "Add IP Address" click करें
3. Development के लिए: **"Add Current IP Address"** click करें
4. या **"Allow Access from Anywhere"** select करें (0.0.0.0/0) - सिर्फ development के लिए

## .env File Update करें

### Step 1: Connection String Copy करें
MongoDB Atlas से complete connection string copy करें

### Step 2: backend/.env File में Paste करें
`backend/.env` file खोलें और update करें:

```env
MONGODB_URI=mongodb+srv://your_username:your_password@milk.xxxxx.mongodb.net/ai_chatbot?retryWrites=true&w=majority
```

**Example:**
```env
MONGODB_URI=mongodb+srv://myuser:mypassword123@milk.abc123.mongodb.net/ai_chatbot?retryWrites=true&w=majority
```

### Step 3: Database User Create करें (अगर नहीं है)

1. MongoDB Atlas dashboard में
2. "Database Access" section में जाएं
3. "Add New Database User" click करें
4. Username और Password set करें
5. "Database User Privileges" में "Read and write to any database" select करें
6. "Add User" click करें

**Important:** Username और Password note कर लें - ये connection string में use होगा!

## Complete .env File Example

```env
# MongoDB Atlas Connection
MONGODB_URI=mongodb+srv://myuser:mypassword123@milk.abc123.mongodb.net/ai_chatbot?retryWrites=true&w=majority

# Server Port
PORT=5000

# JWT Secret
JWT_SECRET=my_super_secret_jwt_key_12345

# Google Gemini API Key
GOOGLE_GEMINI_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXX
```

## Testing Connection

### Step 1: Backend Start करें
```bash
cd backend
npm run dev
```

### Step 2: Success Message Check करें
अगर connection successful है, तो ये message दिखेगा:
```
✅ MongoDB Connected Successfully
🚀 Server running on port 5000
```

### Step 3: MongoDB Atlas में Database Check करें
1. MongoDB Atlas dashboard में जाएं
2. "Data Explorer" में जाएं
3. "Milk" cluster expand करें
4. `ai_chatbot` database दिखेगा (automatically create होगा)
5. Collections: `users` और `chats` automatically create होंगे

## Troubleshooting

### Error: "Authentication failed"
**Solution:**
- Database username/password check करें
- MongoDB Atlas में "Database Access" में user exists है या नहीं check करें

### Error: "IP not whitelisted"
**Solution:**
- MongoDB Atlas में "Network Access" में अपना IP add करें
- या "Allow Access from Anywhere" (0.0.0.0/0) enable करें

### Error: "Connection timeout"
**Solution:**
- Internet connection check करें
- Firewall settings check करें
- MongoDB Atlas cluster running है या नहीं check करें

## Quick Checklist

- [ ] MongoDB Atlas में cluster select किया
- [ ] Connection string copy किया
- [ ] Database user create किया (username/password)
- [ ] IP address whitelist किया
- [ ] `.env` file में connection string update किया
- [ ] Backend restart किया
- [ ] Connection successful message देखा

## Important Notes

1. **Password में special characters** (`@`, `#`, `%`, etc.) हैं तो URL encode करें:
   - `@` → `%40`
   - `#` → `%23`
   - `%` → `%25`

2. **Database name** change कर सकते हैं:
   - Default: `ai_chatbot`
   - Connection string में `/ai_chatbot` की जगह अपना database name डालें

3. **Security:**
   - Production में strong password use करें
   - IP whitelist properly configure करें
   - `.env` file को `.gitignore` में add करें (already done)

## Next Steps

1. MongoDB Atlas से connection string लें
2. `backend/.env` file update करें
3. Backend restart करें
4. Test करें!

Happy Coding! 🚀
