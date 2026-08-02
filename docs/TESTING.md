# Testing

The test suite is split into two groups so local development and CI do not
depend on production credentials.

## Deterministic tests

Run `pnpm test:unit`. These tests use mocks or in-memory state and are expected
to pass without a database, network access, or API keys. GitHub Actions runs
this group together with the TypeScript check and production build.

## Integration tests

Run `pnpm test:integration` only in an environment configured for integration
testing. The group requires some or all of the following:

- An isolated MySQL database in `DATABASE_URL`. Never point tests at production.
- `XAI_API_KEY`, `TAVILY_API_KEY`, `PEXELS_API_KEY`, and `FREEPIK_API_KEY`.
- A reachable `BUILDING_CODES_API_URL`.

Integration tests may create and update records and may incur third-party API
charges. Use temporary credentials and clean up the test database afterwards.

`pnpm test` remains available when intentionally running every test together.
