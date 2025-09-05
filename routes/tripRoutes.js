import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { createTrip, getTrips, getTripById, updateTrip, deleteTrip } from "../controllers/tripController.js";

const router = express.Router();

router.post("/", authMiddleware, createTrip);
router.get("/", authMiddleware, getTrips);
router.get("/:id", authMiddleware, getTripById);
router.put("/:id", authMiddleware, updateTrip);
router.delete("/:id", authMiddleware, deleteTrip);

export default router;
