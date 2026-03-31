import express from "express";
import dotenv from "dotenv";
// import dns from "dns";
import cors from "cors";
import routes from "./routes/index.js";
import { connectDB } from "./config/db.js";
import { config } from "./config.js";

dotenv.config();
// dns.setServers(["8.8.8.8", "1.1.1.1"]);

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);

connectDB();

app.use("/api", routes);

  app.listen(config.PORT, () => {
    console.log(`Server is running.. http://localhost:${config.PORT}`);
  });
