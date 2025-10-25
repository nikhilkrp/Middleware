// routes/userRoutes.js
import express from "express";
import { getUsers, login } from "../controllers/userController.js";
import { auth } from "../middleware/authMiddleware.js";

const router = express.Router();

  router.post("/login", login);
  router.get("/", auth, getUsers);


export default router;
