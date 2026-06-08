import { Component } from '@angular/core';

@Component({
  selector: 'app-movie-ai-assistant',
  templateUrl: './app-movie-ai-assistant.component.html',
  styleUrl: './app-movie-ai-assistant.component.css'
})
export class AppMovieAiAssistantComponent {
  public visible = false;
  public message = '';

  public sendMessage(): void {
    if (!this.message.trim()) return;

    console.log('Mensaje enviado:', this.message);

    this.message = '';
  }
}
