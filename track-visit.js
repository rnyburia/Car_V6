export default async function handler(req, res) {
  // Your Telegram credentials
  const token = "8619032757:AAGQpUFEbMg7StBIX3x-p35vxtiGdrpiMXs";
  const chatId = "8166157498";

  // Only allow POST requests
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { userAgent, timestamp, pageTitle, referrer } = req.body;

    const msgText = `
🚨 WEBSITE OPENED

⏰ ${new Date().toLocaleString("en-IN")}
📱 Device: ${userAgent || "Unknown"}
📄 Page: ${pageTitle || "Unknown"}
🔗 From: ${referrer || "Direct"}
    `;

    const response = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: msgText,
        }),
      }
    );

    const data = await response.json();

    return res.status(200).json({ success: true, data });
  } catch (error) {
    console.error("Error:", error);
    return res.status(500).json({ error: error.message });
  }
}
