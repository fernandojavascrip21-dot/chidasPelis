import { Component, inject, input, OnInit, output, ViewChild, signal, effect } from '@angular/core';
import { MovieResponse } from '../../../models/movie-models-response';
import { moviesOption } from '../../../constants/optionMovies';
import { MessageService } from 'primeng/api';
import { Carousel } from 'primeng/carousel';
import { AppMovieDetailPopupComponent } from '../app-movie-detail-popup/app-movie-detail-popup.component';
import { MovieService } from '@services/movie.service';


@Component({
  selector: 'app-movie-card-layout',
  templateUrl: './app-movie-card-layout.component.html',
  styleUrls: ['./app-movie-card-layout.component.css'],
})
export class AppMovieCardLayoutComponent implements OnInit {
  @ViewChild('carousel') carousel!: Carousel;
  @ViewChild('popupDetail') popupDetail!: AppMovieDetailPopupComponent;

  public readonly movies = input<MovieResponse[]>([]);
  public readonly isCarousel = input<boolean>(true);
  public readonly title = input<string>('Movies');
  public readonly showIcon = input<boolean>(true);
  public readonly visible = input<boolean>(true);
  public readonly enableAutoplay = input<boolean>(true);
  public readonly autoplayInterval = input<number>(2200);
  public readonly visibleChange = output<boolean>();

  public readonly isPopupVisible = signal<boolean>(false);
  public readonly movieId = signal<number | null>(null);

  public readonly responsiveOption = moviesOption.responseOption;

  private readonly _messageService = inject(MessageService);
  private readonly _movieService = inject(MovieService);

  ngOnInit(): void {
    if (this.movies().length === 0) {
      console.warn('No movies provided to app-movie-card-layout');
    }

    // Effect para manejar cambios en enableAutoplay
    effect(() => {
      const isEnabled = this.enableAutoplay();
      if (this.carousel) {
        if (isEnabled) {
          setTimeout(() => this.carousel?.startAutoplay(), 100);
        } else {
          this.carousel?.stopAutoplay();
        }
      }
    });
  }

  public pauseCarousel(): void {
    if (this.isCarousel() && this.enableAutoplay()) {
      this.carousel?.stopAutoplay();
    }
  }

  public resumeCarousel(): void {
    if (this.isCarousel() && this.enableAutoplay()) {
      this.carousel?.startAutoplay();
    }
  }

  public showMovieDetail(id: number): void {
    this.isPopupVisible.set(true);
    this.movieId.set(id);
    this._movieService.setMovieId(id);
  }

  public toggleFavorite(movie: MovieResponse): void {
    movie.isFavorite = !movie.isFavorite;
  }
}
