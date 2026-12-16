# E-Commerce CI/CD Pipeline

Node.js/Express API with PostgreSQL, containerized with Docker. GitHub Actions tests it and publishes the Docker image automatically.

## Pipeline

Push to `main` → `npm ci` → `npm test` (Jest + Supertest) → build Docker image → push to GitHub Container Registry (ghcr.io)

## Features

- Express API with `/` and `/health` (checks database connectivity)
- Jest and Supertest tests using a mocked database
- Multi-stage Dockerfile: Node 20 Alpine, non-root user, HEALTHCHECK
- Docker Compose for the app and PostgreSQL
- CI runs on every push and pull request; the image is published only from `main` after tests pass

## Run locally

```bash
docker-compose up --build
curl http://localhost:3000/health
```

## Run tests

```bash
npm ci
npm test
```

## Docker image

```bash
docker pull ghcr.io/sohanakhan45566-sudo/ecommerce-cicd-demo:latest
```
