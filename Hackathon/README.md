# Rust + Angular Dockerized Application

A simple full-stack web application with a Rust backend (Actix-web) and Angular frontend, running in Docker containers.

## Project Structure

```
.
├── backend/                 # Rust backend with Actix-web
│   ├── src/
│   │   └── main.rs         # Backend API implementation
│   ├── Cargo.toml          # Rust dependencies
│   └── .gitignore
├── frontend/               # Angular frontend
│   ├── src/
│   │   ├── app/
│   │   │   └── app.component.ts   # Main component
│   │   ├── main.ts         # Application bootstrap
│   │   └── index.html      # HTML template
│   ├── package.json        # Node.js dependencies
│   ├── angular.json        # Angular configuration
│   ├── tsconfig.json       # TypeScript configuration
│   └── .gitignore
├── docker/
│   ├── Dockerfile.backend  # Backend Docker image
│   ├── Dockerfile.frontend # Frontend Docker image
│   └── nginx.conf          # Nginx configuration
├── docker-compose.yml      # Docker Compose orchestration
└── README.md              # This file
```

## Prerequisites

- Docker Desktop installed and running
- (Optional) Node.js 20+ for local frontend development
- (Optional) Rust 1.75+ for local backend development

## Quick Start

### Using Docker Compose

1. **Build and run all services:**
   ```bash
   docker-compose up --build
   ```

2. **Access the application:**
   - Frontend: http://localhost
   - Backend API: http://localhost:8000

3. **Stop the services:**
   ```bash
   docker-compose down
   ```

## Development Setup

### Backend Development (Local)

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Build and run:
   ```bash
   cargo run
   ```

The backend will be available at `http://localhost:8000`

**API Endpoints:**
- `GET /health` - Health check endpoint
- `POST /api/hello` - Echo endpoint that accepts a JSON message

Example request:
```bash
curl -X POST http://localhost:8000/api/hello \
  -H "Content-Type: application/json" \
  -d '{"text":"Hello from curl"}'
```

### Frontend Development (Local)

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

The frontend will be available at `http://localhost:4200`

**Note:** When developing locally, update the API URL in [frontend/src/app/app.component.ts](frontend/src/app/app.component.ts) to point to your local backend.

## Docker Commands

### Build images
```bash
docker-compose build
```

### View logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend
```

### Rebuild and restart
```bash
docker-compose up --build --force-recreate
```

### Remove all containers and networks
```bash
docker-compose down -v
```

## Architecture

- **Backend:** Rust with Actix-web framework
  - Handles CORS for cross-origin requests
  - Provides REST API endpoints
  - Runs on port 8000

- **Frontend:** Angular standalone component
  - HttpClient for API communication
  - Bootstrap-based UI
  - Served through Nginx
  - Runs on port 80

- **Networking:** Docker bridge network allows service-to-service communication

## Customization

### Add Backend Dependencies

Edit `backend/Cargo.toml` and add your dependencies, then rebuild:
```bash
docker-compose up --build
```

### Add Frontend Dependencies

Edit `frontend/package.json` and install locally or in container:
```bash
# Local development
cd frontend
npm install

# Or rebuild Docker image
docker-compose up --build frontend
```

### Environment Variables

Modify `docker-compose.yml` to add environment variables:
```yaml
environment:
  - RUST_LOG=debug
```

## Troubleshooting

### Backend container exits immediately
- Check logs: `docker-compose logs backend`
- Verify Cargo.toml syntax

### Frontend shows 404 errors
- Ensure Nginx is properly routing to Angular
- Check `docker/nginx.conf` configuration

### Cannot connect to backend from frontend
- Services must use the Docker network hostname: `http://backend:8000`
- In development mode (local npm start), use `http://localhost:8000`

### Port already in use
- Change port mappings in `docker-compose.yml`
- Or stop conflicting services: `docker-compose down`

## Next Steps

1. **Add database:** Integrate PostgreSQL or MongoDB
2. **Add authentication:** Implement JWT tokens
3. **Error handling:** Improve error responses and logging
4. **Testing:** Add unit tests for backend and frontend
5. **CI/CD:** Set up GitHub Actions or similar
6. **Production:** Use environment-specific configurations

## License

MIT
