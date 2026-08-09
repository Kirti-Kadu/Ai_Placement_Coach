import express from 'express';
import {Subject} from "../models/subject.js";
import { getSubjects ,newSubject, deleteSubject , updateSubject } from '../controllers/subject.js';
import { isAuthenticated } from '../middlewares/auth.js';

const router = express.Router();

router.get('/all',isAuthenticated ,getSubjects);

router.post('/new',isAuthenticated,newSubject);

router.delete('/:id',isAuthenticated,deleteSubject);

router.put("/:id", isAuthenticated, updateSubject);

export default router;