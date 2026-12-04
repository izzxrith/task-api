import { Router } from 'express';
import {
  createProject,
  deleteProject,
  getProject,
  listProjects,
  updateProject,
} from '../controllers/projectController.js';

export const projectRoutes = Router();

projectRoutes.get('/', listProjects);
projectRoutes.post('/', createProject);
projectRoutes.get('/:id', getProject);
projectRoutes.patch('/:id', updateProject);
projectRoutes.delete('/:id', deleteProject);