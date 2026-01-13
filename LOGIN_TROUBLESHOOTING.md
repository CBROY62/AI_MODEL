# Login Troubleshooting Guide

## Common Login Issues और Solutions

### Issue 1: "Cannot connect to server"

**Symptoms:**
- Login button click करने पर कोई response नहीं
- Error: "Cannot connect to server"

**Solutions:**
1. **Backend server check करें:**
   ```bash
   cd backend
   npm run dev
   ```
   
2. **Backend running है या नहीं check करें:**
   Browser में: `http://localhost:5000/api/health`
   
   अगर response आता है, backend running है।

3. **Frontend API URL check करें:**
   `frontend/src/services/api.js` में:
   ```javascript
   const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
   ```

### Issue 2: "Email or password is incorrect"

**Symptoms:**
- Error message: "Email or password is incorrect"
- Form submit होता है लेकिन login fail होता है

**Solutions:**
1. **User exists है या नहीं check करें:**
   - पहले Register करें
   - या MongoDB में check करें कि user exists है

2. **Email format check करें:**
   - Valid email format use करें: `user@example.com`
   - Email case-sensitive नहीं है (automatically lowercase हो जाएगा)

3. **Password check करें:**
   - Minimum 6 characters होना चाहिए
   - Correct password enter करें

### Issue 3: "Validation failed"

**Symptoms:**
- Error: "Validation failed"
- Form submit नहीं होता

**Solutions:**
1. **Email format check करें:**
   - Valid email: `test@example.com`
   - Invalid: `test@`, `test`, `@example.com`

2. **Password check करें:**
   - Password empty नहीं होना चाहिए
   - Minimum 6 characters

### Issue 4: "MongoDB Connection Error"

**Symptoms:**
- Backend console में: "MongoDB Connection Error"
- Login attempt fail होता है

**Solutions:**
1. **MongoDB connection check करें:**
   - `.env` file में `MONGODB_URI` check करें
   - MongoDB Atlas में IP whitelist check करें
   - Connection string में password correct है या नहीं

2. **Backend console check करें:**
   - Error message देखें
   - Connection string verify करें

### Issue 5: Login होता है लेकिन redirect नहीं होता

**Symptoms:**
- Login successful message
- लेकिन `/chat` page पर redirect नहीं होता

**Solutions:**
1. **Browser console check करें (F12):**
   - JavaScript errors देखें
   - Network tab में requests check करें

2. **Token save हो रहा है या नहीं:**
   - Browser DevTools > Application > Local Storage
   - `token` और `user` keys check करें

## Step-by-Step Debugging

### Step 1: Backend Console Check करें

Backend terminal में login attempt के time पर logs देखें:

```
Login attempt for email: test@example.com
User found, checking password...
Password valid, generating token...
```

अगर ये logs नहीं दिख रहे:
- Request backend तक नहीं पहुंच रही
- Frontend API URL check करें

### Step 2: Browser Console Check करें (F12)

**Console Tab:**
- JavaScript errors देखें
- Login error logs देखें

**Network Tab:**
- `/api/auth/login` request check करें
- Status code देखें:
  - `200` = Success
  - `401` = Invalid credentials
  - `400` = Validation error
  - `500` = Server error
  - `Network Error` = Backend not running

### Step 3: Test API Directly

Postman या Browser में:

```http
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "test@example.com",
  "password": "password123"
}
```

**Success Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "...",
    "name": "Test User",
    "email": "test@example.com"
  }
}
```

## Quick Fixes

### Fix 1: Clear Browser Storage

```javascript
// Browser console में run करें
localStorage.clear();
sessionStorage.clear();
location.reload();
```

### Fix 2: Register New User

अगर user नहीं है, तो पहले register करें:

1. `/register` page पर जाएं
2. Form fill करें
3. Register करें
4. Automatically login हो जाएगा

### Fix 3: Backend Restart

```bash
cd backend
# Ctrl+C से stop करें
npm run dev
```

### Fix 4: Frontend Restart

```bash
cd frontend
# Ctrl+C से stop करें
npm run dev
```

## Testing Checklist

- [ ] Backend server running है (`npm run dev`)
- [ ] Backend health check successful (`http://localhost:5000/api/health`)
- [ ] MongoDB connected है (backend console में success message)
- [ ] User exists है database में (या register करें)
- [ ] Email format correct है
- [ ] Password correct है (minimum 6 characters)
- [ ] Browser console में कोई errors नहीं
- [ ] Network tab में request successful है

## Still Not Working?

1. **Backend console का screenshot भेजें** - वहाँ actual error दिखेगा
2. **Browser console का screenshot भेजें** - JavaScript errors देखें
3. **Network tab का screenshot भेजें** - Failed request देखें

## Common Error Messages

| Error Message | Solution |
|--------------|----------|
| "Cannot connect to server" | Backend start करें |
| "Email or password is incorrect" | User register करें या correct credentials use करें |
| "Validation failed" | Email format और password check करें |
| "MongoDB Connection Error" | MongoDB connection string check करें |
| "Network Error" | Backend running है या नहीं check करें |

Happy Debugging! 🐛
