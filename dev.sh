#!/usr/bin/env bash
set -euo pipefail

stack=${1:-vue-symfony}
stack=${stack%/}
if [[ $# -gt 1 || ( $stack != vue-symfony && $stack != nextjs &&
  $stack != django && $stack != svelte-django && $stack != angular-aspnet-core ) ]]; then
  echo 'Usage: ./dev.sh [vue-symfony|nextjs|django|svelte-django|angular-aspnet-core]' >&2
  exit 2
fi

root=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)

if [[ $stack == nextjs ]]; then
  cd "$root/nextjs"
  exec mise exec -- npm run dev -- --hostname localhost
fi

run_django() {
  cd "$root/svelte-django/backend"
  if [[ ! -x .venv/bin/python ]]; then
    echo 'Set up the Django virtual environment first. In svelte-django/backend/, run python3 -m venv .venv and then .venv/bin/python -m pip install Django.' >&2
    exit 1
  fi
  exec .venv/bin/python manage.py runserver
}

if [[ $stack == django ]]; then
  run_django
fi

# Give each server a process group so cleanup also stops its child processes.
set -m
server_pids=()

stop_servers() {
  local pid
  for pid in "${server_pids[@]}"; do
    kill -- "-$pid" 2>/dev/null || true
  done
  wait "${server_pids[@]}" 2>/dev/null || true
}

trap stop_servers EXIT
trap 'exit 130' INT
trap 'exit 143' TERM

if [[ $stack == svelte-django ]]; then
  run_django </dev/null &
  server_pids+=("$!")

  (
    cd "$root/svelte-django/frontend"
    exec mise exec -- npm run dev -- --port 5174
  ) </dev/null &
  server_pids+=("$!")
elif [[ $stack == angular-aspnet-core ]]; then
  (
    cd "$root/angular-aspnet-core/backend"
    exec dotnet run
  ) </dev/null &
  server_pids+=("$!")

  (
    cd "$root/angular-aspnet-core/frontend"
    exec mise exec -- npm start
  ) </dev/null &
  server_pids+=("$!")
else
  (
    cd "$root/vue-symfony/backend"
    exec php -S localhost:6000 -t public
  ) </dev/null &
  server_pids+=("$!")

  (
    cd "$root/vue-symfony/frontend"
    exec mise exec -- npm run dev
  ) </dev/null &
  server_pids+=("$!")
fi

wait -n "${server_pids[@]}"
