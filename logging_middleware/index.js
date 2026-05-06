export const Log = async (stack, level, pkg, message) => {
    const LOG_API = 'http://20.207.122.201/evaluation-service/logs';
    const API_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJyYXZpa2FudGhhcHBsZTQ4OUBnbWFpbC5jb20iLCJleHAiOjE3NzgwNjA0NzMsImlhdCI6MTc3ODA1OTU3MywiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6ImVkM2QxNDJkLTViZmUtNGYwNC04MmRlLWZkYjAwNWM2MGRlNCIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImNoaXZ1a3VsYSBuYWdhIHZlbmthdGEgcmFtYW5hIHJhdmlrYW50aCIsInN1YiI6ImUwODBlODg2LWNmYzktNDk1Zi04Zjc0LTM1MGMyOTcwYjJjOSJ9LCJlbWFpbCI6InJhdmlrYW50aGFwcGxlNDg5QGdtYWlsLmNvbSIsIm5hbWUiOiJjaGl2dWt1bGEgbmFnYSB2ZW5rYXRhIHJhbWFuYSByYXZpa2FudGgiLCJyb2xsTm8iOiJhdi5zYy51NGFpZTIzMDA4IiwiYWNjZXNzQ29kZSI6IlBUQk1tUSIsImNsaWVudElEIjoiZTA4MGU4ODYtY2ZjOS00OTVmLThmNzQtMzUwYzI5NzBiMmM5IiwiY2xpZW50U2VjcmV0IjoiR0FKa1BGZ0RDVURVamJ6eCJ9.U_3lJeZoOrpZW3VoANFg12QTefRagMpA9bFwWO3xrgw"; // 🔑 Same token here

    const payload = { stack, level, package: pkg, message };

    try {
        const response = await fetch(LOG_API, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_TOKEN}`
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            console.warn(`Log server responded with status: ${response.status}`);
        }
    } catch (error) {
        const errorMessage = `Logging failed: ${error.message} | Context: ${message}\n`;
        if (typeof process !== 'undefined' && process.stdout) {
            process.stdout.write(errorMessage);
        } else {
            console.error(errorMessage);
        }
    }
};