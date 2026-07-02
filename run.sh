#!/usr/bin/env bash
#
# TajikistanHotels — one-command runner.
#   API (ASP.NET Core)      -> http://localhost:5050
#   Frontend (React/Vite)   -> http://localhost:5173
#   Admin (Blazor WASM)     -> http://localhost:5080
# Stops everything cleanly on Ctrl+C.
#
# Usage:
#   ./run.sh            # run backend + frontend + admin
#   ./run.sh backend    # API only
#   ./run.sh frontend   # React app only
#   ./run.sh admin      # Blazor admin only
#
set -e

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
API_DIR="$ROOT/TajikistanHotels.API"
WEB_DIR="$ROOT/frontend"
ADMIN_DIR="$ROOT/TajikistanHotels.Admin"
BACKEND_PORT=5050
FRONTEND_PORT=5173
ADMIN_PORT=5080

# Colors
G='\033[0;32m'; Y='\033[1;33m'; N='\033[0m'

free_port() {
  local port=$1
  local pids
  pids=$(lsof -ti:"$port" 2>/dev/null || true)
  if [ -n "$pids" ]; then
    echo -e "${Y}Freeing port $port (killing: $pids)${N}"
    echo "$pids" | xargs kill -9 2>/dev/null || true
    sleep 1
  fi
}

PIDS=()
cleanup() {
  echo -e "\n${Y}Stopping...${N}"
  for pid in "${PIDS[@]}"; do kill "$pid" 2>/dev/null || true; done
  free_port "$BACKEND_PORT"
  free_port "$FRONTEND_PORT"
  free_port "$ADMIN_PORT"
  exit 0
}
trap cleanup INT TERM

start_backend() {
  free_port "$BACKEND_PORT"
  echo -e "${G}Starting backend  -> http://localhost:$BACKEND_PORT${N}"
  ( cd "$API_DIR" && dotnet run ) &
  PIDS+=($!)
}

start_frontend() {
  free_port "$FRONTEND_PORT"
  if [ ! -d "$WEB_DIR/node_modules" ]; then
    echo -e "${Y}Installing frontend dependencies...${N}"
    ( cd "$WEB_DIR" && npm install )
  fi
  echo -e "${G}Starting frontend -> http://localhost:$FRONTEND_PORT${N}"
  ( cd "$WEB_DIR" && npm run dev ) &
  PIDS+=($!)
}

start_admin() {
  free_port "$ADMIN_PORT"
  echo -e "${G}Starting admin    -> http://localhost:$ADMIN_PORT${N}"
  ( cd "$ADMIN_DIR" && dotnet run ) &
  PIDS+=($!)
}

case "${1:-all}" in
  backend)  start_backend ;;
  frontend) start_frontend ;;
  admin)    start_admin ;;
  all)
    start_backend
    start_frontend
    start_admin
    echo -e "\n${G}All running.${N}"
    echo -e "  Site   -> ${G}http://localhost:$FRONTEND_PORT${N}"
    echo -e "  Admin  -> ${G}http://localhost:$ADMIN_PORT${N}  (admin@tajikistanhotels.tj / Admin@123)"
    echo -e "  API    -> http://localhost:$BACKEND_PORT/api/hotels"
    echo -e "Press ${Y}Ctrl+C${N} to stop all.\n"
    ;;
  *) echo "Usage: ./run.sh [all|backend|frontend|admin]"; exit 1 ;;
esac

# Wait so Ctrl+C reaches the trap and keeps logs streaming.
wait
