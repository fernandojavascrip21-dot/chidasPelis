import { Component, effect, inject, OnInit } from '@angular/core';
import { MovieDetailService } from '@services/movie-detail.service';
import { MovieDetailModel } from '@models/movie-detail.models';
import { MessageService } from 'primeng/api';
import { MovieService } from '@services/movie.service';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-movie-card-detail',
  templateUrl: './movie-card-detail.component.html',
  styleUrl: './movie-card-detail.component.css',
})
export class MovieCardDetailComponent {
  private _movieDetailService = inject(MovieDetailService);
  private _messageService = inject(MessageService);
  private _movieService = inject(MovieService);

  public isloading!:boolean;
  public visible=false;

  public movieDetail!: MovieDetailModel;
  constructor() {
    effect(() => {
      const id = this._movieService.movieId();

      if (id !== null) {
        this.getMovieDetail(id);
      }
    });
  }

  public addToFavorites(movie: MovieDetailModel): void {
    this._messageService.add({
      severity: 'success',
      summary: 'Favoritos',
      detail: `${movie.title} se agregó a favoritos`,
      life: 3000,
    });
  }

  public playTrailer(): void {
    this.visible=true
  }


  getMovieDetail(id: number): void {
  this.isloading=true;

  this._movieDetailService.getMovieDetail(id)
    .pipe(
      finalize(() => this.isloading=false)
    )
    .subscribe({
      next: (response) => {
        this.movieDetail = response;
      },
      error: (error) => {
        this._messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: error.error.status_message,
          life: 3000,
        });
      },
    });
}
}
