const express = require("express");
const os = require("os");

const app = express();
const PORT = process.env.PORT || 3000;
const APP_NAME = process.env.APP_NAME || "deploy-test";

// Simple landing page
app.get("/", (req, res) => {
  res.send(`
    <html>
      <head><title>${APP_NAME}</title></head>
      <body style="font-family: sans-serif; text-align:center; padding-top:80px; background:#0f172a; color:#e2e8f0;">
        <h1>✅ ${APP_NAME} is live</h1>
        <p>Deployed on Coolify via API</p>
        <p>Host: ${os.hostname()}</p>
        <p>Time: ${new Date().toISOString()}</p>
      </body>
    </html>
  `);
});

// Health check endpoint (Coolify uses this)
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok", app: APP_NAME });
});

// Endpoint to burn memory on purpose — for ISOLATION TESTING later
// Visiting /stress will try to eat RAM. Used to test if this app
// can crash/affect OTHER apps on the same server.
let memoryHog = [];
app.get("/stress", (req, res) => {
  try {
    for (let i = 0; i < 500; i++) {
      memoryHog.push(new Array(1e6).fill("x")); // ~ eats memory fast
    }
    res.send("Stress test running — memory being consumed.");
  } catch (e) {
    res.status(500).send("Crashed: " + e.message);
  }
});

app.listen(PORT, () => {
  console.log(`${APP_NAME} listening on port ${PORT}`);
});
