import express from "express";
import * as NotesController from "../controllers/note.controller.js";

const router = express.Router();

router.get("/", NotesController.getNotes);
router.get("/:id", NotesController.getOneNote);
router.post("/new", NotesController.newNote);
router.put("/:id", NotesController.updateNote);
router.delete("/:id", NotesController.deleteNote);

export default router;
