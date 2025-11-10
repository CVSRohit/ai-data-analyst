import { AIClient } from './AIClient';
import { DataFile, AnalysisRequest, AnalysisResult, Visualization } from '../types';
import { DataLoader } from './DataLoader';

export class DataAnalyzer {
  private aiClient: AIClient;
  private dataLoader: DataLoader;

  constructor(aiClient: AIClient) {
    this.aiClient = aiClient;
    this.dataLoader = new DataLoader();
  }

  async analyzeData(request: AnalysisRequest): Promise<AnalysisResult> {
    const systemPrompt = this.buildSystemPrompt();
    const userPrompt = this.buildUserPrompt(request);

    const response = await this.aiClient.analyze(userPrompt, systemPrompt);

    // Parse the response and extract components
    return this.parseAnalysisResponse(response, request.data);
  }

  async streamAnalysis(
    request: AnalysisRequest,
    onChunk?: (chunk: string) => void
  ): Promise<AnalysisResult> {
    const systemPrompt = this.buildSystemPrompt();
    const userPrompt = this.buildUserPrompt(request);

    const response = await this.aiClient.streamAnalysis(userPrompt, systemPrompt, onChunk);

    return this.parseAnalysisResponse(response, request.data);
  }

  private buildSystemPrompt(): string {
    return `You are an expert data analyst with deep knowledge of statistics, data science, and data visualization. Your role is to:

1. Analyze datasets and provide clear, actionable insights
2. Identify patterns, trends, and anomalies in data
3. Suggest appropriate statistical tests and analyses
4. Recommend visualizations that best represent the data
5. Provide code snippets when helpful (Python/R/SQL)
6. Explain complex concepts in simple terms

When analyzing data:
- Always start with descriptive statistics
- Look for correlations and relationships
- Identify outliers and data quality issues
- Suggest next steps for deeper analysis
- Be specific with numbers and percentages

When recommending visualizations:
- Choose the most appropriate chart type for the data
- Specify which columns to use for x-axis, y-axis, etc.
- Suggest color schemes and labels

Format your response in clear sections:
1. SUMMARY: Brief overview of findings
2. DETAILED ANALYSIS: In-depth analysis with statistics
3. VISUALIZATIONS: Recommended charts (specify type, columns, title)
4. RECOMMENDATIONS: Next steps and suggestions
5. CODE: Any helpful code snippets (optional)

Be concise but thorough. Use markdown formatting for clarity.`;
  }

  private buildUserPrompt(request: AnalysisRequest): string {
    const { data, query, context } = request;

    const dataSummary = this.dataLoader.getDataSummary(data);
    const columnStats = this.dataLoader.getColumnStats(data);

    let prompt = `I have a dataset with the following characteristics:\n\n${dataSummary}\n\n`;
    prompt += `Column Statistics:\n${JSON.stringify(columnStats, null, 2)}\n\n`;

    if (context && context.length > 0) {
      prompt += `Previous conversation context:\n${context.join('\n')}\n\n`;
    }

    prompt += `User Question: ${query}\n\n`;
    prompt += `Please provide a comprehensive analysis addressing the user's question.`;

    return prompt;
  }

  private parseAnalysisResponse(response: string, dataFile: DataFile): AnalysisResult {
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
    const vizMatches = response.matchAll(/(?:bar chart|line chart|scatter plot|pie chart|histogram|table).*?(?:for|showing|of)\s+([^\n.]+)/gi);

    for (const match of vizMatches) {
      const vizText = match[0].toLowerCase();
      let type: Visualization['type'] = 'bar';

      if (vizText.includes('line')) type = 'line';
      else if (vizText.includes('scatter')) type = 'scatter';
      else if (vizText.includes('pie')) type = 'pie';
      else if (vizText.includes('histogram')) type = 'histogram';
      else if (vizText.includes('table')) type = 'table';

      result.visualizations?.push({
        type,
        title: match[1].trim(),
        data: null // Will be populated by visualization engine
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

  async generateQuickStats(dataFile: DataFile): Promise<string> {
    const stats = this.dataLoader.getColumnStats(dataFile);
    const summary = this.dataLoader.getDataSummary(dataFile);

    return `${summary}\n\nDetailed Statistics:\n${JSON.stringify(stats, null, 2)}`;
  }
}
