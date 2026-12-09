# Learning Frameworks

Build the same AI Lab demo with four web stacks to learn how different frameworks
solve the same problems. See [the project roadmap](TODO.md) for what each version
is working toward.

## Start a stack with `dev.sh`

The launcher uses Bash and [mise](https://mise.jdx.dev/). Install the Node.js version
pinned in [mise.toml](mise.toml) by running `mise install` from the repository root.
Then complete the one-time setup for your chosen stack below.

Run the command for your stack from the **repository root**.

```bash
./dev.sh                      # Vue frontend + Symfony backend (default)
./dev.sh vue-symfony           # Vue frontend + Symfony backend
./dev.sh svelte-django         # SvelteKit frontend + Django backend
./dev.sh angular-aspnet-core   # Angular frontend + ASP.NET Core backend
./dev.sh nextjs                # Next.js frontend and server in one process
./dev.sh django                # Django backend only
```

Open the frontend URL printed in the terminal. Press **Ctrl+C** to stop the
launcher and the servers it started.

## Vue + Symfony

Vue provides the app and its local demo services. Symfony provides the document API.

### One-time setup

Use PHP 8.4 or newer with PDO SQLite enabled, and install Composer. From the
repository root, install the frontend dependencies and initialize the backend's
local SQLite database:

```bash
mise exec -- npm --prefix vue-symfony/frontend ci

cd vue-symfony/backend
composer install
php bin/console doctrine:migrations:migrate --no-interaction
```

### Run the servers separately

Open two terminals at the repository root. Start the Symfony backend in the first:

```bash
cd vue-symfony/backend
php -S localhost:6000 -t public
```

Start the Vue frontend in the second:

```bash
cd vue-symfony/frontend
mise exec -- npm run dev
```

Vue usually serves the app at `http://localhost:5173`. Its Vite proxy forwards
`/api` requests to Symfony at `http://localhost:6000`. Use the URL printed by Vite
if it selects a different frontend port.

## SvelteKit + Django

### One-time setup

Use Python 3.12 or newer with `venv` and `pip`. From the repository root, install
the frontend dependencies, create the backend virtual environment, and initialize
its local SQLite database:

```bash
mise exec -- npm --prefix svelte-django/frontend ci

cd svelte-django/backend
python3 -m venv .venv
.venv/bin/python -m pip install Django
.venv/bin/python manage.py migrate
```

### Run the servers separately

Open two terminals at the repository root. Start the Django backend in the first:

```bash
cd svelte-django/backend
.venv/bin/python manage.py runserver
```

The Django server defaults to `http://127.0.0.1:8000`. You can also start it by
running `./dev.sh django` from the repository root.

Start the SvelteKit frontend in the second:

```bash
cd svelte-django/frontend
mise exec -- npm run dev -- --port 5174
```

Open `http://localhost:5174` or the frontend URL printed by Vite.

## Angular + ASP.NET Core

### One-time setup

Install the .NET 10 SDK. From the repository root, install the frontend
dependencies and restore the backend's NuGet packages:

```bash
mise exec -- npm --prefix angular-aspnet-core/frontend ci
dotnet restore angular-aspnet-core/backend/AiLab.Api.csproj
```

### Run the servers separately

Open two terminals at the repository root. Start the ASP.NET Core backend in the first:

```bash
cd angular-aspnet-core/backend
dotnet run
```

The default HTTP launch profile listens at `http://localhost:5260`. Open
`http://localhost:5260/weatherforecast` to check that the backend responds.

Start the Angular frontend in the second:

```bash
cd angular-aspnet-core/frontend
mise exec -- npm start
```

Angular usually serves the app at `http://localhost:4200`. Use the URL printed by
the Angular dev server.

## Next.js

Next.js serves the frontend and server-side code in one development process.
From the repository root, install its dependencies once:

```bash
mise exec -- npm --prefix nextjs ci
```

Run `./dev.sh nextjs` from the root, or start Next.js directly:

```bash
cd nextjs
mise exec -- npm run dev -- --hostname localhost
```

Open the URL printed by Next.js, usually `http://localhost:3000`.

## Vue and Symfony checks

In `vue-symfony/frontend/`, run `mise exec -- npm run build` and
`mise exec -- npm run test:unit -- --run`.

In `vue-symfony/backend/`, run `composer validate --no-check-publish`,
`php bin/console lint:container`, and `php bin/console lint:yaml config`.
Use `php bin/console about` to see the Symfony environment details.

## Version control

Run Git commands from this project root. All implementations share the same
repository. `ai-lab.html` is a local reference file. The repository ignores
dependency directories, build output, runtime caches, local environment
overrides, and the generated Symfony configuration reference.
