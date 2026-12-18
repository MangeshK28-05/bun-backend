import app from "./app.js";
import connectDB from "./db/connect.js";
import env from "./config/env.js";

connectDB().then(() => {
  app.listen(env.PORT, () => {
    console.log(`🚀 Server running on port ${env.PORT} [${env.NODE_ENV}]`);
  });
});