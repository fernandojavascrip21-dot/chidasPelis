import {
  Component,
  inject,
  input,
  OnInit,
  output,
  ViewChild,
} from '@angular/core';
import { MovieDetailService } from '@services/movie-detail.service';
import { MovieDetailModel } from '@models/movie-detail.models';
import { MessageService } from 'primeng/api';
import { MovieService } from '@services/movie.service';
import { MovieCardDetailComponent } from '../movie-card-detail/movie-card-detail.component';

@Component({
  selector: 'app-movie-detail-popup',
  templateUrl: './app-movie-detail-popup.component.html',
  styleUrl: './app-movie-detail-popup.component.css',
})
export class AppMovieDetailPopupComponent  {
  public visible = input<boolean>(false);
  public visibleChange = output<boolean>();
}
