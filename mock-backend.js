// mock-backend.js
// Run with: node mock-backend.js
const http = require("http");
const crypto = require("crypto");

let requestCount = 0;

const services = [
  { id: "1", name: "Auth API", status: "healthy", latencyMs: 42 },
  { id: "2", name: "Payment Worker", status: "degraded", latencyMs: 310 },
  { id: "3", name: "Notification Queue", status: "healthy", latencyMs: 18 },
];

const server = http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, x-intern-token");
  res.setHeader("Access-Control-Expose-Headers", "X-Request-Id");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    return res.end();
  }

  const requestId = crypto.randomUUID().slice(0, 8);
  res.setHeader("X-Request-Id", requestId);
  res.setHeader("Content-Type", "application/json");

  // GET /items -> Fails every 3rd request with 503
  if (req.method === "GET" && req.url === "/items") {
    requestCount++;
    if (requestCount % 3 === 0) {
      res.writeHead(503);
      return res.end(
        JSON.stringify({ error: "Upstream service temporarily unavailable" })
      );
    }
    res.writeHead(200);
    return res.end(
      JSON.stringify({
        serverTimestamp: new Date().toISOString(),
        items: services,
      })
    );
  }

  // GET /items/:id
  if (req.method === "GET" && req.url.startsWith("/items/")) {
    const id = req.url.split("/")[2];
    const item = services.find((s) => s.id === id);
    if (!item) {
      res.writeHead(404);
      return res.end(JSON.stringify({ error: "Service not found" }));
    }
    res.writeHead(200);
    return res.end(JSON.stringify(item));
  }

  // POST /items -> Requires x-intern-token header & takes 1.5s
  if (req.method === "POST" && req.url === "/items") {
    const token = req.headers["x-intern-token"];
    if (token !== "intern-2026") {
      res.writeHead(401);
      return res.end(
        JSON.stringify({ error: "Missing or invalid x-intern-token header" })
      );
    }

    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      setTimeout(() => {
        try {
          const parsed = JSON.parse(body);
          const newService = {
            id: String(services.length + 1),
            name: parsed.name || "Unnamed Service",
            status: parsed.status || "healthy",
            latencyMs: Number(parsed.latencyMs) || 50,
          };
          services.push(newService);
          res.writeHead(201);
          res.end(JSON.stringify(newService));
        } catch {
          res.writeHead(400);
          res.end(JSON.stringify({ error: "Invalid JSON payload" }));
        }
      }, 1500);
    });
    return;
  }

  res.writeHead(404);
  res.end(JSON.stringify({ error: "Route not found" }));
});

server.listen(4001, () => {
  console.log("Mock backend running on http://localhost:4001");
});