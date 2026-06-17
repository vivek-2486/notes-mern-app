import userModal from "../models/userShema.js";
import express from 'express'
import { Router } from "express";
import * as userController from '../Controller/userController.js' 

const router = Router();

router.post('/',userController.addUser);
router.post('/login',userController.login);

export default router;