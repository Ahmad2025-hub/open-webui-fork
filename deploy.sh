#!/bin/bash
set -euo pipefail

if [[ -z "${DOCKER_BIN:-}" ]]; then
  dockerbin="podman"
else
  dockerbin="${DOCKER_BIN}"
fi

cd /opt/open-webui-fork

echo "Bereinige alte Container..."
$dockerbin compose down || true

echo "Starte neue Container..."
$dockerbin compose -f docker-compose.yaml up -d --build

echo "Warte auf Healthcheck..."

OPENWEBUI_CONTAINER="open-webui"

for i in {1..10}; do
    if $dockerbin inspect "$OPENWEBUI_CONTAINER" >/dev/null 2>&1; then
        echo "Container $OPENWEBUI_CONTAINER gefunden"
        break
    fi
    echo "Warte auf Container..."
    sleep 3
done

if ! $dockerbin inspect "$OPENWEBUI_CONTAINER" >/dev/null 2>&1; then
    echo "Fehler: Container $OPENWEBUI_CONTAINER nicht gefunden"
    $dockerbin ps -a
    exit 1
fi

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
    echo "Container Status:"
    $dockerbin ps
    echo "Container Logs:"
    $dockerbin logs "$OPENWEBUI_CONTAINER" || true
    exit 1
fi

echo "Deployment erfolgreich"

echo "Starte Logging-Skript..."
./redirect_logs.sh main &

echo "Lösche nicht verwendete Container/Images..."
$dockerbin container prune -f || true
$dockerbin image prune -f || true
