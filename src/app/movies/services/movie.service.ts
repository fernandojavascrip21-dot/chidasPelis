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

  private getMoviesByPage(totalPages: number): Observable<MovieResponse[]> {
    const requests = this.buildTopRatedMovieRequests(totalPages);

    return forkJoin(requests).pipe(
      map((moviesByPage) =>
        moviesByPage
          .flat()
          .sort((movieA, movieB) => movieB.vote_average - movieA.vote_average)
          .slice(0, 20)
      )
    );
  }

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
