
# Task API

A REST API project built with Node.js, Express and TypeScript.

This project is part of my hands-on preparation for a Junior Node.js Developer role. My goal is to strengthen my backend development fundamentals by building an API while practising clean code, validation, error handling and layered architecture.

## Tech Stack

- **Node.js** - JavaScript runtime
- **TypeScript** - Static typing
- **Express 5** - Backend web framework
- **Zod 4** - Request and environment validation
- **dotenv** - Environment variable management
- **tsx** - TypeScript development runner

## Project Structure

```text
task-api/
├── src/
│   ├── config/
│   │   └── env.ts
│   ├── middleware/
│   │   ├── errorHandler.ts
│   │   └── notFound.ts
│   ├── repositories/
│   │   └── projectRepository.ts
│   ├── routes/
│   │   └── projects.ts
│   ├── schemas/
│   │   └── projectSchema.ts
│   ├── services/
│   │   └── projectService.ts
│   ├── utils/
│   │   └── AppError.ts
│   ├── app.ts
│   └── server.ts
├── .gitignore
├── package.json
├── package-lock.json
└── tsconfig.json
```

## Getting Started

### Prerequisites

- Node.js
- npm

### 1. Clone the repository

```bash
git clone https://github.com/izzxrith/task-api.git
```

### 2. Navigate to the project

```bash
cd task-api
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root:

```env
PORT=3000
```

### 5. Start the development server

```bash
npm run dev
```

The server will run at:

```text
http://localhost:3000
```

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server with automatic reload |
| `npm run build` | Compile TypeScript into JavaScript |
| `npm start` | Run the compiled application |

Run `npm run build` before `npm start`.

## Current API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check API server status |

### Health Check

**Request**

```http
GET /health
```

**Response**

```json
{
  "status": "ok"
}
```

## Learning Objectives

This project is an ongoing learning exercise. Areas I am practising include:

- Building RESTful APIs with Express
- Structuring applications using layered architecture
- Separating routes, business logic and data access
- Request validation with Zod
- Centralized error handling
- Environment configuration
- TypeScript with Node.js
- Working with Git and GitHub

## Planned Improvements

- [ ] Complete project CRUD endpoints
- [ ] Integrate request validation middleware
- [ ] Add pagination and filtering
- [ ] Implement persistent database storage
- [ ] Add authentication and authorization
- [ ] Write unit and integration tests
- [ ] Add API documentation with Swagger
- [ ] Dockerize the application

## Author

**Muhammad Izzarith**

- GitHub: [@izzxrith](https://github.com/izzxrith)
- Portfolio: [ayet.me](https://ayet.me)

---

This project is continuously being developed as I improve my backend engineering skills.