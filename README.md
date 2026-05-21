# CI/CD Pipeline Demo — Node.js + Docker + GitHub Actions

A production-style REST API with a full CI/CD pipeline that automatically tests, builds, and publishes a Docker image to Docker Hub on every push to `main`.

## Architecture

```
Developer pushes to main
         │
         ▼
┌─────────────────────────────────────┐
│         GitHub Actions              │
│                                     │
│  ┌──────────┐     ┌──────────────┐  │
│  │  Job 1   │────▶│    Job 2     │  │
│  │  Tests   │     │ Build & Push │  │
│  │  (Jest)  │     │  (Docker)    │  │
│  └──────────┘     └──────┬───────┘  │
└─────────────────────────┼───────────┘
                           │
                           ▼
                    ┌─────────────┐
                    │  Docker Hub │
                    │  Registry   │
                    └─────────────┘
```

**Flow:**
1. Push to `main` triggers the pipeline
2. **Job 1** installs dependencies and runs all Jest tests with coverage
3. If tests pass, **Job 2** builds the Docker image using a multi-stage Dockerfile and pushes it to Docker Hub with two tags: `latest` and `sha-<commit>`
4. Pull requests run tests only — no image is pushed

## Tech Stack

| Tool | Purpose |
|---|---|
| Node.js + Express | REST API |
| Jest + Supertest | Unit & integration tests |
| Docker (multi-stage) | Containerization |
| GitHub Actions | CI/CD automation |
| Docker Hub | Image registry |

## Project Structure

```
cicd-demo-api/
├── src/
│   ├── app.js          # Express app
│   └── app.test.js     # Jest tests
├── .github/
│   └── workflows/
│       └── ci-cd.yml   # GitHub Actions pipeline
├── Dockerfile          # Multi-stage build
├── .dockerignore
├── package.json
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Welcome message & endpoint list |
| GET | `/health` | Health check (uptime, timestamp) |
| GET | `/api/items` | List all items |
| GET | `/api/items/:id` | Get item by ID |
| POST | `/api/items` | Create a new item |
| DELETE | `/api/items/:id` | Delete an item |

## Getting Started

### Run locally

```bash
# Install dependencies
npm install

# Start the server
npm start

# Run in dev mode (auto-reload)
npm run dev
```

### Run with Docker

```bash
# Build the image
docker build -t cicd-demo-api .

# Run the container
docker run -p 3000:3000 cicd-demo-api

# Test the health endpoint
curl http://localhost:3000/health
```

### Run tests

```bash
npm test
```

## Setting Up the GitHub Actions Pipeline

The pipeline requires two GitHub secrets:

1. Go to your GitHub repo → **Settings** → **Secrets and variables** → **Actions**
2. Click **New repository secret** and add:

| Secret Name | Value |
|---|---|
| `DOCKERHUB_USERNAME` | Your Docker Hub username |
| `DOCKERHUB_TOKEN` | A Docker Hub access token (create at hub.docker.com → Account Settings → Security) |

Once secrets are added, push to `main` and the pipeline will run automatically.

## What This Demonstrates

- **CI/CD fundamentals** — automated test → build → publish workflow
- **Docker best practices** — multi-stage builds, non-root user, health checks, layer caching
- **GitHub Actions** — job dependencies, conditional steps, artifact uploads, secret management
- **Testing** — API integration tests with coverage reporting
