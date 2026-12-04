import { RequestHandler } from 'express';
import { projectService } from '../services/projectService.js';
import {
  createProjectSchema,
  idParamsSchema,
  listQuerySchema,
  updateProjectSchema,
} from '../schemas/projectSchemas.js';

export const listProjects: RequestHandler = async (req, res) => {
  const { page, limit } = listQuerySchema.parse(req.query);
  const result = await projectService.list(page, limit);
  res.json(result);
};

export const getProject: RequestHandler = async (req, res) => {
  const { id } = idParamsSchema.parse(req.params);
  const project = await projectService.getById(id);
  res.json({ data: project });
};

export const createProject: RequestHandler = async (req, res) => {
  const body = createProjectSchema.parse(req.body);
  const project = await projectService.create(body);
  res.status(201).json({ data: project });
};

export const updateProject: RequestHandler = async (req, res) => {
  const { id } = idParamsSchema.parse(req.params);
  const body = updateProjectSchema.parse(req.body);
  const project = await projectService.update(id, body);
  res.json({ data: project });
};

export const deleteProject: RequestHandler = async (req, res) => {
  const { id } = idParamsSchema.parse(req.params);
  await projectService.remove(id);
  res.status(204).send(); // 204 = success, nothing to send back
};