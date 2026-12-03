// notice the service doesnt know anything abt HTTP (req or res). it receives plain values and either returns a result or throws an AppError.
// thats what makes it easy to test and easy to reuse in other contexts (like a CLI or a cron job).
import { projectRepository } from '../repositories/projectRepository.js';
import { AppError } from '../utils/AppError.js';

export const projectService = {
    async list(page: number, limit: number) {
        const skip = (page - 1) * limit; // page 3 with limit 10 skips the first 20 items (2 pages of 10)
        const { items, total } = await projectRepository.findMany(skip, limit);
        return { data: items, page, limit, total };
    },

    async getById(id: number) {
        const project = await projectRepository.findById(id);
        if (!project) throw new AppError(404, 'Project not found');
        return project;
    },

    async create(data: { name: string }) {
        return projectRepository.create(data);
    },

    async update(id: number, data: { name?: string }) {
        const project = await projectRepository.update(id, data);
        if (!project) throw new AppError(404, 'Project not found');
        return project;
    },

    async remove (id: number) {
        const deleted = await projectRepository.delete(id);
        if (!deleted) throw new AppError(404, 'Project not found');
    },
};