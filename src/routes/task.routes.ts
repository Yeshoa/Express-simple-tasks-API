import { Router } from 'express';
import { getAllTasks, getTaskById, createTask, updateTask, deleteTask } from '@controllers/task.controller.js'; 
import { authenticate } from '@middleware/auth.middleware';
import { validate } from '@middleware/validate.js';
import { createTaskSchema, updateTaskSchema } from '@validators/task.validator.js';
/* VERIFY .JS EXTENSION INSTEAD OF .TS EXTENSION */

const router = Router();

// Authentication
router.use(authenticate);

router.get('/', getAllTasks);
router.get('/:id', getTaskById);
router.post('/', validate(createTaskSchema), createTask);
router.patch('/:id', validate(updateTaskSchema), updateTask);
router.delete('/:id', deleteTask);

export default router;