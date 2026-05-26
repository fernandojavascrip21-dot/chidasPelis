import { Component, effect, inject, input, output } from '@angular/core';
import { SafeResourceUrl, DomSanitizer } from '@angular/platform-browser';
import { MovieDetailService } from '@services/movie-detail.service';
import { MovieService } from '@services/movie.service';
import { finalize } from 'rxjs';

@Component({
  selector: 'app-movie-trailer-popup',
  templateUrl: './app-movie-trailer-popup.component.html',
  styleUrl: './app-movie-trailer-popup.component.css',
})
export class AppMovieTrailerPopupComponent {
  private readonly movieTrailerService = inject(MovieDetailService);
  private readonly movieService = inject(MovieService);
  private readonly sanitizer = inject(DomSanitizer);

  public visible = input<boolean>(false);
  public visibleChange = output<boolean>();
  public isLoading=false;


  public videoUrl: SafeResourceUrl | null = null;

  constructor() {
    effect(() => {
      const isVisible = this.visible();
      const id = this.movieService.movieId();

      if (!isVisible) return;

      if (!id) {
        console.error('movieId inválido:', id);
        return;
      }

      this.loadTrailer(id);
    });
  }

  private loadTrailer(id: number): void {
    this.videoUrl = null;
    this.isLoading=true

    this.movieTrailerService.getMovieTrailers(id)
    .pipe( finalize(() => this.isLoading=false))
    .subscribe({
      next: (response) => {
        const trailer = response.results.find(
          item => item.site === 'YouTube' && item.type === 'Trailer'
        );

        if (!trailer) {
          this.videoUrl = null;
          return;
        }

        this.videoUrl = this.sanitizer.bypassSecurityTrustResourceUrl(
          trailer.youtubeEmbedUrl
        );
      },
      error: (error) => {
        console.error('Error loading trailer', error);
        this.videoUrl = null;
      }
    });
  }

  close(): void {
    this.visibleChange.emit(false);
    this.videoUrl = null;
  }
}
