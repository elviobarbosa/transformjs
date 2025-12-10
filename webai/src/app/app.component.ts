import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SentimentCheckerComponent } from "./features/ai-chat/sentimental-checker/sentimental-checker.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SentimentCheckerComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'webai';
}
