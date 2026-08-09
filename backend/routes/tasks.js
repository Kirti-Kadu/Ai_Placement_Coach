import express from 'express';
import { getTasks,addTask, updateTask,deleteTask,toggleComplete } from '../controllers/tasks.js';
import { isAuthenticated } from '../middlewares/auth.js';

const router = express.Router();

router.get('/:subjectId',isAuthenticated,getTasks);

router.post('/', isAuthenticated, addTask);
router.put("/:id/edit", isAuthenticated, updateTask);
router.delete('/:id', isAuthenticated, deleteTask);
router.put('/:id',isAuthenticated ,toggleComplete);

export default router;

