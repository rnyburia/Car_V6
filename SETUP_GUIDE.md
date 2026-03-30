# 🚗 Car QR Website - Telegram Notification Fix

## ✅ Problem Fixed
**Issue:** Telegram notifications were only sent when form was submitted.
**Solution:** Now Telegram notification automatically sends when the website opens!

---

## 🔧 What Changed

### 1. **server.js** (Updated)
- Added new `/track-visit` endpoint that tracks when the website is opened
- Automatically sends Telegram message with device info and timestamp
- Keeps the original `/send` endpoint for form submissions

### 2. **index.html** (Updated)
- Added JavaScript code that runs when page loads
- Automatically sends a POST request to `/track-visit` endpoint
- Sends user device info, page title, and referrer

### 3. **New Files for Vercel**
- `track-visit.js` - Serverless function for visit tracking
- `send.js` - Updated serverless function for form submissions

---

## 🚀 Installation & Setup

### Option 1: Local Express Server

```bash
# 1. Copy the updated files to your project
cp server.js /path/to/your/project/
cp index.html /path/to/your/project/

# 2. Install dependencies (if not already done)
npm install express cors axios

# 3. Run the server
node server.js

# ✅ Server will be at http://localhost:3000
```

### Option 2: Vercel Deployment

```bash
# 1. Create api folder structure
mkdir -p api

# 2. Copy serverless functions
cp track-visit.js api/track-visit.js
cp send.js api/send.js

# 3. Deploy to Vercel
vercel

# Update your HTML to use Vercel endpoints instead of /track-visit
```

**For Vercel, update the fetch calls in index.html:**

```javascript
// Change from:
await fetch("/track-visit", {

// To:
await fetch("https://your-vercel-domain.vercel.app/api/track-visit", {
```

---

## 📝 How It Works

### When Website Opens:
1. User opens the website
2. `index.html` loads
3. After 100ms, JavaScript runs `sendPageOpenNotification()`
4. Sends POST request to `/track-visit`
5. Server receives request with device info
6. **Telegram message is sent immediately!** 🔔

### Telegram Message Content:
```
🚨 WEBSITE OPENED
⏰ 3/30/2026, 6:30:45 PM
📱 Device: Mozilla/5.0 (Linux; Android 11; SM-G991B)
📄 Page: CH01BT6268 · Contact
🔗 From: Direct
```

---

## 🔐 Security Notes

⚠️ **Your Telegram Token is exposed in the code!**

### Option A: Use Environment Variables (RECOMMENDED)
```javascript
const TELEGRAM_TOKEN = process.env.TELEGRAM_TOKEN;
const CHAT_ID = process.env.CHAT_ID;
```

### Option B: Create .env file
```bash
# .env
TELEGRAM_TOKEN=8619032757:AAGQpUFEbMg7StBIX3x-p35vxtiGdrpiMXs
CHAT_ID=8166157498
```

### For Vercel:
1. Go to Project Settings
2. Add Environment Variables
3. Set `TELEGRAM_TOKEN` and `CHAT_ID`

---

## 🎯 Additional Features You Can Add

### 1. Track Every 5 Minutes
Uncomment this in JavaScript:
```javascript
setInterval(() => {
  sendPageOpenNotification();
}, 5 * 60 * 1000); // Every 5 minutes
```

### 2. Send Message on Page Close
```javascript
window.addEventListener("beforeunload", function() {
  fetch("/track-visit", { /* close notification */ });
});
```

### 3. Track Click Events
```javascript
document.addEventListener("click", function(e) {
  fetch("/track-visit", {
    body: JSON.stringify({ action: "clicked", element: e.target.id })
  });
});
```

### 4. Get User Location
```javascript
navigator.geolocation.getCurrentPosition(pos => {
  fetch("/track-visit", {
    body: JSON.stringify({ 
      latitude: pos.coords.latitude,
      longitude: pos.coords.longitude 
    })
  });
});
```

---

## 🧪 Testing

### Test Local Server:
```bash
# Open in browser
http://localhost:3000

# Check server logs - you should see notification
# And check Telegram chat - message should arrive!
```

### Test Form Submission:
```javascript
// Open browser console
fetch("/send", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    name: "Test User",
    location: "Test Location",
    message: "Test message"
  })
}).then(r => r.json()).then(d => console.log(d));
```

---

## 📊 Files Summary

| File | Purpose |
|------|---------|
| `server.js` | Express server with visit tracking |
| `index.html` | Website with auto-notification script |
| `track-visit.js` | Vercel function for visit tracking |
| `send.js` | Vercel function for form submissions |

---

## ⚡ Quick Start (Copy-Paste)

```bash
# 1. Navigate to your project
cd Car_qr_v3-main

# 2. Replace server.js and index.html with updated versions
# (Files provided in this package)

# 3. Start server
node server.js

# 4. Open in browser
# http://localhost:3000

# 5. Watch Telegram for notification! 🔔
```

---

## ❓ Troubleshooting

### No notification on page open?
- Check if server is running: `node server.js`
- Check browser console for errors (F12)
- Verify Telegram token is correct
- Make sure CHAT_ID is correct

### Notification not in Telegram?
- Send test message: `curl -X POST http://localhost:3000/send`
- Check if bot is active: `https://t.me/BotFather`
- Verify bot can send messages to the chat

### Still not working?
- Check server logs for errors
- Open browser DevTools (F12)
- Network tab should show POST to `/track-visit`

---

## 🎓 Code Breakdown

### In index.html:
```javascript
// Runs when page fully loads
document.addEventListener("DOMContentLoaded", function() {
  // Wait 100ms for page to stabilize
  setTimeout(() => {
    sendPageOpenNotification();
  }, 100);
});

// Actually sends the notification
async function sendPageOpenNotification() {
  const response = await fetch("/track-visit", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      userAgent: navigator.userAgent, // Device info
      timestamp: new Date().toISOString(), // Time
      pageTitle: document.title, // Page name
      referrer: document.referrer || "Direct" // How they came here
    })
  });
  
  const data = await response.json();
  if (data.success) console.log("✅ Sent!");
}
```

### In server.js:
```javascript
// When notification is received
app.post("/track-visit", async (req, res) => {
  const { userAgent, timestamp } = req.body;
  
  // Build Telegram message
  const text = `🚨 WEBSITE OPENED\n⏰ ${new Date().toLocaleString()}`;
  
  // Send to Telegram
  await axios.post(`https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`, {
    chat_id: CHAT_ID,
    text: text
  });
  
  res.json({ success: true });
});
```

---

## 📞 Need More Help?

- Check Telegram Bot documentation: https://core.telegram.org/bots/api
- Express.js documentation: https://expressjs.com
- JavaScript Fetch API: https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API

---

**Happy coding! 🚗💨**
