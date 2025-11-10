import axios, { AxiosInstance } from 'axios';
import Anthropic from '@anthropic-ai/sdk';
import { Config } from '../types';

export class AIClient {
  private config: Config;
  private axiosClient?: AxiosInstance;
  private anthropicClient?: Anthropic;

  constructor(config: Config) {
    this.config = config;

    if (config.provider === 'openrouter') {
      this.axiosClient = axios.create({
        baseURL: process.env.OPENROUTER_API_URL || 'https://openrouter.ai/api/v1',
        headers: {
          'Authorization': `Bearer ${config.apiKey}`,
          'HTTP-Referer': 'https://github.com/yourusername/ai-data-analyst',
          'X-Title': 'AI Data Analyst CLI',
          'Content-Type': 'application/json'
        }
      });
    } else if (config.provider === 'anthropic') {
      this.anthropicClient = new Anthropic({
        apiKey: config.apiKey
      });
    }
  }

  async analyze(prompt: string, systemPrompt?: string): Promise<string> {
    if (this.config.provider === 'openrouter') {
      return this.analyzeWithOpenRouter(prompt, systemPrompt);
    } else {
      return this.analyzeWithAnthropic(prompt, systemPrompt);
    }
  }

  private async analyzeWithOpenRouter(prompt: string, systemPrompt?: string): Promise<string> {
    if (!this.axiosClient) {
      throw new Error('OpenRouter client not initialized');
    }

    try {
      const messages: any[] = [];

      if (systemPrompt) {
        messages.push({
          role: 'system',
          content: systemPrompt
        });
      }

      messages.push({
        role: 'user',
        content: prompt
      });

      const response = await this.axiosClient.post('/chat/completions', {
        model: this.config.model,
        messages,
        max_tokens: this.config.maxTokens,
        temperature: this.config.temperature
      });

      return response.data.choices[0].message.content;
    } catch (error: any) {
      if (error.response) {
        throw new Error(`OpenRouter API Error: ${error.response.data.error?.message || error.message}`);
      }
      throw error;
    }
  }

  private async analyzeWithAnthropic(prompt: string, systemPrompt?: string): Promise<string> {
    if (!this.anthropicClient) {
      throw new Error('Anthropic client not initialized');
    }

    try {
      const response = await this.anthropicClient.messages.create({
        model: this.config.model,
        max_tokens: this.config.maxTokens,
        temperature: this.config.temperature,
        system: systemPrompt,
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ]
      });

      const content = response.content[0];
      if (content.type === 'text') {
        return content.text;
      }

      throw new Error('Unexpected response format from Anthropic API');
    } catch (error: any) {
      throw new Error(`Anthropic API Error: ${error.message}`);
    }
  }

  async streamAnalysis(
    prompt: string,
    systemPrompt?: string,
    onChunk?: (chunk: string) => void
  ): Promise<string> {
    if (this.config.provider === 'anthropic' && this.anthropicClient) {
      return this.streamWithAnthropic(prompt, systemPrompt, onChunk);
    }

    // Fallback to non-streaming for OpenRouter
    const result = await this.analyze(prompt, systemPrompt);
    if (onChunk) {
      onChunk(result);
    }
    return result;
  }

  private async streamWithAnthropic(
    prompt: string,
    systemPrompt?: string,
    onChunk?: (chunk: string) => void
  ): Promise<string> {
    if (!this.anthropicClient) {
      throw new Error('Anthropic client not initialized');
    }

    let fullResponse = '';

    const stream = await this.anthropicClient.messages.stream({
      model: this.config.model,
      max_tokens: this.config.maxTokens,
      temperature: this.config.temperature,
      system: systemPrompt,
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ]
    });

    for await (const chunk of stream) {
      if (chunk.type === 'content_block_delta' && chunk.delta.type === 'text_delta') {
        const text = chunk.delta.text;
        fullResponse += text;
        if (onChunk) {
          onChunk(text);
        }
      }
    }

    return fullResponse;
  }
}
