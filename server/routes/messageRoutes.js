import express from "express";
import {
  getMessages,
  markMessageAsSeen,
  sendMessage,
  getUsersForSidebar,
} from "../controllers/messageController.js";
import { protectRoute } from "../middleware/auth.js";

const messageRouter = express.Router();

// get all users except logged-in user
messageRouter.get("/users", protectRoute, getUsersForSidebar);

// get messages with a specific user
messageRouter.get("/:id", protectRoute, getMessages);

// mark message as seen
messageRouter.put("/mark/:id", protectRoute, markMessageAsSeen);

// send message
messageRouter.post("/send/:id", protectRoute, sendMessage);

export default messageRouter;
