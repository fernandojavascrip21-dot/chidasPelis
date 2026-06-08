import { inject, Injectable, signal } from '@angular/core';
import {
  GenreModel,
  MovieModelResponse,
  MovieResponse,
} from '../../models/movie-models-response';
import { environment } from '../../../environment/environment';
import { catchError, map, Observable, throwError, forkJoin, finalize, shareReplay } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { MessageService } from 'primeng/api';

@Injectable({
  providedIn: 'root',
})
export class MovieService {
  public numberResults= signal<number>(20);
  private _http = inject(HttpClient);
  private _baseUrl = environment.tmdb.baseUrl;
  private _messageService = inject(MessageService);
  private _headers = new HttpHeaders()
    .set('Authorization', `Bearer ${environment.tmdb.apiToken}`)
    .set('Accept', 'application/json');

  public readonly movieId = signal<number | null>(null);

  private _moviesWithGenres$: Observable<MovieResponse[]> | null = null;

  setMovieId(id: number): void {
    this.movieId.set(id);
  }


/**
 * Carga las películas junto con sus géneros.
 *
 * Combina la información de películas y géneros, asigna los nombres
 * de los géneros correspondientes a cada película y marca inicialmente
 * cada película como no favorita.
 *
 * También guarda el resultado en caché usando `shareReplay` para evitar
 * repetir las peticiones si el método se vuelve a llamar.
 *
 * @returns Un Observable con la lista de películas incluyendo sus géneros.
 */

  public loadMoviesWithGenres(): Observable<MovieResponse[]> {
    if (!this._moviesWithGenres$) {
      this._moviesWithGenres$ = forkJoin({
        movies: this.getMovies(),
        genres: this.getGenres(),
      }).pipe(
        finalize(() => { /* loading done */ }),
        map(({ movies, genres }) =>
          (movies ?? []).map((movie) => ({
            ...movie,
            isFavorite: false,
            genreNames: (genres ?? [])
              .filter((genre) => movie.genre_ids?.includes(genre.id))
              .map((genre) => genre.name),
          }))
        ),
        catchError((error) => {
          this._moviesWithGenres$ = null;
          this._messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: error?.message ?? 'Error al cargar películas',
            life: 3000,
          });
          return throwError(() => error);
        }),
        shareReplay(1)
      );
    }

    return this._moviesWithGenres$;
  }



  public getMovies(): Observable<MovieResponse[]> {
    return this.getMoviesByPage(5);
  }


/**
 * Obtiene las películas con mejor calificación a partir de varias páginas.
 *
 * @param totalPages Recibe el número total de páginas que se consultarán.
 * @returns Devuelve un Observable con las 20 películas con mejor calificación.
 */
  private getMoviesByPage(totalPages: number): Observable<MovieResponse[]> {
    const requests = this.buildTopRatedMovieRequests(totalPages);

    return forkJoin(requests).pipe(
      map((moviesByPage) =>
        moviesByPage
          .flat()
          .sort((movieA, movieB) => movieB.vote_average - movieA.vote_average)
          .slice(0, this.numberResults())
      )
    );
  }


/**
 * Obtiene las películas con mejor calificación a partir de varias páginas.
 *
 * @param totalPages Recibe el número total de páginas que se consultarán.
 * @returns Devuelve un Observable con las peliculas mas top.
 */
  private buildTopRatedMovieRequests(totalPages: number): Observable<MovieResponse[]>[] {
    return Array.from({ length: totalPages }, (_, index) => {
      const page = index + 1;

      return this._http
        .get<MovieModelResponse>(`${this._baseUrl}/movie/top_rated?page=${page}`, {
          headers: this._headers,
        })
        .pipe(
          map((response) => response.results ?? [])
        );
    });
  }

  /**
 * Obtiene los generos de las movies.
 *
 * @returns Devuelve un Observable con todos los generos de las movies.
 */
  private getGenres(): Observable<GenreModel[]> {
    const url = `${this._baseUrl}/genre/movie/list`;

    return this._http
      .get<{ genres: GenreModel[] }>(url, {
        headers: this._headers,
      })
      .pipe(
        map((response) => response.genres),
        catchError((error) => {
          console.error('Error al obtener géneros', error);
          return throwError(() => error);
        }),
      );
  }
}
