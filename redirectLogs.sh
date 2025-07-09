#! /bin/bash

# empty the logfiles
> errorlogs/ollamaErrLogs.txt
> errorlogs/frontendErrLogs.txt
> errorlogs/backendErrLogs.txt

# redirect logs
docker logs -f ollama 2>&1 1>/dev/null | awk '{ print strftime("[%Y-%m-%d %H:%M:%S]"), $0; fflush(); }' >> errorlogs/ollamaErrLogs.txt &
docker logs -f openwebui-frontend-dev 2>&1 1>/dev/null | awk '{ print strftime("[%Y-%m-%d %H:%M:%S]"), $0; fflush(); }' >> errorlogs/frontendErrLogs.txt &
docker logs -f openwebui-backend-dev 2>&1 1>/dev/null | awk '{ print strftime("[%Y-%m-%d %H:%M:%S]"), $0; fflush(); }' >> errorlogs/backendErrLogs.txt &
