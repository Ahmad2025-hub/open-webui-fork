#! /bin/bash
docker logs -f ollama > /dev/null 2> logs/ollamaErrLogs.txt &
docker logs -f openwebui-frontend-dev > /dev/null 2> logs/frontendErrLogs.txt &
docker logs -f openwebui-backend-dev > /dev/null 2> logs/backendErrLogs.txt &