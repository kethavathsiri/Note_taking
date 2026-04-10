import express from "express" //type: module
import {
    getAllNotes,
    getNoteById,
    createNotes,
    updateNotes,
    deleteNotes
} from "../controller/notesController.js";

const router = express.Router();

//endpoints
//not require to put '/api/notes' because It's already declared in server.js
//put "/" only.
//for evry controller craete a seprate function (getAllNotes, createNotes, etc.. )

router.get("/", getAllNotes);

router.get("/:id", getNoteById);

router.post("/", createNotes)

//specific notes updated by "id"
router.put("/:id", updateNotes)

//specific notes deleted by "id"
router.delete("/:id", deleteNotes)

export default router;