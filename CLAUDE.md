# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm start` — `ng serve`, dev server at `http://localhost:4200`
- `npm run build` — production build to `dist/chidas-pelis`
- `npm run watch` — dev build with `--watch`
- `npm test` — unit tests via Karma/Jasmine (Chrome launcher). Runs the full suite (no separate single-test script); to target one spec, use Karma's `--include` or focus with `fdescribe`/`fit` in the spec file.
- No lint script/ESLint config is set up in this repo.
- No e2e test runner is configured.

## Architecture

Angular 18 app (NgModule-based, **not standalone** — `angular.json` schematics default `standalone: false` for components/directives/pipes) that browses movies via the TMDB API, in the style of a Netflix/Prime-style dark-themed catalog. UI is PrimeNG (`aura-dark-blue` theme) + Tailwind (`preflight: false` so it coexists with PrimeNG).

### Module structure
- `AppModule` bootstraps, imports `MoviesModule` and declares app-level shared pieces (e.g. `AppMovieAiAssistantComponent`).
- `AppRoutingModule` sends `''` → `/home`, and `/home` lazy-loads `MoviesModule`.
- `MoviesModule` (`src/app/movies/`) is the app's single feature module — all movie components, the `poster` pipe, and movie services live here. `MoviesRoutingModule` currently mounts everything under one root route to `LayoutPageComponent` with no child routes defined (menu items like Series/Documentales/Deportes are UI-only, not routed yet).
- `NgPrimeModule` (`src/app/ngPrimeComponents/`) centralizes PrimeNG module imports/exports; feature modules import PrimeNG through it rather than importing PrimeNG modules directly.
- `SharedModule` (`src/app/shared/`) holds cross-feature reusable components (e.g. the image carousel).

### Path aliases (tsconfig.json)
`@app/*`, `@services/*` → `src/app/movies/services/*`, `@core/*`, `@models/*`, `@components/*` → `src/app/movies/components/*`, `@constants/*`, `@ng-prime/*`. Use these instead of relative paths when adding imports.

### Data flow
- `MovieDetailService` (`src/app/movies/services/movie-detail.service.ts`) and `MovieService` (`@services/movie.service`) are the HTTP layer, both injected via `inject()` (`providedIn: 'root'`), both attaching `Authorization: Bearer <token>` + `Accept` headers built from `environment.tmdb`. `MovieService` is the central data source (top-rated list, genres, selected-movie signal) consumed by nearly every card/detail/trailer component — check `@services/movie.service` first when touching movie-listing behavior.
- API responses are mapped into typed model classes (not plain interfaces) whose constructors backfill defaults for every field, e.g. `MovieResponse`, `MovieModelResponse`, `GenreModel` (`src/app/models/movie-models-response.ts`), `MovieDetailModel`, `MovieCastModel`, `MovieTrailerResponse`. Follow this constructor-with-defaults pattern for new API models rather than raw interfaces.
- Cross-component state (e.g. which movie is selected for the detail popup) is passed via Angular signals + `effect()`, not services with RxJS Subjects.
- `environment.ts` (`src/environment/environment.ts`) holds the TMDB `baseUrl` and API bearer token directly in source — treat this as sensitive and don't add real secrets to files intended for a public repo.

### Component conventions
- Selector prefix `app-`, PascalCase class names, kebab-case filenames, one component per folder with separate `.html`/`.css`/`.ts` (and `.spec.ts` where present).
- `AppMovieCardLayoutComponent` is the shared "row of movies" building block with two display modes via `isCarousel` input (PrimeNG carousel with autoplay vs. responsive grid); most listing sections (`MovieCardActionsComponent`, `MovieCardRomanceComponent`) compose on top of it rather than duplicating carousel/grid markup.
- Carousel responsive breakpoints live in `src/app/constants/optionMovies.ts` (`moviesOption.responseOption`) and are shared across carousel usages.
- `clearFocus()` (`src/app/core/utils/focus.utils.ts`) is used after PrimeNG carousel/dialog interactions to blur focus for accessibility — reuse it rather than re-implementing blur logic.
- `PosterPipe` (`movies/pipes/poster.pipe.ts`) builds TMDB image URLs (`https://image.tmdb.org/t/p/w500<path>`) and falls back to `assets/no-image.jpg`; use it instead of concatenating poster URLs manually.
