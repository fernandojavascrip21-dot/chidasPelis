# PROJECT_CONTEXT — chidasPelis

## Descripción general

Aplicación web de exploración de películas construida con Angular 18. Consume la API de **The Movie Database (TMDB)** para mostrar películas top-rated, permitir ver detalles, tráilers y gestionar una lista de favoritos local. Tema oscuro con estética moderna tipo Netflix/Prime Video.

---

## Stack tecnológico

| Tecnología     | Versión  |
| -------------- | -------- |
| Angular        | ^18.2.0  |
| TypeScript     | ~5.5.2   |
| PrimeNG        | ^17.18.0 |
| PrimeIcons     | ^7.0.0   |
| TailwindCSS    | ^3.4.19  |
| RxJS           | ~7.8.0   |
| Angular CLI    | ^18.2.18 |
| Karma / Jasmine| Tests    |

---

## Dependencias principales

### Producción
- `@angular/core`, `@angular/common`, `@angular/forms`, `@angular/router`, `@angular/animations`, `@angular/platform-browser`, `@angular/platform-browser-dynamic`
- `primeng` — librería de componentes UI
- `primeicons` — iconos
- `rxjs` — programación reactiva
- `zone.js` — detección de cambios Angular

### Desarrollo
- `@angular-devkit/build-angular` — builder
- `@angular/cli` — CLI
- `@angular/compiler-cli` — compilador AOT
- `tailwindcss` + `autoprefixer` + `postcss` — utilidades CSS
- `@tailwindcss/forms` — plugin de forms para Tailwind
- `karma`, `jasmine-core`, `@types/jasmine` — test runner

---

## Comandos disponibles

| Comando           | Acción                                        |
| ----------------- | --------------------------------------------- |
| `npm start`       | `ng serve` — servidor dev en localhost:4200   |
| `npm run build`   | `ng build` — build producción en `dist/`      |
| `npm run watch`   | `ng build --watch --configuration development`|
| `npm test`        | `ng test` — tests unitarios con Karma         |
| `npm run ng`      | `ng` — acceso al CLI de Angular               |

---

## Arquitectura del proyecto

### Estructura de carpetas

```
chidasPelis/
├── .angular/                  # Caché del CLI
├── .vscode/                   # Configuración del editor
├── public/                    # Archivos públicos estáticos
├── src/
│   ├── app/
│   │   ├── constants/         # Constantes y opciones de configuración
│   │   │   ├── constantes.ts        # (actualmente vacío)
│   │   │   └── optionMovies.ts      # Opciones responsive para carrusel
│   │   ├── core/
│   │   │   └── utils/
│   │   │       └── focus.utils.ts   # Utilidad para limpiar foco (accesibilidad)
│   │   ├── models/            # Modelos de datos (clases con constructores)
│   │   │   ├── index.ts
│   │   │   ├── menuService-models.ts
│   │   │   ├── movie-cast.models.ts
│   │   │   ├── movie-detail.models.ts
│   │   │   ├── movie-models-response.ts
│   │   │   └── movie-trailer.models.ts
│   │   ├── services/          # Servicios globales
│   │   │   ├── index.ts
│   │   │   └── menu-services.ts     # MenuService (menú de navegación)
│   │   ├── movies/            # Módulo principal de películas (lazy loading)
│   │   │   ├── components/    # Componentes de UI
│   │   │   │   ├── app-movie-card/           # CardComponent (carrusel top 20)
│   │   │   │   ├── app-movie-card-layout/     # Layout reutilizable (carrusel/grid)
│   │   │   │   ├── app-movie-detail-popup/    # Popup de detalle (diálogo)
│   │   │   │   ├── app-movie-trailer-popup/   # Popup de tráiler (iframe YouTube)
│   │   │   │   ├── movie-card-detail/         # Detalle completo de película
│   │   │   │   └── movie-card-actions/        # Sección de películas por género
│   │   │   ├── interfaces/    # (vacío - preparado para interfaces)
│   │   │   ├── pipes/
│   │   │   │   └── poster.pipe.ts       # Pipe para construir URL de imágenes TMDB
│   │   │   ├── screens/
│   │   │   │   └── layout-page/         # Layout principal con menú y secciones
│   │   │   ├── services/
│   │   │   │   ├── index.ts
│   │   │   │   ├── movie.service.ts           # MovieService (lista, géneros)
│   │   │   │   └── movie-detail.service.ts    # MovieDetailService (detalle, tráilers)
│   │   │   ├── movies-routing.module.ts
│   │   │   └── movies.module.ts
│   │   ├── ngPrimeComponents/
│   │   │   └── ng-prime.module.ts      # Módulo compartido de PrimeNG
│   │   ├── shared/
│   │   │   ├── app-movie-carausel-img/ # (desactivado / comentado)
│   │   │   └── shared.module.ts
│   │   ├── app-routing.module.ts
│   │   ├── app.component.*
│   │   └── app.module.ts
│   ├── assets/
│   │   ├── images/            # Imágenes de ejemplo (películas)
│   │   └── imgMovies/         # (vacío)
│   ├── environment/
│   │   └── environment.ts     # Config de entorno (API TMDB)
│   ├── index.html
│   ├── main.ts
│   └── styles.css             # Punto de entrada de Tailwind
├── angular.json
├── tailwind.config.js
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.spec.json
└── package.json
```

---

## Rutas y navegación

### AppRoutingModule (`app-routing.module.ts`)
- `/home` → `MoviesModule` (lazy loading, módulo principal)
- `''` → redirige a `/home`

### MoviesRoutingModule (`movies/movies-routing.module.ts`)
- `''` → `LayoutPageComponent` (ruta hija dentro del módulo)

**Nota:** Actualmente no hay rutas hijas definidas para las secciones (Series, Documentales, Deportes, etc.) del menú. Solo existe la vista principal con LayoutPageComponent.

---

## Modelos de datos

### Respuesta de API TMDB
- `MovieModelResponse` — página + array de `MovieResponse`
- `MovieResponse` — datos de película (id, title, poster_path, vote_average, genre_ids, etc.) + propiedades UI extra (`isFavorite`, `genreNames`)
- `GenreModel` — id + name
- `OriginalLanguage` — enum `'en' | 'zh'`

### Detalle de película
- `MovieDetailModel` — mapea respuesta de `/movie/{id}?append_to_response=credits` a modelo limpio con `genres: string[]` y `cast: MovieCastModel[]`
- `MovieCastModel` — id, name, character, profilePath

### Tráiler
- `MovieTrailerResponse` — id + array de `MovieTrailerResult`
- `MovieTrailerResult` — key, site, type, etc. Incluye getter `youtubeEmbedUrl`

### Menú
- `MenuServiceModel` — icon, label, items, route
- `MenuItem` (interno) — items anidados

---

## Servicios

### MenuService (`services/menu-services.ts`)
- `getMenu(): MenuItem[]` — devuelve el array de items del menú de navegación (Inicio, Series, Documentales, Deportes, Películas, Recomendaciones)

### MovieService (`movies/services/movie.service.ts`)
- `getMovies(): Observable<MovieResponse[]>` — obtiene top 20 películas (5 páginas, ordenadas por votación)
- `getGenres(): Observable<GenreModel[]>` — obtiene lista de géneros
- `movieId: signal<number | null>` — señal con el ID de película seleccionada
- `setMovieId(id)` — actualiza el ID

### MovieDetailService (`movies/services/movie-detail.service.ts`)
- `getMovieDetail(id): Observable<MovieDetailModel>` — detalle completo con créditos
- `getMovieTrailers(movieId): Observable<MovieTrailerResponse>` — tráilers de YouTube

---

## Componentes

### LayoutPageComponent (screens/layout-page)
- Pantalla principal con `p-menubar` (header sticky) y secciones: Top 20 Movies (carrusel), Acción, Romance, Series, Deportes
- Inyecta `MenuService` para poblar el menú

### CardComponent (components/app-movie-card)
- Carrusel PrimeNG con las 20 películas top-rated
- Pausa/reanuda autoplay al hacer hover
- Botón de favorito (local), botón de detalle (abre popup)
- Carga películas + géneros con `forkJoin`

### AppMovieCardLayoutComponent (components/app-movie-card-layout)
- Componente reutilizable de tarjeta que soporta dos modos:
  - **Carousel** (`isCarousel=true`): Carrusel horizontal con autoplay configurable
  - **Grid** (`isCarousel=false`): Grid responsive (1-6 columnas)
- Inputs: `movies`, `isCarousel`, `title`, `showIcon`, `visible`, `enableAutoplay`, `autoplayInterval`
- Outputs: `visibleChange`

### MovieCardActionsComponent (components/movie-card-actions)
- Usa `AppMovieCardLayoutComponent` internamente para mostrar películas en carrusel (sin autoplay)
- Carga sus propias películas con `forkJoin`

### AppMovieDetailPopupComponent (components/app-movie-detail-popup)
- Diálogo PrimeNG (`p-dialog`) que contiene `MovieCardDetailComponent`
- Input: `visible`, Output: `visibleChange`

### MovieCardDetailComponent (components/movie-card-detail)
- Muestra detalle completo: banner, poster, sinopsis, géneros, reparto, botones de favoritos y tráiler
- Carga datos con `effect()` cuando cambia `movieId`

### AppMovieTrailerPopupComponent (components/app-movie-trailer-popup)
- Diálogo con iframe de YouTube embebido
- Busca el primer tráiler oficial (`site === 'YouTube' && type === 'Trailer'`)
- Muestra `p-progressSpinner` mientras carga

---

## Pipes

### PosterPipe (`movies/pipes/poster.pipe.ts`)
- Concatena `https://image.tmdb.org/t/p/w500` + poster_path
- Si no hay path, devuelve `assets/no-image.jpg`

---

## Estilos y tema

- **TailwindCSS** configurado con `preflight: false` (convive con PrimeNG sin conflictos)
- Tema oscuro de PrimeNG: **Aura Dark Blue** (`aura-dark-blue/theme.css`)
- Paleta base: fondos `bg-gray-950`, `bg-neutral-900`, `bg-[#151821]`; texto `text-white`, `text-white/60`, `text-white/80`
- Componentes con bordes redondeados (`rounded-2xl`), sombras y efectos hover (`scale-[1.02]`, `hover:shadow-xl`)
- Estilos globales en `src/styles.css`: directivas `@tailwind base`, `@tailwind components`, `@tailwind utilities`

---

## TypeScript Paths (alias)

Configurados en `tsconfig.json`:

| Alias               | Ruta                            |
| ------------------- | ------------------------------- |
| `@app/*`            | `src/app/*`                     |
| `@services/*`       | `src/app/movies/services/*`     |
| `@core/*`           | `src/app/core/*`                |
| `@models/*`         | `src/app/models/*`              |
| `@components/*`     | `src/app/movies/components/*`   |
| `@constants/*`      | `src/app/constants/*`           |
| `@ng-prime/*`       | `src/app/ngPrimeComponents/*`   |

---

## Convenciones del proyecto

### Commits
- El repositorio usa commits descriptivos en español (ej: "Inicializacion de proyecto")

### Módulos
- Todos los componentes, pipes y directivas usan `standalone: false` (configuración por defecto)
- Se usa `NgModule` architecture (no standalone components)

### Nombrado
- **Componentes:** PascalCase con prefijo `app-` (ej: `AppMovieCardLayoutComponent`, selector `app-movie-card-layout`)
- **Servicios:** PascalCase con sufijo `Service`
- **Modelos:** PascalCase con sufijo `Model` o `Response`
- **Pipes:** PascalCase con sufijo `Pipe`, name en camelCase (ej: `poster`)
- **Archivos:** kebab-case (ej: `movie-card-detail.component.ts`, `movie-detail.service.ts`)
- **Selectores**: prefijo `app-` + kebab-case

### Servicios e inyección
- Uso de `inject()` en lugar de inyección por constructor
- Servicios con `providedIn: 'root'`
- Comunicación entre componentes via `signal()` (Angular 18 signals) + `effect()`

### API
- Token TMDB almacenado en `environment.ts`
- Headers HTTP con `Authorization: Bearer <token>` y `Accept: application/json`
- Endpoints usados:
  - `GET /movie/top_rated?page=N` — top rated (paginado)
  - `GET /genre/movie/list` — lista de géneros
  - `GET /movie/{id}?append_to_response=credits` — detalle + reparto
  - `GET /movie/{id}/videos` — tráilers

### Estructura de template
- Plantillas HTML con clases Tailwind y componentes PrimeNG
- Uso de `*ngIf`, `*ngFor` (ng-container, ng-template)
- Style URL en archivo CSS separado

### Testing
- Karma + Jasmine
- Archivos `.spec.ts` junto al componente

### Imágenes
- Assets locales en `src/assets/images/`
- Imágenes de TMDB via `PosterPipe` con base URL `https://image.tmdb.org/t/p/w500`
- Imagen por defecto: `assets/no-image.jpg`

---

## Recomendaciones para trabajar en este repositorio

1. **Servidor de desarrollo:** `npm start` — corre en `localhost:4200` con recarga automática
2. **Alias de importación:** Usar los paths configurados (`@services/`, `@models/`, `@components/`, etc.)
3. **API Key:** El token de TMDB está en `src/environment/environment.ts` — no subir a repos públicos
4. **Nuevos componentes:** Generar con `ng generate component components/nuevo-componente` (se creará con `standalone: false`)
5. **Estilos:** Usar Tailwind para estilos de layout/espaciado y PrimeNG para componentes interactivos
6. **Tema PrimeNG:** `aura-dark-blue` — no sobrescribir estilos de PrimeNG directamente, usa clases Tailwind con `!` prefix si es necesario
7. **Comunicación entre componentes:** Usar signals (`signal`, `input`, `output`) de Angular 18
8. **Tests:** Ejecutar con `npm test` — mantener los `.spec.ts` actualizados
9. **Lazy loading:** El módulo de películas ya está lazy-loaded desde `/home`
10. **Estado de favoritos:** Actualmente es solo local (no persiste). Para persistencia futura considerar localStorage o backend
