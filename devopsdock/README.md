# DevOpsDock

DevOpsDock is a small, beginner-friendly Docker deployment and health dashboard built with FastAPI. It serves a local web page and a JSON health endpoint from the same backend container.

## What is included

- Application name and version
- Overall application health and FastAPI backend status
- A refresh button and the time of the latest health check
- Dockerfile and Docker Compose configuration with restart behavior
- A GitHub Actions workflow that runs tests and builds the image

This learning project intentionally does not include Nginx, Prometheus, Grafana, cAdvisor, Kubernetes, cloud VM deployment, authentication, or advanced monitoring.

## Requirements

- Windows 10/11
- Docker Desktop, running with Linux containers
- Optional for running tests outside Docker: Python 3.12+

## Start with Docker Compose

Open PowerShell at the repository root and start DevOpsDock:

```powershell
docker compose -f .\devopsdock\docker-compose.yml up --build -d
```

Open [http://localhost:8000](http://localhost:8000). The dashboard checks the API on load; select **Refresh status** to run another check.

Stop and remove the container:

```powershell
docker compose -f .\devopsdock\docker-compose.yml down
```

The service uses the `unless-stopped` restart policy. Docker Desktop must be running for the container to run.

## Run tests locally

From the repository root, create and activate a virtual environment, then install the development requirements and run pytest:

```powershell
py -m venv .\devopsdock\.venv
.\devopsdock\.venv\Scripts\Activate.ps1
python -m pip install -r .\devopsdock\requirements-dev.txt
python -m pytest .\devopsdock\tests
```

The application does not need external API keys or secrets.

## API

`GET /api/health` returns the app identity and current health-check result:

```json
{
  "name": "DevOpsDock",
  "version": "1.0.0",
  "status": "healthy",
  "services": {
    "backend": "healthy"
  },
  "checked_at": "2026-01-01T12:00:00+00:00"
}
```

FastAPI's interactive API documentation is available at [http://localhost:8000/docs](http://localhost:8000/docs).

## Check container status and logs

Run these commands from the repository root:

```powershell
docker compose -f .\devopsdock\docker-compose.yml ps
docker compose -f .\devopsdock\docker-compose.yml logs -f
```

Press `Ctrl+C` to stop following logs. The Compose file and Dockerfile are in this folder, so the existing root Compose setup for the repository's other application remains separate.
