import { Router } from 'express';

const router = Router();
const projects = [{ id: 1, name: 'Website redesign'}];

router.get('/', (req, res) => {
    res.json({ data: projects });
});

router.get('/:id', (req, res) => {
    const project = projects.find((p) => p.id === Number(req.params.id));
    if (!project) {
        res.status(404).json({ error: 'Project not found'});
        return;
    }
    res.json({ data: project });
});

router.post('/', (req, res) => {
    const project = { id: projects.length + 1, name: req.body.name };
    projects.push(project);
    res.status(201).json({ data: project });
});

export default router;