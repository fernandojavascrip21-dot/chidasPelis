import { Component, inject } from '@angular/core';
import { moviesOption } from '@app/constants/optionMovies';
import { MovieResponse } from '@app/models/movie-models-response';
import { MovieService } from '@app/movies/services/movie.service';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-movie-card-actions',
  templateUrl: './movie-card-actions.component.html',
  styleUrl: './movie-card-actions.component.css',
})
export class MovieCardActionsComponent {
  public moviList: MovieResponse[] = [];
  public responsiveOption = moviesOption.responseOption;
  public isPopupVisible: boolean = false;
  public movieId!: string;

  private _movieService = inject(MovieService);
  private _messageService = inject(MessageService);

  ngOnInit(): void {
    if (this.moviList.length > 0) return;
    this.loadMoviesWithGenres();
  }

  public loadMoviesWithGenres(): void {
    this._movieService.numberResults.set(40);
    this._movieService.loadMoviesWithGenres().subscribe({
      next: (movies) => {
        this.moviList = movies?.filter((m)=>m.genreNames?.includes('Action')) || [];
      },
      error: (error) => {
        this._messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: error?.message,
          life: 3000,
        });
      },
    });
  }
}
