# AI Lab

One Git repository for different implementations of AI Lab.

- `vue-symfony/frontend/` — Vue application, local demo services, and frontend tests.
- `vue-symfony/backend/` — Symfony application and Composer dependencies.
- `nextjs/` — Next.js application.
- `TODO.md` — project roadmap.
- `mise.toml` — shared Node version.

The Vue app includes local demo services. Symfony provides the document API.

## Start Vue and Symfony together

After installing the Vue and Symfony dependencies below, run this from the
repository root with [mise](https://mise.jdx.dev/) available:

```sh
./dev.sh vue-symfony
```

Open the local URL printed by Vite. The script uses the Node version pinned in
`mise.toml` and starts Symfony on port 6000 for Vue's API proxy. Press Ctrl+C
to stop both servers.

## Vue frontend

Use the Node version in `mise.toml`. From `vue-symfony/frontend/`:

```sh
npm ci
npm run dev
```

Run `npm run build` and `npm run test:unit -- --run` to verify the frontend.

## Symfony backend

Use PHP 8.4 or newer and Composer. From `vue-symfony/backend/`:

```sh
composer install
php bin/console about
```

Run `composer validate --no-check-publish`, `php bin/console lint:container`, and
`php bin/console lint:yaml config` to verify the backend configuration.

## Start Next.js

After installing dependencies with `npm ci` in `nextjs/`, run this from the
repository root:

```sh
./dev.sh nextjs
```

Open the local URL printed by Next.js. Press Ctrl+C to stop the server.

## Version control

Run Git commands from this project root. All implementations share the same
repository.

`ai-lab.html` is a local reference file and is excluded from Git. Dependency
directories, build output, runtime caches, local environment overrides, and
the generated Symfony configuration reference are also excluded.
