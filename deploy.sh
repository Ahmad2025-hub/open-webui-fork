#!/bin/bash
set -euo pipefail

if [[ -z "${DOCKER_BIN}" ]]; then
  dockerbin="podman"
else
  dockerbin="${DOCKER_BIN}"
fi

cd /opt/open-webui-fork

echo "Bereinige alte Container..."
$dockerbin compose down

echo "Starte neue Container..."
$dockerbin compose -f docker-compose.yaml up -d --build

echo "Warte auf Healthcheck..."
OPENWEBUI_CONTAINER=$($dockerbin compose -f docker-compose.yaml ps -q open-webui)

for i in {1..30}; do
    status=$($dockerbin inspect --format="{{.State.Health.Status}}" "$OPENWEBUI_CONTAINER" 2>/dev/null || echo "none")
    echo "Healthcheck-Status: $status"
    if [ "$status" = "healthy" ]; then
        echo "Backend ist healthy"
        break
    elif [ "$status" = "unhealthy" ]; then
        echo "Backend ist unhealthy"
        $dockerbin logs "$OPENWEBUI_CONTAINER"
        exit 1
    fi
    sleep 4
done

if [ "$status" != "healthy" ]; then
    echo "Healthcheck timed out"
    exit 1
fi

echo "Lösche nicht verwendete Container/Images..."
$dockerbin container prune -f
$dockerbin image prune -f
