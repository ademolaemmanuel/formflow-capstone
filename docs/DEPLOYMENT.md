# Deployment steps
1. Create an Ubuntu Linux VM with a public IP. Permit inbound TCP 80 from the internet. Permit TCP 22 only from your own public IP. Do not expose 3000 or 5432.
2. Install Docker Engine and the Docker Compose plugin using Docker's official Ubuntu instructions. Verify with `docker --version` and `docker compose version`.
3. Create `/opt/formflow`; copy `docker-compose.yml` there. Create `/opt/formflow/.env` with DOCKERHUB_USERNAME, IMAGE_TAG (full commit SHA), and a strong DB_PASSWORD. Run `chmod 600 /opt/formflow/.env`.
4. Add GitHub repository Actions secrets: DOCKERHUB_USERNAME, DOCKERHUB_TOKEN, VM_HOST, VM_USER, VM_SSH_KEY.
5. Push to main. Actions builds and pushes SHA-tagged frontend/backend images, then SSH deploys them to the VM.
6. Open `http://<VM_PUBLIC_IP>`, submit a test registration, and capture browser, Actions, container-status and IP screenshots.
7. Rollback test: change IMAGE_TAG in VM .env to the previous successful SHA; run `docker compose --env-file .env pull` and `docker compose --env-file .env up -d`; verify and screenshot.

Only port 80 should be public; restrict SSH to your IP. Never publish database port 5432.