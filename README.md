# 🛒 E-Commerce CI/CD Pipeline (Docker + GitHub Actions)

A production-grade CI/CD setup for a Node.js E-Commerce API. This project demonstrates how to build a robust, zero-cost automated testing and deployment pipeline using Docker, GitHub Actions, and Back4App Containers.

## 🏗️ Architecture

```text
Developer → GitHub (Push) → GitHub Actions (CI - Tests & Build) → Back4App (Docker Container) → Users
🚀 Features
✅ Automated CI: GitHub Actions runs npm ci and tests on every push to main.

✅ Dockerized: Multi-stage Docker build ensures a lightweight and secure production image.

✅ Health Checks: Built-in /health endpoint for container monitoring.

✅ Cost-Effective Deployment: Uses Back4App's free tier to deploy Docker containers without needing expensive AWS infrastructure.

🛠️ Tech Stack
App: Node.js, Express.js

Containerization: Docker, Docker Compose

CI/CD: GitHub Actions

Cloud Hosting: Back4App Containers

⚙️ How to Run Locally
Clone the repo:

bash
git clone https://github.com/sohanakhan45566-sudo/ecommerce-cicd-demo.git
Build and run with Docker Compose:

bash
docker-compose up --build
Test the health endpoint:

bash
curl http://localhost:3000/health
📈 Business Value (Why I built this)
Many startups struggle with slow, manual deployments. I built this pipeline to prove that a secure, automated, and containerized deployment pipeline can be set up at zero infrastructure cost.

Faster Feedback: Automated tests catch bugs before they hit production.

Zero Downtime: Docker ensures the app runs exactly the same in dev and production.

Easy Rollbacks: Back4App makes it easy to roll back to previous container versions if a deployment fails.
