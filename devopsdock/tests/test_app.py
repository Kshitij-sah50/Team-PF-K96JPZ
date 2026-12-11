from datetime import datetime

from fastapi.testclient import TestClient

from devopsdock.app.main import APP_NAME, APP_VERSION, app

client = TestClient(app)


def test_health_endpoint_reports_application_and_backend() -> None:
    response = client.get("/api/health")

    assert response.status_code == 200
    data = response.json()
    assert data["name"] == APP_NAME
    assert data["version"] == APP_VERSION
    assert data["status"] == "healthy"
    assert data["services"] == {"backend": "healthy"}
    assert datetime.fromisoformat(data["checked_at"]).utcoffset().total_seconds() == 0


def test_dashboard_is_served_by_fastapi() -> None:
    response = client.get("/")

    assert response.status_code == 200
    assert "DevOpsDock" in response.text
    assert "/api/health" in response.text


def test_dashboard_assets_are_available() -> None:
    response = client.get("/static/dashboard.js")

    assert response.status_code == 200
    assert "refreshHealth" in response.text
