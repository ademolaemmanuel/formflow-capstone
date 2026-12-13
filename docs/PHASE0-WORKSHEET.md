# FormFlow Phase 0 Design Worksheet
## Tier boundaries
- Frontend: Nginx serves the registration UI and proxies /api requests. Separate so presentation can be updated independently.
- Backend: Node.js/Express validates requests and applies application logic. Separate so API code can be built and released independently.
- Database: PostgreSQL persists registrations using a named volume. Separate for independent data lifecycle and persistence.

## Versioning and tagging
GitHub Actions tags both app images with the full Git commit SHA. The production VM's .env records IMAGE_TAG=<full SHA>, making the running release identifiable. Rollback means changing IMAGE_TAG to the previous known-good SHA, pulling those images, recreating services and verifying the application.

## Secrets plan
DB_PASSWORD lives in the VM's protected .env file. DOCKERHUB_USERNAME and DOCKERHUB_TOKEN, VM_HOST, VM_USER and VM_SSH_KEY are GitHub Actions repository secrets. Never commit .env, private keys or tokens; no secrets in Dockerfiles/source.

## Design trade-off
Use one Linux VM and Compose rather than a second staging environment to control cost. Immutable commit-SHA tags support frequent releases and reliable rollback. PostgreSQL uses a named volume so container replacement does not erase stored data.