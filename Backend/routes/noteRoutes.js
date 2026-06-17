import { insertNote , getNotes, deleteNotes,editNote,getNote} from "../Controller/routeCountroller.js";  
import express from "express";
import { Router } from "express";
import {authToken} from '../middleware/auth.js'

const router = Router();

router.post('/',authToken,insertNote);
router.get('/',authToken,getNotes);
router.delete('/:id',authToken,deleteNotes)
router.put('/:id',authToken,editNote)
router.get('/:id',authToken,getNote);

export default router