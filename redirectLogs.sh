#! /bin/bash

# create files if they don't exist
touch ollamaErrLogs.txt
touch frontendErrLogs.txt
touch backendErrLogs.txt

# empty the logfiles
> errorlogs/ollamaErrLogs.txt
> errorlogs/frontendErrLogs.txt
> errorlogs/backendErrLogs.txt

# redirect logs
docker logs -f ollama 2>&1 1>/dev/null | while IFS= read -r line; do
  echo "[$(date '+%Y-%m-%d %H:%M:%S')] $line"
done >> logs/ollamaErrLogs.txt &
docker logs -f openwebui-frontend-dev 2>&1 1>/dev/null | while IFS= read -r line; do
  echo "[$(date '+%Y-%m-%d %H:%M:%S')] $line"
done >> logs/frontendErrLogs.txt &
docker logs -f ollama 2>&1 1>/dev/null | while IFS= read -r line; do
  echo "[$(date '+%Y-%m-%d %H:%M:%S')] $line"
done >> logs/backendErrLogs.txt &
