import express from "express";
import { logger } from "./middleware/logger.js";
import userRoutes from "./routes/userRoutes.js";

const app = express();
const PORT = 3000;

app.use(express.json());

app.use(logger);


app.use("/api/users", userRoutes);


app.get("/", (req, res) => {
    res.send("Welcome to the Express");
});


app.listen(PORT, () =>
  console.log(`Server running at http://localhost:${PORT}`)
);
