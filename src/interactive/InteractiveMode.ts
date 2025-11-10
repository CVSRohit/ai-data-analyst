import inquirer from 'inquirer';
import chalk from 'chalk';
import ora from 'ora';
import { Config, DataFile } from '../types';
import { AIClient } from '../core/AIClient';
import { DataAnalyzer } from '../core/DataAnalyzer';
import { Visualizer } from '../visualization/Visualizer';
import { DataLoader } from '../core/DataLoader';

export class InteractiveMode {
  private config: Config;
  private dataFile: DataFile;
  private aiClient: AIClient;
  private analyzer: DataAnalyzer;
  private visualizer: Visualizer;
  private dataLoader: DataLoader;
  private conversationHistory: string[] = [];

  constructor(config: Config, dataFile: DataFile) {
    this.config = config;
    this.dataFile = dataFile;
    this.aiClient = new AIClient(config);
    this.analyzer = new DataAnalyzer(this.aiClient);
    this.visualizer = new Visualizer();
    this.dataLoader = new DataLoader();
  }

  async start() {
    console.log(chalk.bold.cyan('\n🔬 Interactive Data Analysis Mode\n'));
    console.log(chalk.gray(`File: ${this.dataFile.path}`));
    console.log(chalk.gray(`Rows: ${this.dataFile.rowCount} | Columns: ${this.dataFile.columns.length}`));
    console.log(chalk.gray(`Model: ${this.config.model}\n`));

    console.log(chalk.yellow('Available commands:'));
    console.log(chalk.gray('  - Type your question to analyze the data'));
    console.log(chalk.gray('  - /stats - Show statistical summary'));
    console.log(chalk.gray('  - /viz [type] - Generate visualization'));
    console.log(chalk.gray('  - /table - Show data table'));
    console.log(chalk.gray('  - /columns - List all columns'));
    console.log(chalk.gray('  - /history - Show conversation history'));
    console.log(chalk.gray('  - /clear - Clear conversation history'));
    console.log(chalk.gray('  - /help - Show this help message'));
    console.log(chalk.gray('  - /exit - Exit interactive mode\n'));

    await this.interactiveLoop();
  }

  private async interactiveLoop() {
    while (true) {
      const { input } = await inquirer.prompt([
        {
          type: 'input',
          name: 'input',
          message: chalk.cyan('You:'),
          prefix: ''
        }
      ]);

      const trimmedInput = input.trim();

      if (!trimmedInput) {
        continue;
      }

      // Handle commands
      if (trimmedInput.startsWith('/')) {
        const command = trimmedInput.toLowerCase();

        if (command === '/exit' || command === '/quit') {
          console.log(chalk.yellow('\n👋 Goodbye!\n'));
          break;
        } else if (command === '/help') {
          this.showHelp();
          continue;
        } else if (command === '/stats') {
          await this.showStats();
          continue;
        } else if (command.startsWith('/viz')) {
          await this.handleVisualization(command);
          continue;
        } else if (command === '/table') {
          this.showTable();
          continue;
        } else if (command === '/columns') {
          this.showColumns();
          continue;
        } else if (command === '/history') {
          this.showHistory();
          continue;
        } else if (command === '/clear') {
          this.clearHistory();
          continue;
        } else {
          console.log(chalk.red(`Unknown command: ${command}. Type /help for available commands.\n`));
          continue;
        }
      }

      // Handle analysis query
      await this.handleAnalysisQuery(trimmedInput);
    }
  }

  private async handleAnalysisQuery(query: string) {
    const spinner = ora('Analyzing...').start();

    try {
      // Add query to history
      this.conversationHistory.push(`User: ${query}`);

      // Perform analysis with context
      process.stdout.write('\n' + chalk.bold.green('AI: '));
      spinner.stop();

      let responseText = '';

      const result = await this.analyzer.streamAnalysis(
        {
          data: this.dataFile,
          query,
          context: this.conversationHistory.slice(-6) // Keep last 3 exchanges
        },
        (chunk) => {
          process.stdout.write(chunk);
          responseText += chunk;
        }
      );

      process.stdout.write('\n\n');

      // Add response to history
      this.conversationHistory.push(`AI: ${responseText}`);

      // Show visualizations if any
      if (result.visualizations && result.visualizations.length > 0) {
        console.log(chalk.cyan('📈 Suggested Visualizations:\n'));
        result.visualizations.forEach((viz, index) => {
          console.log(chalk.gray(`${index + 1}. ${viz.type.toUpperCase()} - ${viz.title}`));
        });
        console.log(chalk.gray('\nUse /viz [type] to generate a visualization\n'));
      }

      // Show code if available
      if (result.code) {
        console.log(chalk.yellow('💻 Code Snippet:\n'));
        console.log(chalk.gray('```'));
        console.log(result.code);
        console.log(chalk.gray('```\n'));
      }

    } catch (error: any) {
      spinner.fail(chalk.red('Error: ' + error.message));
    }
  }

  private async showStats() {
    console.log(chalk.cyan('\n📊 Statistical Summary\n'));
    const stats = this.dataLoader.getColumnStats(this.dataFile);
    console.log(this.visualizer.renderSummaryStats(stats));
  }

  private async handleVisualization(command: string) {
    const parts = command.split(' ');
    const type = parts[1] || 'table';

    const validTypes = ['table', 'bar', 'line', 'histogram'];
    if (!validTypes.includes(type)) {
      console.log(chalk.red(`Invalid visualization type. Valid types: ${validTypes.join(', ')}\n`));
      return;
    }

    // For bar/line charts, ask for columns
    let xColumn, yColumn;

    if (type === 'bar' || type === 'line') {
      const numericColumns = this.dataFile.columns.filter(col =>
        this.dataFile.data.some(row => typeof row[col] === 'number')
      );

      if (numericColumns.length === 0) {
        console.log(chalk.red('No numeric columns found in the dataset\n'));
        return;
      }

      const answers = await inquirer.prompt([
        {
          type: 'list',
          name: 'yColumn',
          message: 'Select Y-axis column (numeric):',
          choices: numericColumns
        },
        {
          type: 'list',
          name: 'xColumn',
          message: 'Select X-axis column:',
          choices: this.dataFile.columns
        }
      ]);

      xColumn = answers.xColumn;
      yColumn = answers.yColumn;
    }

    const viz = {
      type: type as any,
      title: `${type.charAt(0).toUpperCase() + type.slice(1)} Chart`,
      data: null,
      config: {
        xColumn,
        yColumn,
        limit: 20
      }
    };

    console.log(this.visualizer.renderVisualization(viz, this.dataFile));
  }

  private showTable() {
    console.log(this.visualizer.renderVisualization(
      { type: 'table', title: 'Data Preview', data: null, config: { limit: 15 } },
      this.dataFile
    ));
  }

  private showColumns() {
    console.log(chalk.cyan('\n📋 Dataset Columns:\n'));
    this.dataFile.columns.forEach((col, index) => {
      const sampleValue = this.dataFile.data[0]?.[col];
      const type = typeof sampleValue;
      console.log(`  ${chalk.gray((index + 1).toString().padStart(2))}. ${chalk.white(col)} ${chalk.gray(`(${type})`)}`);
    });
    console.log();
  }

  private showHistory() {
    if (this.conversationHistory.length === 0) {
      console.log(chalk.gray('\nNo conversation history yet.\n'));
      return;
    }

    console.log(chalk.cyan('\n📜 Conversation History:\n'));
    this.conversationHistory.forEach((entry, index) => {
      if (entry.startsWith('User:')) {
        console.log(chalk.blue(entry));
      } else {
        console.log(chalk.green(entry.substring(0, 200) + (entry.length > 200 ? '...' : '')));
      }
      if (index < this.conversationHistory.length - 1) {
        console.log();
      }
    });
    console.log();
  }

  private clearHistory() {
    this.conversationHistory = [];
    console.log(chalk.green('\n✓ Conversation history cleared\n'));
  }

  private showHelp() {
    console.log(chalk.yellow('\n📖 Available Commands:\n'));
    console.log(chalk.gray('  /stats       - Show statistical summary of the dataset'));
    console.log(chalk.gray('  /viz [type]  - Generate visualization (table, bar, line, histogram)'));
    console.log(chalk.gray('  /table       - Show data table preview'));
    console.log(chalk.gray('  /columns     - List all columns with data types'));
    console.log(chalk.gray('  /history     - Show conversation history'));
    console.log(chalk.gray('  /clear       - Clear conversation history'));
    console.log(chalk.gray('  /help        - Show this help message'));
    console.log(chalk.gray('  /exit        - Exit interactive mode\n'));
  }
}
