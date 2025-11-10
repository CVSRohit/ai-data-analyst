export interface Config {
  apiKey: string;
  provider: 'openrouter' | 'anthropic';
  model: string;
  maxTokens: number;
  temperature: number;
}

export interface DataFile {
  path: string;
  type: 'csv' | 'json' | 'excel';
  data: any[];
  columns: string[];
  rowCount: number;
}

export interface AnalysisRequest {
  data: DataFile;
  query: string;
  context?: string[];
}

export interface AnalysisResult {
  analysis: string;
  code?: string;
  visualizations?: Visualization[];
  statistics?: Record<string, any>;
  recommendations?: string[];
}

export interface Visualization {
  type: 'bar' | 'line' | 'pie' | 'scatter' | 'histogram' | 'table';
  title: string;
  data: any;
  config?: Record<string, any>;
}

export interface ClaudeModel {
  id: string;
  name: string;
  description: string;
  provider: string;
  contextWindow: number;
}

export const CLAUDE_MODELS: ClaudeModel[] = [
  // Claude 4 Family (Latest - 2025)
  {
    id: 'anthropic/claude-sonnet-4.5',
    name: 'Claude Sonnet 4.5 (Latest)',
    description: 'Frontier model - Best for complex analysis & coding (Sep 2025)',
    provider: 'openrouter',
    contextWindow: 200000
  },
  {
    id: 'anthropic/claude-opus-4.1',
    name: 'Claude Opus 4.1',
    description: 'Advanced model for complex agentic tasks (Aug 2025)',
    provider: 'openrouter',
    contextWindow: 200000
  },
  {
    id: 'anthropic/claude-haiku-4.5',
    name: 'Claude Haiku 4.5',
    description: 'Fast & cost-effective - 4-5x faster than Sonnet (Oct 2025)',
    provider: 'openrouter',
    contextWindow: 200000
  },

  // Claude 3.5 Family
  {
    id: 'anthropic/claude-3.5-sonnet',
    name: 'Claude 3.5 Sonnet',
    description: 'Previous generation - Still powerful for complex analysis',
    provider: 'openrouter',
    contextWindow: 200000
  },
  {
    id: 'claude-3-5-sonnet-20241022',
    name: 'Claude 3.5 Sonnet (Direct API)',
    description: 'Direct Anthropic API access',
    provider: 'anthropic',
    contextWindow: 200000
  },

  // Claude 3 Family (Legacy)
  {
    id: 'anthropic/claude-3-opus',
    name: 'Claude 3 Opus',
    description: 'Legacy - Powerful for deep analytical tasks',
    provider: 'openrouter',
    contextWindow: 200000
  },
  {
    id: 'anthropic/claude-3-sonnet',
    name: 'Claude 3 Sonnet',
    description: 'Legacy - Balanced performance',
    provider: 'openrouter',
    contextWindow: 200000
  },
  {
    id: 'anthropic/claude-3-haiku',
    name: 'Claude 3 Haiku',
    description: 'Legacy - Fast and efficient',
    provider: 'openrouter',
    contextWindow: 200000
  }
];
