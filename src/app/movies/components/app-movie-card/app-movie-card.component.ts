import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { moviesOption } from '../../../constants/optionMovies';
import {
  MovieResponse,
} from '../../../models/movie-models-response';
import { MovieService } from '@services/movie.service';
import { MessageService } from 'primeng/api';
import { Carousel } from 'primeng/carousel';
import { AppMovieDetailPopupComponent } from '../app-movie-detail-popup/app-movie-detail-popup.component';


@Component({
  selector: 'app-card-movie',
  templateUrl: './app-movie-card.component.html',
  styleUrl: './app-movie-card.component.css',
})
export class CardComponent implements OnInit {
  @ViewChild('carousel') carousel!: Carousel;
  @ViewChild('popupDetail')popupDetail!:AppMovieDetailPopupComponent;

  public moviList: MovieResponse[] = [];
  public responsiveOption = moviesOption.responseOption;
  public isPopupVisible:boolean=false;
  public movieId!:string;

  private _movieService = inject(MovieService);
  private _messageService = inject(MessageService);


  ngOnInit(): void {
    if (this.moviList.length > 0) return;
    this.loadMoviesWithGenres();

  }

  public pauseCarousel(): void {
    this.carousel?.stopAutoplay();
  }

  public resumeCarousel(): void {
    this.carousel?.startAutoplay();
  }

  public loadMoviesWithGenres(): void {
    this._movieService.loadMoviesWithGenres().subscribe({
      next: (movies) => {
        this.moviList = movies;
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

  public showMovieDetail(id:number): void {
    this.isPopupVisible = true;
    this._movieService.setMovieId(id)
  }

  public toggleFavorite(movie: MovieResponse): void {
    movie.isFavorite = !movie.isFavorite;
  }
}
