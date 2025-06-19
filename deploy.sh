#!/bin/bash
set -euo pipefail

cd /opt/open-webui-fork

echo "Bereinige alte Container..."
docker compose down

echo "Starte neue Container..."
docker compose -f docker-compose.yaml up -d --build

echo "Warte auf Healthcheck..."
OPENWEBUI_CONTAINER=$(docker compose -f docker-compose.yaml ps -q open-webui)

for i in {1..30}; do
    status=$(docker inspect --format="{{.State.Health.Status}}" "$OPENWEBUI_CONTAINER" 2>/dev/null || echo "none")
    echo "Healthcheck-Status: $status"
    if [ "$status" = "healthy" ]; then
        echo "Backend ist healthy"
        break
    elif [ "$status" = "unhealthy" ]; then
        echo "Backend ist unhealthy"
        docker logs "$OPENWEBUI_CONTAINER"
        exit 1
    fi
    sleep 4
done

if [ "$status" != "healthy" ]; then
    echo "Healthcheck timed out"
    exit 1
fi

echo "Lösche nicht verwendete Container/Images..."
docker container prune -f
docker image prune -f
