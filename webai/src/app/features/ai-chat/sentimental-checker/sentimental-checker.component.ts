import { Component, inject, OnInit, model } from '@angular/core';
import { AiService } from '../../../../services/ai.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-sentimental-checker',
  templateUrl: 'sentimental-checker.component.html',
  standalone: true,
  imports: [FormsModule],
})
export class SentimentCheckerComponent implements OnInit {
  aiService = inject(AiService);
  text = model('');
  textInput: string = '';
  result: any;
  isLoaded: boolean = false;

  async ngOnInit(): Promise<void> {
    // Carrega a pipeline na inicialização do componente.
    await this.aiService.loadSentimentPipeline();
    this.isLoaded = true;
  }
  
  // Executa a análise de sentimento a cada mudança no texto
  async onInputChange(): Promise<void> {
    if (this.textInput.length > 5) {
      this.result = await this.aiService.analyzeSentiment(this.textInput);
    } else {
      this.result = null;
    }
  }
}