# AI Lab

One Git repository for the Vue frontend and Symfony backend.

- `frontend/` — Vue application, local demo services, and frontend tests.
- `backend/` — Symfony application and Composer dependencies.
- `TODO.md` — project roadmap.
- `mise.toml` — shared Node version.

The frontend currently runs a local demo. The backend provides the Symfony
scaffold for future API integration.

## Frontend

Use the Node version in `mise.toml`. From `frontend/`:

```sh
npm ci
npm run dev
```

Run `npm run build` and `npm run test:unit -- --run` to verify the frontend.

## Backend

Use PHP 8.4 or newer and Composer. From `backend/`:

```sh
composer install
php bin/console about
```

Run `composer validate --no-check-publish`, `php bin/console lint:container`, and
`php bin/console lint:yaml config` to verify the backend configuration.

## Version control

Run Git commands from this project root. Both application folders share the
same repository and history; neither is a nested repository or submodule.
The original frontend commits are preserved before the directory-move commit.

`ai-lab.html` is a local reference file and is excluded from Git. Dependency
directories, build output, runtime caches, local environment overrides, and
the generated Symfony configuration reference are also excluded.
