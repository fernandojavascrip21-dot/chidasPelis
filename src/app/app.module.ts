import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { MoviesModule } from './movies/movies.module';
import { CardComponent } from './movies/components/app-movie-card/app-movie-card.component';
import { AppMovieAiAssistantComponent } from './shared/app-movie-ai-assistant/app-movie-ai-assistant.component';

import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';

import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { ScrollPanelModule } from 'primeng/scrollpanel';
import { DialogModule } from 'primeng/dialog';

@NgModule({
  declarations: [
    AppComponent,
    AppMovieAiAssistantComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MoviesModule,
    BrowserAnimationsModule,
    HttpClientModule,
    FormsModule,

    ToastModule,
    CardModule,
    ButtonModule,
    InputTextModule,
    ScrollPanelModule,
    DialogModule
  ],
  providers: [MessageService],
  bootstrap: [AppComponent]
})
export class AppModule { }
