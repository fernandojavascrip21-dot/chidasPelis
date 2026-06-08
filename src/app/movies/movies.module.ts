import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MoviesRoutingModule } from './movies-routing.module';
import { LayoutPageComponent } from './screens/layout-page/layout-page.component';
import { NgPrimeModule } from '../ngPrimeComponents/ng-prime.module';
import { CardComponent } from './components/app-movie-card/app-movie-card.component';
import { SharedModule } from '../shared/shared.module';
import { PosterPipe } from './pipes/poster.pipe';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { AppMovieDetailPopupComponent } from './components/app-movie-detail-popup/app-movie-detail-popup.component';
import { CardModule } from 'primeng/card';
import { ChipModule } from 'primeng/chip';
import { AvatarModule } from 'primeng/avatar';
import { DividerModule } from 'primeng/divider';
import { MovieCardDetailComponent } from './components/movie-card-detail/movie-card-detail.component';
import { ProgressSpinnerModule } from 'primeng/progressspinner';
import { AppMovieTrailerPopupComponent } from './components/app-movie-trailer-popup/app-movie-trailer-popup.component';
import { AppMovieCardLayoutComponent } from './components/app-movie-card-layout/app-movie-card-layout.component';
import { MovieCardActionsComponent } from './components/movie-card-actions/movie-card-actions.component';
import { MovieCardRomanceComponent } from './components/movie-card-romance/movie-card-romance.component';




@NgModule({
  declarations:[
    LayoutPageComponent,
    CardComponent,
    PosterPipe,
    AppMovieDetailPopupComponent,
    MovieCardDetailComponent,
    AppMovieTrailerPopupComponent,
    AppMovieCardLayoutComponent,
   MovieCardActionsComponent,
   MovieCardRomanceComponent
  ],
  imports: [
    CommonModule,
    MoviesRoutingModule,
    NgPrimeModule,
    SharedModule,
    DialogModule,
    ButtonModule,
    CardModule,
    ChipModule,
    AvatarModule,
    DividerModule,
    ProgressSpinnerModule
  ]
})
export class MoviesModule { }
