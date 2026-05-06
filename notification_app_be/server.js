const express = require("express");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const PORT = 3000;

const API_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJyYXZpa2FudGhhcHBsZTQ4OUBnbWFpbC5jb20iLCJleHAiOjE3NzgwNjA0NzMsImlhdCI6MTc3ODA1OTU3MywiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6ImVkM2QxNDJkLTViZmUtNGYwNC04MmRlLWZkYjAwNWM2MGRlNCIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImNoaXZ1a3VsYSBuYWdhIHZlbmthdGEgcmFtYW5hIHJhdmlrYW50aCIsInN1YiI6ImUwODBlODg2LWNmYzktNDk1Zi04Zjc0LTM1MGMyOTcwYjJjOSJ9LCJlbWFpbCI6InJhdmlrYW50aGFwcGxlNDg5QGdtYWlsLmNvbSIsIm5hbWUiOiJjaGl2dWt1bGEgbmFnYSB2ZW5rYXRhIHJhbWFuYSByYXZpa2FudGgiLCJyb2xsTm8iOiJhdi5zYy51NGFpZTIzMDA4IiwiYWNjZXNzQ29kZSI6IlBUQk1tUSIsImNsaWVudElEIjoiZTA4MGU4ODYtY2ZjOS00OTVmLThmNzQtMzUwYzI5NzBiMmM5IiwiY2xpZW50U2VjcmV0IjoiR0FKa1BGZ0RDVURVamJ6eCJ9.U_3lJeZoOrpZW3VoANFg12QTefRagMpA9bFwWO3xrgw"; // 🔑 Replace this with your real token

app.get("/notifications", async (req, res) => {
  try {
    const response = await fetch("http://20.207.122.201/evaluation-service/notifications", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${API_TOKEN}`
      }
    });

    if (!response.ok) {
      console.error(`External API error: ${response.status} ${response.statusText}`);
      return res.status(500).json([]);
    }

    const data = await response.json();
    console.log("Raw API response:", JSON.stringify(data, null, 2));

    let notifications = [];
    if (Array.isArray(data)) {
      notifications = data;
    } else if (Array.isArray(data.notifications)) {
      notifications = data.notifications;
    } else if (Array.isArray(data.data)) {
      notifications = data.data;
    } else if (Array.isArray(data.results)) {
      notifications = data.results;
    } else {
      console.warn("Unexpected API response structure:", typeof data, Object.keys(data || {}));
    }

    console.log(`Fetched ${notifications.length} notifications`);

    const priorityMap = { Placement: 3, Result: 2, Event: 1 };

    notifications.sort((a, b) => {
      const pDiff = (priorityMap[b.Type] || 0) - (priorityMap[a.Type] || 0);
      return pDiff !== 0 ? pDiff : new Date(b.Timestamp) - new Date(a.Timestamp);
    });

    res.json(notifications.slice(0, 10));
  } catch (err) {
    console.error("Backend Error:", err.message);
    res.status(500).json([]);
  }
});

app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));