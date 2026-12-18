import express from "express";
import rateLimit from "express-rate-limit";
import env from "./config/env.js";
import taskRoutes from "./routes/task.Routes.js";
import userRoutes from "./routes/user.Routes.js";
import globalErrorHandler from "./middleware/globalError.js";
import ApiError from "./utils/ApiError.js";

const app = express();

app.use(express.json());

const limiter = rateLimit({
  windowMs: env.RATE_LIMIT_WINDOW_MS,
  max: env.RATE_LIMIT_MAX,
  message: { success: false, message: "Too many requests, slow down 🙏" },
  standardHeaders: true,
  legacyHeaders: false,
});
app.use(limiter);

app.use("/api/tasks", taskRoutes);
app.use("/api/users", userRoutes);

app.use((req, res, next) => {
  next(new ApiError(404, `Route ${req.originalUrl} not found`));
});

app.use(globalErrorHandler);

export default app;