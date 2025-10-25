import "dotenv/config";
import { Hono } from "hono";
import { cors } from "hono/cors";
import { v1 } from "./api/v1";

export const app = new Hono();

// ✅ CORS HARUS dipasang sebelum route
app.use(
    "*",
    cors({
        // simple & aman utk dev: izinkan FE lokal
        origin: ["http://localhost:5173", "http://127.0.0.1:5173"],
        allowMethods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
        allowHeaders: ["*"],
        maxAge: 86400,
        credentials: false, // jangan true kalau kamu tidak kirim cookie
    })
);

app.route("/", v1);
app.notFound((c) => c.json({ error: "Not Found" }, 404));
