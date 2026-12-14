# FormFlow – Dockerized 3-Tier Application with Full CI/CD

## Project Overview
FormFlow is a Dockerized three-tier web application developed as my TECHCRUSH BOOTCAMP capstone project. It demonstrates containerization, cloud deployment, automated CI/CD, and rollback procedures.

## Architecture
The application consists of three main tiers:

- **Frontend:** HTML, JavaScript, and Nginx.
- **Backend:** Node.js and Express.
- **Database:** PostgreSQL.

Docker Compose manages the application containers and their communication.

## Technologies Used
- Docker and Docker Compose
- Node.js and Express
- PostgreSQL
- Nginx
- Microsoft Azure Virtual Machine
- GitHub Actions
- Git and GitHub

## Repository Structure

- `.github/workflows/` – CI/CD workflow configuration.
- `backend/` – Backend application and Dockerfile.
- `frontend/` – Frontend application and Dockerfile.
- `docs/` – Project documentation and capstone experience report.
- `screenshots/` – Evidence of development, deployment, troubleshooting, and rollback.
- `.env.example` – Example environment configuration.
- `docker-compose.yml` – Multi-container application configuration.

## Running the Application Locally

1. Clone the repository:

   `git clone https://github.com/ademolaemmanuel/formflow-capstone.git`

2. Enter the project directory:

   `cd formflow-capstone`

3. Create your environment file:

   `cp .env.example .env`

4. Update the environment variables with your own configuration.

5. Start the application:

   `docker compose up -d --build`

6. Open the application at:

   `http://localhost`

## Cloud Deployment and CI/CD

The application is deployed on a Linux virtual machine hosted on Microsoft Azure.

GitHub Actions automates the deployment process by connecting to the server through SSH and deploying the Dockerized application.

Deployment configuration and credentials are managed through environment variables and GitHub repository secrets. Secret values are not included in this repository.

## Rollback

A rollback procedure was implemented and tested during the project. It demonstrates how to return the application to a previously selected image version when a deployment needs to be reversed.

Refer to the documentation and screenshots for evidence of the rollback process.

## Documentation and Evidence

- Project experience report: `docs/TECHCRUSH-CAPSTONE-EXPERIENCE-REPORT.pdf`
- Screenshots: `screenshots/`

## Security Note

Never commit actual `.env` files, passwords, SSH private keys, or other sensitive credentials to GitHub.

## Author

**Ademola Emmanuel**

TECHCRUSH BOOTCAMP  
Capstone Project: FormFlow
