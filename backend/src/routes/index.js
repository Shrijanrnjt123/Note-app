import { Router } from "express";
import noteRoutes from "./note.route.js";

const router = Router();

router.use("/notes", noteRoutes);

export default router;