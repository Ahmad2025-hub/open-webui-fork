#! /bin/bash

# empty the logfiles
> errorlogs/ollamaErrLogs.txt
> errorlogs/frontendErrLogs.txt
> errorlogs/backendErrLogs.txt

# redirect logs
docker logs -f ollama 2>&1 1>/dev/null | while IFS= read -r line; do
  printf "[%s] %s\n" "$(date '+%Y-%m-%d %H:%M:%S')" "$line" >> errorlogs/ollamaErrLogs.txt
done &
docker logs -f openwebui-frontend-dev 2>&1 1>/dev/null | while IFS= read -r line; do
  printf "[%s] %s\n" "$(date '+%Y-%m-%d %H:%M:%S')" "$line" >> errorlogs/frontendErrLogs.txt
done &
docker logs -f openwebui-backend-dev 2>&1 1>/dev/null | while IFS= read -r line; do
  printf "[%s] %s\n" "$(date '+%Y-%m-%d %H:%M:%S')" "$line" >> errorlogs/backendErrLogs.txt
done &
