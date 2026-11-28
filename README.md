[![portfolio](https://img.shields.io/website?url=https%3A%2F%2Fmvagnon.dev&up_message=Visit&label=Portfolio&color=%23007fff)](https://mvagnon.dev)
[![buymeacoffee](https://img.shields.io/badge/Buy%20me%20a%20coffee-Support-yellow?logo=buymeacoffee)](https://buymeacoffee.com/mvagnon)

# React Native Boilerplate

Standalone Expo application using React Native, Expo Router, and EAS.

## Reference

See [AGENTS.md](./AGENTS.md) for technical guidelines.

## Commands

Run these commands from the repository root.

| Command                                            | Purpose                                                                                                             |
| -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `bun install --frozen-lockfile`                    | Install dependencies from the lockfile                                                                              |
| `git config --local core.hooksPath .husky`         | Enable staged-file formatting after cloning                                                                         |
| `OPENAPI_URL='<url-or-path>' bun run api:sync`     | Regenerate API clients, hooks, types and schemas                                                                    |
| `bun run pull` / `bun run pull:preview`            | Pull EAS variables into `.env.local`. Requires EAS authentication and project access; may prompt for project setup. |
| `bun run dev` / `bun run web`                      | Start the Expo Web development server                                                                               |
| `bun run start`                                    | Start Metro for native development builds                                                                           |
| `bun run prebuild`                                 | Regenerate Android and iOS projects (replaces generated directories)                                                |
| `bun run ios` / `bun run android`                  | Build and run on a device; Metro starts separately                                                                  |
| `bun run staticchecks`                             | Run lint, TypeScript and Knip checks                                                                                |
| `bun run preview` / `bun run prod`                 | Build both platforms and submit store candidates                                                                    |
| `bun run preview:ios` / `bun run prod:ios`         | Build and submit to TestFlight                                                                                      |
| `bun run preview:android` / `bun run prod:android` | Build Android without submitting                                                                                    |
| `bun run update --message "Fix description"`       | Publish a production OTA update                                                                                     |

## Environment variables

| Variable              | Where to set it                 | Purpose and requirement                                            |
| --------------------- | ------------------------------- | ------------------------------------------------------------------ |
| `EXPO_PUBLIC_API_URL` | `.env.local` or EAS environment | Required for API calls. The URL must be reachable from the device. |
| `OPENAPI_URL`         | When running `bun run api:sync` | OpenAPI URL or local path. Required only for generation.           |

## CI/CD

| GitHub Actions setting | Where to set it                                                             | Purpose                                                                                                          |
| ---------------------- | --------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `EXPO_TOKEN`           | Repository secret or environment secrets in both `preview` and `production` | Required for builds and submissions when EAS releases are enabled.                                               |
| `RELEASE_ENABLED`      | Repository variable                                                         | Off by default. Set to `true` after EAS and store setup to enable release PRs and preview and production builds. |
| `RELEASE_REVIEWER`     | Repository variable                                                         | Optional GitHub login to request reviews on release PRs.                                                         |
| `GITHUB_TOKEN`         | Provided by GitHub Actions                                                  | Authenticates release management. No manual setup.                                                               |

## Backward compatibility

- **Supported clients:** Keep APIs, persisted data, and database migrations compatible with older supported clients.
- **API field changes:** Prefer additive changes. When renaming a field, keep accepting the legacy field with one source of truth.
- **Database migrations:** Keep them compatible with the previous backend version.
- **Deprecations:** Mark deprecated elements as `// deprecated on YYYY-MM-DD: <replacement and compatibility reason>`.
- **Breaking changes:** Flag them in the plan, explain their impact, and get explicit approval before making them or removing legacy behavior.
