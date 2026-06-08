import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppMovieCarauselImgComponent } from './app-movie-carausel-img/app-movie-carausel-img.component';
import { NgPrimeModule } from '../ngPrimeComponents/ng-prime.module';




@NgModule({
  declarations: [AppMovieCarauselImgComponent],
  imports: [
    CommonModule,
    NgPrimeModule
  ],
  exports:[AppMovieCarauselImgComponent]
})
export class SharedModule { }
