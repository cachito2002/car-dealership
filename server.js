// ================= IMPORT LIBRARIES
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import router from "./src/controllers/routes.js";

/* Server Configuration */
const app = express();
const NODE_ENV = process.env.NODE_ENV?.toLowerCase() || "production";
const PORT = process.env.PORT || 3000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const name = process.env.NAME;

/*Configure Express*/
app.use(express.static(path.join(__dirname, "public")));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "src/views"));

app.use((req, res, next) => {
  res.locals.NODE_ENV = NODE_ENV;
  next();
});

// ================= ROUTES
app.use("/", router);

// 505 Error Example
app.get("/test-error", (req, res, next) => {
  const err = new Error("Error Found");
  next(err);
});

app.get("/", (req, res) => {
  res.send(`Hello, ${name}! Quibo, como estamos! How are you doing`);
});
app.get("/", (req, res) => {
  res.send(`This is the new route that I have created`);
});

app.get("/vehicles", (req, res) => {
  const title = "Vehicles";
  res.render("vehicles", { title });
});

app.get("/contact-us", (req, res) => {
  const title = "Contact Form";
  res.render("contact", { title });
});

// 404 handler
app.use((req, res, next) => {
  const err = new Error("Page Not Found");
  err.status = 404;
  next(err);
});

// Global error handler
app.use((err, req, res, next) => {
  if (res.headersSent || res.finished) {
    return next(err);
  }

  const status = err.status || 500;
  const template = status === 404 ? "404" : "500";

  const context = {
    title: status === 404 ? "Page Not Found" : "Server Error",
    error: NODE_ENV === "production" ? "An error occurred" : err.message,
    stack: NODE_ENV === "production" ? null : err.stack,
    NODE_ENV,
  };

  try {
    res.status(status).render(`errors/${template}`, context);
  } catch (renderErr) {
    if (!res.headersSent) {
      res
        .status(status)
        .send(`<h1>Error ${status}</h1><p>An error occurred.</p>`);
    }
  }
});

if (NODE_ENV.includes("dev")) {
  const ws = await import("ws");
  try {
    const wsPort = parseInt(PORT) + 1;
    const wsServer = new ws.WebSocketServer({ port: wsPort });
    wsServer.on("listening", () => {
      console.log(`WebSocket server is running on port ${wsPort}`);
    });
    wsServer.on("error", (error) => {
      console.error("WebSocket server error:", error);
    });
  } catch (error) {
    console.error("Failed to start WebSocket server:", error);
  }
}

app.listen(PORT, () => {
  console.log(`Server running on http://127.0.0.1:${PORT}`);
});
