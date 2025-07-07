#! /bin/bash
docker logs -f ollama > /dev/null 2> errorlogs/ollamaErrLogs.txt &
docker logs -f openwebui-frontend-dev > /dev/null 2> errorlogs/frontendErrLogs.txt &
docker logs -f openwebui-backend-dev > /dev/null 2> errorlogs/backendErrLogs.txt &