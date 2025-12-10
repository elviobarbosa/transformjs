import { Injectable } from '@angular/core';
import { pipeline, Pipeline } from '@huggingface/transformers';

@Injectable({
  providedIn: 'root'
})
export class AiService {
  private sentimentPipeline: Pipeline | null = null;
  public isLoading = false;

  constructor() { }

  /**
   * Inicializa a pipeline de análise de sentimento.
   * Geralmente, você chamará este método uma vez na inicialização da aplicação
   * ou em um momento estratégico para carregar o modelo.
   */
  async loadSentimentPipeline(): Promise<void> {
    if (this.sentimentPipeline) {
      return;
    }
    
    this.isLoading = true;
    try {
      // Cria a pipeline de "sentiment-analysis" (Análise de Sentimento).
      // O modelo será baixado na primeira vez que for chamado.
      this.sentimentPipeline = await pipeline(
        'sentiment-analysis', 
        'Xenova/distilbert-base-uncased-finetuned-sst-2-english' // Exemplo de modelo
      ) as unknown as Pipeline;
      console.log('Modelo de Análise de Sentimento carregado com sucesso!');
    } catch (error) {
      console.error('Erro ao carregar a pipeline:', error);
    } finally {
      this.isLoading = false;
    }
  }

  /**
   * Executa a análise de sentimento em um texto.
   * @param text O texto a ser analisado.
   * @returns O resultado da análise (rótulo e pontuação).
   */
  async analyzeSentiment(text: string): Promise<any> {
    if (!this.sentimentPipeline) {
      throw new Error('Pipeline não carregada. Chame loadSentimentPipeline() primeiro.');
    }
    
    // O método 'pipeline' é assíncrono e retorna um array de resultados.
    const result = await this.sentimentPipeline(text);
    return result[0]; // Retornamos o primeiro (e único) resultado neste caso.
  }
}