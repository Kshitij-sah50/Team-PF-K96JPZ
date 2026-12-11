const refreshButton = document.querySelector("#refresh-button");
const healthIndicator = document.querySelector("#health-indicator");
const healthStatus = document.querySelector("#health-status");
const healthMessage = document.querySelector("#health-message");
const backendStatus = document.querySelector("#backend-status");
const appName = document.querySelector("#app-name");
const appVersion = document.querySelector("#app-version");
const lastChecked = document.querySelector("#last-checked");
const refreshMessage = document.querySelector("#refresh-message");

function setHealthState(state, message, serviceState) {
  healthStatus.textContent = state === "healthy" ? "All systems healthy" : "Health check failed";
  healthMessage.textContent = message;
  healthIndicator.className = `health-indicator ${state}`;
  backendStatus.textContent = serviceState;
  backendStatus.className = `service-badge ${state}`;
}

async function refreshHealth() {
  refreshButton.disabled = true;
  refreshMessage.textContent = "Refreshing status…";
  healthStatus.textContent = "Checking…";
  healthIndicator.className = "health-indicator checking";
  backendStatus.textContent = "Checking";
  backendStatus.className = "service-badge checking";

  try {
    const response = await fetch("/api/health", { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`Health endpoint returned HTTP ${response.status}`);
    }

    const data = await response.json();
    appName.textContent = data.name;
    appVersion.textContent = data.version;
    const isHealthy = data.status === "healthy";
    const backendHealthy = data.services?.backend === "healthy";
    const checkedAt = new Date(data.checked_at);

    lastChecked.dateTime = data.checked_at;
    lastChecked.textContent = Number.isNaN(checkedAt.getTime())
      ? data.checked_at
      : new Intl.DateTimeFormat(undefined, {
          dateStyle: "medium",
          timeStyle: "medium",
        }).format(checkedAt);

    if (!isHealthy || !backendHealthy) {
      setHealthState("unhealthy", "One or more services need attention.", backendHealthy ? "Healthy" : "Unhealthy");
      refreshMessage.textContent = "Health check completed with an unhealthy service.";
      return;
    }

    setHealthState("healthy", "Your application is responding normally.", "Healthy");
    refreshMessage.textContent = "Status updated just now.";
  } catch (error) {
    setHealthState("unhealthy", "Could not reach the application health endpoint.", "Unavailable");
    refreshMessage.textContent = error instanceof Error ? error.message : "Health check failed.";
  } finally {
    refreshButton.disabled = false;
  }
}

refreshButton.addEventListener("click", refreshHealth);
refreshHealth();
