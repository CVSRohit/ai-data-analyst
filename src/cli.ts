#!/usr/bin/env node

import { Command } from 'commander';
import chalk from 'chalk';
import figlet from 'figlet';
import inquirer from 'inquirer';
import ora from 'ora';
import boxen from 'boxen';
import dotenv from 'dotenv';
import { ConfigManager } from './config/ConfigManager';
import { AIClient } from './core/AIClient';
import { DataLoader } from './core/DataLoader';
import { DataAnalyzer } from './core/DataAnalyzer';
import { MultiFileLoader } from './core/MultiFileLoader';
import { MultiFileAnalyzer } from './core/MultiFileAnalyzer';
import { Visualizer } from './visualization/Visualizer';
import { CLAUDE_MODELS } from './types';
import { InteractiveMode } from './interactive/InteractiveMode';

dotenv.config();

const program = new Command();
const configManager = new ConfigManager();

// Display banner
function displayBanner() {
  console.log(
    chalk.cyan(
      figlet.textSync('AI Data Analyst', {
        font: 'Standard',
        horizontalLayout: 'default'
      })
    )
  );
  console.log(chalk.gray('Powered by Claude AI'));
  console.log(chalk.blue.bold('Built by BoVerse.io Team\n'));
}

// Setup command
program
  .command('setup')
  .description('Configure API credentials and settings')
  .action(async () => {
    displayBanner();

    const answers = await inquirer.prompt([
      {
        type: 'list',
        name: 'provider',
        message: 'Select API provider:',
        choices: [
          { name: 'OpenRouter (Recommended - supports all Claude models)', value: 'openrouter' },
          { name: 'Anthropic Direct API', value: 'anthropic' }
        ]
      },
      {
        type: 'password',
        name: 'apiKey',
        message: 'Enter your API key:',
        validate: (input) => input.length > 0 || 'API key is required'
      },
      {
        type: 'list',
        name: 'model',
        message: 'Select default Claude model:',
        choices: CLAUDE_MODELS.map(m => ({
          name: `${m.name} - ${m.description}`,
          value: m.id
        }))
      }
    ]);

    configManager.saveConfig({
      apiKey: answers.apiKey,
      provider: answers.provider,
      model: answers.model,
      maxTokens: 4096,
      temperature: 0.7
    });

    console.log(boxen(chalk.green('✓ Configuration saved successfully!'), {
      padding: 1,
      margin: 1,
      borderStyle: 'round',
      borderColor: 'green'
    }));

    console.log(chalk.gray(`Config stored at: ${require('os').homedir()}/.ai-data-analyst/config.json`));
  });

// Analyze command
program
  .command('analyze <file>')
  .description('Analyze a data file')
  .option('-q, --query <query>', 'Analysis query or question')
  .option('-m, --model <model>', 'Claude model to use')
  .option('-v, --visualize', 'Generate visualizations')
  .option('-s, --stats', 'Show statistical summary')
  .option('--stream', 'Stream the analysis output')
  .action(async (file, options) => {
    if (!configManager.isConfigured()) {
      console.error(chalk.red('Error: Not configured. Please run: ai-data-analyst setup'));
      process.exit(1);
    }

    const spinner = ora('Loading data file...').start();

    try {
      // Load data
      const dataLoader = new DataLoader();
      const dataFile = await dataLoader.loadFile(file);
      spinner.succeed(chalk.green(`Loaded ${dataFile.rowCount} rows, ${dataFile.columns.length} columns`));

      // Show stats if requested
      if (options.stats) {
        const visualizer = new Visualizer();
        const stats = dataLoader.getColumnStats(dataFile);
        console.log(visualizer.renderSummaryStats(stats));
      }

      // Create AI client
      const config = {
        ...configManager.getConfig(),
        apiKey: configManager.getApiKey()!,
        provider: configManager.getProvider(),
        model: options.model || configManager.getModel(),
        maxTokens: 4096,
        temperature: 0.7
      };

      const aiClient = new AIClient(config);
      const analyzer = new DataAnalyzer(aiClient);

      // Get query
      let query = options.query;
      if (!query) {
        const answer = await inquirer.prompt([
          {
            type: 'input',
            name: 'query',
            message: 'What would you like to know about this data?',
            default: 'Provide a comprehensive analysis of this dataset'
          }
        ]);
        query = answer.query;
      }

      console.log(chalk.cyan('\n📊 Analyzing data...\n'));

      // Perform analysis
      if (options.stream) {
        let analysisText = '';
        spinner.start('Streaming analysis...');

        process.stdout.write('\n');
        const result = await analyzer.streamAnalysis(
          { data: dataFile, query },
          (chunk) => {
            process.stdout.write(chunk);
            analysisText += chunk;
          }
        );
        process.stdout.write('\n\n');
        spinner.stop();

        // Show visualizations
        if (options.visualize && result.visualizations && result.visualizations.length > 0) {
          const visualizer = new Visualizer();
          console.log(chalk.cyan('\n📈 Visualizations:\n'));
          result.visualizations.forEach(viz => {
            console.log(visualizer.renderVisualization(viz, dataFile));
          });
        }
      } else {
        spinner.start('Analyzing...');
        const result = await analyzer.analyzeData({ data: dataFile, query });
        spinner.succeed('Analysis complete!');

        console.log('\n' + chalk.bold('Analysis Results:'));
        console.log(boxen(result.analysis, {
          padding: 1,
          margin: 1,
          borderStyle: 'round',
          borderColor: 'cyan'
        }));

        // Show code if available
        if (result.code) {
          console.log(chalk.yellow('\n💻 Code Snippet:\n'));
          console.log(chalk.gray('```'));
          console.log(result.code);
          console.log(chalk.gray('```\n'));
        }

        // Show visualizations
        if (options.visualize && result.visualizations && result.visualizations.length > 0) {
          const visualizer = new Visualizer();
          console.log(chalk.cyan('\n📈 Visualizations:\n'));
          result.visualizations.forEach(viz => {
            console.log(visualizer.renderVisualization(viz, dataFile));
          });
        }
      }

    } catch (error: any) {
      spinner.fail(chalk.red('Error: ' + error.message));
      process.exit(1);
    }
  });

// Interactive mode
program
  .command('interactive <file>')
  .alias('i')
  .description('Start interactive analysis session')
  .option('-m, --model <model>', 'Claude model to use')
  .action(async (file, options) => {
    if (!configManager.isConfigured()) {
      console.error(chalk.red('Error: Not configured. Please run: ai-data-analyst setup'));
      process.exit(1);
    }

    displayBanner();

    const spinner = ora('Starting interactive session...').start();

    try {
      const dataLoader = new DataLoader();
      const dataFile = await dataLoader.loadFile(file);
      spinner.succeed(chalk.green(`Loaded ${dataFile.rowCount} rows, ${dataFile.columns.length} columns`));

      const config = {
        ...configManager.getConfig(),
        apiKey: configManager.getApiKey()!,
        provider: configManager.getProvider(),
        model: options.model || configManager.getModel(),
        maxTokens: 4096,
        temperature: 0.7
      };

      const interactive = new InteractiveMode(config, dataFile);
      await interactive.start();

    } catch (error: any) {
      spinner.fail(chalk.red('Error: ' + error.message));
      process.exit(1);
    }
  });

// Models command
program
  .command('models')
  .description('List available Claude models')
  .action(() => {
    displayBanner();

    console.log(chalk.bold('Available Claude Models:\n'));

    CLAUDE_MODELS.forEach(model => {
      const isDefault = model.id === configManager.getModel();
      const prefix = isDefault ? chalk.green('★') : ' ';

      console.log(`${prefix} ${chalk.cyan(model.name)}`);
      console.log(`  ${chalk.gray('ID:')} ${model.id}`);
      console.log(`  ${chalk.gray('Description:')} ${model.description}`);
      console.log(`  ${chalk.gray('Context Window:')} ${model.contextWindow.toLocaleString()} tokens`);
      console.log();
    });

    console.log(chalk.gray('Use --model flag to specify a different model'));
  });

// Config command
program
  .command('config')
  .description('Show current configuration')
  .option('-c, --clear', 'Clear configuration')
  .action((options) => {
    if (options.clear) {
      configManager.clearConfig();
      console.log(chalk.green('✓ Configuration cleared'));
      return;
    }

    const config = configManager.getConfig();

    console.log(boxen(
      `${chalk.bold('Current Configuration:')}\n\n` +
      `Provider: ${chalk.cyan(config.provider || 'not set')}\n` +
      `Model: ${chalk.cyan(config.model || 'not set')}\n` +
      `API Key: ${config.apiKey ? chalk.green('configured') : chalk.red('not set')}\n` +
      `Max Tokens: ${chalk.cyan(config.maxTokens || 'default')}\n` +
      `Temperature: ${chalk.cyan(config.temperature || 'default')}`,
      {
        padding: 1,
        margin: 1,
        borderStyle: 'round',
        borderColor: 'blue'
      }
    ));
  });

// Visualize command
program
  .command('visualize <file>')
  .alias('viz')
  .description('Generate visualizations from data')
  .option('-t, --type <type>', 'Visualization type (table, bar, line, histogram)')
  .option('-x, --x-column <column>', 'X-axis column')
  .option('-y, --y-column <column>', 'Y-axis column')
  .option('--limit <number>', 'Limit number of rows', '20')
  .action(async (file, options) => {
    const spinner = ora('Loading data...').start();

    try {
      const dataLoader = new DataLoader();
      const dataFile = await dataLoader.loadFile(file);
      spinner.succeed();

      const visualizer = new Visualizer();

      if (options.type) {
        const viz = {
          type: options.type,
          title: `${options.type.charAt(0).toUpperCase() + options.type.slice(1)} Chart`,
          data: null,
          config: {
            xColumn: options.xColumn,
            yColumn: options.yColumn,
            limit: parseInt(options.limit)
          }
        };

        console.log(visualizer.renderVisualization(viz, dataFile));
      } else {
        // Show table by default
        console.log(visualizer.renderTable(dataFile, { limit: parseInt(options.limit) }));

        // Show stats
        const stats = dataLoader.getColumnStats(dataFile);
        console.log(visualizer.renderSummaryStats(stats));
      }

    } catch (error: any) {
      spinner.fail(chalk.red('Error: ' + error.message));
      process.exit(1);
    }
  });

// Multi-file analysis command
program
  .command('analyze-folder [directory]')
  .alias('mf')
  .description('Analyze multiple data files in a directory')
  .option('-m, --model <model>', 'Claude model to use')
  .option('--stream', 'Stream the analysis output')
  .action(async (directory, options) => {
    if (!configManager.isConfigured()) {
      console.error(chalk.red('Error: Not configured. Please run: ai-data-analyst setup'));
      process.exit(1);
    }

    displayBanner();

    const targetDir = directory || process.cwd();
    const spinner = ora('Scanning directory for data files...').start();

    try {
      // Load all files in directory
      const multiFileLoader = new MultiFileLoader();
      const multiFileData = await multiFileLoader.loadDirectory(targetDir);

      spinner.succeed(chalk.green(`Found ${multiFileData.totalFiles} data files with ${multiFileData.totalRows.toLocaleString()} total rows`));

      // Display files summary
      console.log(chalk.cyan('\n📂 Files Found:\n'));
      multiFileData.files.forEach((file, index) => {
        const fileName = require('path').basename(file.path);
        console.log(chalk.white(`  ${index + 1}. ${fileName}`));
        console.log(chalk.gray(`     ${file.type.toUpperCase()} | ${file.rowCount} rows | ${file.columns.length} columns`));
      });

      // Show common columns
      const commonColumns = multiFileLoader.getCommonColumns(multiFileData.files);
      if (commonColumns.length > 0) {
        console.log(chalk.cyan('\n🔗 Common Columns:'));
        console.log(chalk.gray(`   ${commonColumns.join(', ')}`));
      }

      console.log(chalk.cyan('\n📊 Combined Summary:\n'));
      console.log(multiFileLoader.getCombinedDataSummary(multiFileData));

      // Ask user what they want to do
      const { userQuery } = await inquirer.prompt([
        {
          type: 'input',
          name: 'userQuery',
          message: chalk.cyan('What would you like to know about these datasets?'),
          default: 'Analyze all files and find patterns, relationships, and insights across the datasets'
        }
      ]);

      // Create AI client
      const config = {
        ...configManager.getConfig(),
        apiKey: configManager.getApiKey()!,
        provider: configManager.getProvider(),
        model: options.model || configManager.getModel(),
        maxTokens: 4096,
        temperature: 0.7
      };

      const aiClient = new AIClient(config);
      const multiAnalyzer = new MultiFileAnalyzer(aiClient);

      console.log(chalk.cyan('\n🔍 Analyzing multiple datasets...\n'));

      // Perform analysis
      if (options.stream) {
        process.stdout.write('\n');
        const result = await multiAnalyzer.streamMultiFileAnalysis(
          multiFileData,
          userQuery,
          (chunk) => {
            process.stdout.write(chunk);
          }
        );
        process.stdout.write('\n\n');
      } else {
        spinner.start('Analyzing...');
        const result = await multiAnalyzer.analyzeMultipleFiles(multiFileData, userQuery);
        spinner.succeed('Analysis complete!');

        console.log('\n' + chalk.bold('Multi-File Analysis Results:'));
        console.log(boxen(result.analysis, {
          padding: 1,
          margin: 1,
          borderStyle: 'round',
          borderColor: 'cyan'
        }));

        // Show code if available
        if (result.code) {
          console.log(chalk.yellow('\n💻 Code Snippet:\n'));
          console.log(chalk.gray('```'));
          console.log(result.code);
          console.log(chalk.gray('```\n'));
        }

        // Show recommendations
        if (result.recommendations && result.recommendations.length > 0) {
          console.log(chalk.green('\n💡 Recommendations:\n'));
          result.recommendations.forEach((rec, i) => {
            console.log(chalk.white(`  ${i + 1}. ${rec}`));
          });
          console.log();
        }
      }

    } catch (error: any) {
      spinner.fail(chalk.red('Error: ' + error.message));
      process.exit(1);
    }
  });

// Main program config
program
  .name('ai-data-analyst')
  .description('AI-powered data analysis CLI tool with Claude')
  .version('1.0.0');

// Show help if no command provided
if (process.argv.length === 2) {
  displayBanner();
  program.outputHelp();
}

program.parse();
