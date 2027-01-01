// ================= IMPORTS
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import router from "./src/controllers/routes.js";
import session from "express-session";

// ================= CONFIGURATION (constants)
const NODE_ENV = process.env.NODE_ENV?.toLowerCase() || "production";
const PORT = process.env.PORT || 3000;
const name = process.env.NAME;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ================= APP SETUP
const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "src/views"));

// ================= MIDDLEWARE
app.use(express.static(path.join(__dirname, "public")));

app.use(express.urlencoded({ extended: true }));
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      maxAge: 60 * 60 * 1000,
    },
  }),
);

app.use((req, res, next) => {
  res.locals.NODE_ENV = NODE_ENV;
  res.locals.user = req.session.user;
  next();
});

// ================= ROUTES
app.use("/", router);

// ⚠️ DEV ONLY: remove before deploy
app.get("/test-error", (req, res, next) => {
  const err = new Error("Error Found");
  next(err);
});

// ================= ERROR HANDLING (always last, before listen)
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
  const template = status === 404 ? "404" : status === 403 ? "403" : "500";

  const context = {
    title:
      status === 404
        ? "Page Not Found"
        : status === 403
          ? "Access Denied"
          : "Server Error",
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

// ================= DEV TOOLS (live reload)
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

// ================= START SERVER
app.listen(PORT, () => {
  console.log(`Server running on http://127.0.0.1:${PORT}`);
});
