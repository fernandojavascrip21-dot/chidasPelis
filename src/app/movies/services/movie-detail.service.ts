import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, map, Observable, throwError } from 'rxjs';
import { environment } from '../../../environment/environment';
import { MovieDetailModel } from '../../models/movie-detail.models';
import { MovieTrailerResponse } from '../../models/movie-trailer.models';

@Injectable({
  providedIn: 'root',
})
export class MovieDetailService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.tmdb.baseUrl;

  private readonly headers = new HttpHeaders()
    .set('Authorization', `Bearer ${environment.tmdb.apiToken}`)
    .set('Accept', 'application/json');

  getMovieDetail(id: number): Observable<MovieDetailModel> {
    const url = `${this.baseUrl}/movie/${id}?append_to_response=credits`;

    return this.http.get<MovieDetailModel>(url, { headers: this.headers }).pipe(
      map((response) => new MovieDetailModel(response)),
      catchError((error) => throwError(() => error)),
    );
  }

  getMovieTrailers(movieId: number): Observable<MovieTrailerResponse> {
    const url = `${this.baseUrl}/movie/${movieId}/videos?language=en-US`;

    return this.http
      .get<MovieTrailerResponse>(url, { headers: this.headers })
      .pipe(
        map((response) => new MovieTrailerResponse(response)),
        catchError((error) => throwError(() => error)),
      );
  }
}
