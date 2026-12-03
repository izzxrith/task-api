// the repository only stores and fetches. it has no opinions: if something isnt found it just returns null or false.
// the ?? null means "use null if nothing was found". slice(skip, skip + take) takes one page of items from the array.
export type Project = {
    id: number;
    name: string;
    createdAt: Date;
};

// A plain array that acts as our database for now
let projects: Project[] = [
    { id: 1, name: 'Website redesign', createdAt: new Date() },
    { id: 2, name: 'Mobile app', createdAt: new Date() },
];
let nextId = 3;

// Every function is async on purpose: real database call are async too,
// so later we can swap this file for Prisma without changing anythng else
export const projectRepository = {
    async findMany(skip: number, take: number) {
        const items = projects.slice(skip, skip + take);
        return { items, total: projects.length };
    },

    async findById(id: number) {
        return projects.find((p) => p.id === id) ?? null; // null = "not found"
    },

    async create(data: { name: string }) {
        const project: Project = { id: nextId++, name: data.name, createdAt: new Date() };
        projects.push(project);
        return project;
    },

    async update(id: number, data: { name?: string }) {
        const project = projects.find((p) => p.id === id);
        if (!project) return null;
        if (data.name !== undefined) project.name = data.name;
        return project;
    },

    async delete(id: number) {
        const before = projects.length;
        projects = projects.filter((p) => p.id !== id);
        return projects.length < before; // true if something was actually deleted
    },
};