// import express, { Request, Response } from "express";

// const app = express();
// const PORT = process.env.PORT ?? 3000;

// app.get("/health", (_req: Request, res: Response) => {
//   res.json({ status: "ok", env: process.env.NODE_ENV });
// });

// app.get("/", (req, res) => {
//   res.json({
//     message: "Docker Compose working",
//   });
// });

// app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

import express from "express";
import { Client } from "pg";

const app = express();

const client = new Client({
  connectionString: process.env.DATABASE_URL,
});

app.get("/", (_, res) => {
  res.send("Hello Docker");
});

client
  .connect()
  .then(() => {
    console.log("Connected DB");

    app.listen(3000, () => {
      console.log("Server running on port 3000");
    });
  })
  .catch((err) => {
    console.error("DB connection failed:", err);
    process.exit(1);
  });
