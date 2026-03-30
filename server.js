const express = require("express");
const axios = require("axios");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static(path.join(__dirname)));

// 🔴 APNA TELEGRAM TOKEN DALO
const TELEGRAM_TOKEN = "8619032757:AAGQpUFEbMg7StBIX3x-p35vxtiGdrpiMXs";

// 🔴 APNA CHAT ID DALO
const CHAT_ID = "8166157498";

// ✅ NEW: Endpoint for page visit tracking
app.post("/track-visit", async (req, res) => {
  try {
    const { userAgent, timestamp } = req.body;

    const text = `
🚨 WEBSITE OPENED
⏰ ${new Date().toLocaleString()}
📱 Device: ${userAgent || "Unknown"}
    `;

    await axios.post(
      `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`,
      {
        chat_id: CHAT_ID,
        text: text,
      }
    );

    res.json({ success: true });
  } catch (err) {
    console.log("Visit tracking error:", err.message);
    res.json({ success: false, error: err.message });
  }
});

// ✅ UPDATED: Form submission endpoint
app.post("/send", async (req, res) => {
  try {
    const { name, location, message } = req.body;

    const text = `
🚗 NEW PARKING ALERT

👤 Name: ${name || "Anonymous"}
📍 Location: ${location || "Not given"}
💬 Message: ${message || "No message"}
    `;

    await axios.post(
      `https://api.telegram.org/bot${TELEGRAM_TOKEN}/sendMessage`,
      {
        chat_id: CHAT_ID,
        text: text,
      }
    );

    res.json({ success: true });
  } catch (err) {
    console.log("Form submission error:", err.message);
    res.json({ success: false, error: err.message });
  }
});

// ✅ Serve index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(3000, () => {
  console.log("🚀 Server running on http://localhost:3000");
  console.log("✅ Website visit tracking enabled!");
});
