import { AIClient } from './AIClient';
import { MultiFileData, MultiFileLoader } from './MultiFileLoader';
import { AnalysisResult } from '../types';

export class MultiFileAnalyzer {
  private aiClient: AIClient;
  private multiFileLoader: MultiFileLoader;

  constructor(aiClient: AIClient) {
    this.aiClient = aiClient;
    this.multiFileLoader = new MultiFileLoader();
  }

  async analyzeMultipleFiles(
    multiFileData: MultiFileData,
    query: string
  ): Promise<AnalysisResult> {
    const systemPrompt = this.buildMultiFileSystemPrompt();
    const userPrompt = this.buildMultiFileUserPrompt(multiFileData, query);

    const response = await this.aiClient.analyze(userPrompt, systemPrompt);

    return this.parseAnalysisResponse(response);
  }

  async streamMultiFileAnalysis(
    multiFileData: MultiFileData,
    query: string,
    onChunk?: (chunk: string) => void
  ): Promise<AnalysisResult> {
    const systemPrompt = this.buildMultiFileSystemPrompt();
    const userPrompt = this.buildMultiFileUserPrompt(multiFileData, query);

    const response = await this.aiClient.streamAnalysis(userPrompt, systemPrompt, onChunk);

    return this.parseAnalysisResponse(response);
  }

  private buildMultiFileSystemPrompt(): string {
    return `You are an expert data analyst specializing in multi-dataset analysis. Your role is to:

1. Analyze multiple datasets comprehensively
2. Identify patterns and relationships across different files
3. Find commonalities and differences between datasets
4. Suggest data integration strategies when applicable
5. Provide insights that span across multiple data sources
6. Recommend visualizations for multi-dataset comparisons
7. Identify potential data quality issues across files

When analyzing multiple files:
- Compare data structures and schemas
- Look for common identifiers or join keys
- Identify trends that appear across datasets
- Note any inconsistencies or data quality issues
- Suggest how files could be combined or compared
- Provide specific, actionable insights

Format your response in clear sections:
1. OVERVIEW: High-level summary of all datasets
2. INDIVIDUAL FILE INSIGHTS: Key findings from each file
3. CROSS-FILE ANALYSIS: Patterns and relationships across files
4. DATA INTEGRATION: Suggestions for combining or comparing data
5. RECOMMENDATIONS: Next steps and suggestions
6. VISUALIZATIONS: Recommended charts for multi-file analysis

Be specific with file names, column names, and numbers.`;
  }

  private buildMultiFileUserPrompt(multiFileData: MultiFileData, query: string): string {
    const combinedData = this.multiFileLoader.combineDataForAnalysis(multiFileData);

    let prompt = `I have ${multiFileData.totalFiles} data files in the directory:\n\n`;
    prompt += `${combinedData}\n\n`;
    prompt += `User Question: ${query}\n\n`;
    prompt += `Please provide a comprehensive multi-file analysis addressing the user's question.`;

    return prompt;
  }

  private parseAnalysisResponse(response: string): AnalysisResult {
    const result: AnalysisResult = {
      analysis: response,
      visualizations: [],
      recommendations: []
    };

    // Extract code blocks if present
    const codeMatch = response.match(/```(?:python|r|sql)?\n([\s\S]*?)```/);
    if (codeMatch) {
      result.code = codeMatch[1].trim();
    }

    // Extract visualization recommendations
    const vizMatches = response.matchAll(/(?:bar chart|line chart|scatter plot|pie chart|histogram|table|heatmap|comparison chart).*?(?:for|showing|of|between)\s+([^\n.]+)/gi);

    for (const match of vizMatches) {
      const vizText = match[0].toLowerCase();
      let type: any = 'bar';

      if (vizText.includes('line')) type = 'line';
      else if (vizText.includes('scatter')) type = 'scatter';
      else if (vizText.includes('pie')) type = 'pie';
      else if (vizText.includes('histogram')) type = 'histogram';
      else if (vizText.includes('table')) type = 'table';

      result.visualizations?.push({
        type,
        title: match[1].trim(),
        data: null
      });
    }

    // Extract recommendations
    const recSection = response.match(/(?:RECOMMENDATIONS?|NEXT STEPS?)[:\s]+([\s\S]*?)(?=\n#{1,3}|\n\n[A-Z]{4,}|$)/i);
    if (recSection) {
      const recommendations = recSection[1]
        .split(/\n[-*]\s+/)
        .map(r => r.trim())
        .filter(r => r.length > 10);
      result.recommendations = recommendations;
    }

    return result;
  }
}
