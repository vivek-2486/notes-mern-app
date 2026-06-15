import { insertNote , getNotes, deleteNotes,editNote,getNote} from "../Controller/routeCountroller.js";  
import express from "express";
import { Router } from "express";

const router = Router();

router.post('/',insertNote);
router.get('/',getNotes);
router.delete('/:id',deleteNotes)
router.put('/:id',editNote)
router.get('/:id',getNote);

export default router