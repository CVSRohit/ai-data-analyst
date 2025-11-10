import asciichart from 'asciichart';
import Table from 'cli-table3';
import chalk from 'chalk';
import { DataFile, Visualization } from '../types';

export class Visualizer {
  renderVisualization(viz: Visualization, dataFile: DataFile): string {
    switch (viz.type) {
      case 'table':
        return this.renderTable(dataFile, viz.config);
      case 'bar':
        return this.renderBarChart(dataFile, viz);
      case 'line':
        return this.renderLineChart(dataFile, viz);
      case 'histogram':
        return this.renderHistogram(dataFile, viz);
      default:
        return `Visualization type '${viz.type}' not yet implemented in CLI`;
    }
  }

  renderTable(dataFile: DataFile, config?: any): string {
    const limit = config?.limit || 20;
    const data = dataFile.data.slice(0, limit);

    if (data.length === 0) {
      return 'No data to display';
    }

    const table = new Table({
      head: dataFile.columns.map(col => chalk.cyan(col)),
      style: {
        head: [],
        border: ['grey']
      }
    });

    data.forEach(row => {
      table.push(dataFile.columns.map(col => {
        const value = row[col];
        if (value === null || value === undefined) return chalk.gray('null');
        if (typeof value === 'number') return chalk.yellow(value.toString());
        return value.toString();
      }));
    });

    let output = `\n${chalk.bold(config?.title || 'Data Table')}\n`;
    output += table.toString();
    output += `\n${chalk.gray(`Showing ${data.length} of ${dataFile.rowCount} rows`)}\n`;

    return output;
  }

  private renderBarChart(dataFile: DataFile, viz: Visualization): string {
    const config = viz.config || {};
    const xColumn = config.xColumn || dataFile.columns[0];
    const yColumn = config.yColumn || dataFile.columns[1];

    const chartData = dataFile.data
      .slice(0, 20)
      .map(row => ({ label: row[xColumn], value: row[yColumn] }))
      .filter(d => typeof d.value === 'number');

    if (chartData.length === 0) {
      return 'No numeric data available for bar chart';
    }

    const maxValue = Math.max(...chartData.map(d => d.value));
    const maxLabelLength = Math.max(...chartData.map(d => String(d.label).length));
    const barWidth = 50;

    let output = `\n${chalk.bold(viz.title || 'Bar Chart')}\n\n`;

    chartData.forEach(item => {
      const barLength = Math.round((item.value / maxValue) * barWidth);
      const bar = chalk.blue('█'.repeat(barLength));
      const label = String(item.label).padEnd(maxLabelLength);
      output += `${chalk.cyan(label)} ${bar} ${chalk.yellow(item.value.toFixed(2))}\n`;
    });

    return output;
  }

  private renderLineChart(dataFile: DataFile, viz: Visualization): string {
    const config = viz.config || {};
    const yColumn = config.yColumn || dataFile.columns.find(col => {
      return dataFile.data.some(row => typeof row[col] === 'number');
    });

    if (!yColumn) {
      return 'No numeric column found for line chart';
    }

    const values = dataFile.data
      .slice(0, 60)
      .map(row => row[yColumn])
      .filter(v => typeof v === 'number');

    if (values.length === 0) {
      return 'No numeric data available for line chart';
    }

    const chartConfig = {
      height: 15,
      colors: [asciichart.blue],
      format: (x: number) => x.toFixed(2).padStart(8)
    };

    let output = `\n${chalk.bold(viz.title || 'Line Chart')}\n`;
    output += chalk.gray(`Column: ${yColumn}\n`);
    output += asciichart.plot(values, chartConfig);
    output += '\n';

    return output;
  }

  private renderHistogram(dataFile: DataFile, viz: Visualization): string {
    const config = viz.config || {};
    const column = config.column || dataFile.columns.find(col => {
      return dataFile.data.some(row => typeof row[col] === 'number');
    });

    if (!column) {
      return 'No numeric column found for histogram';
    }

    const values = dataFile.data
      .map(row => row[column])
      .filter(v => typeof v === 'number');

    if (values.length === 0) {
      return 'No numeric data available for histogram';
    }

    const bins = config.bins || 10;
    const min = Math.min(...values);
    const max = Math.max(...values);
    const binWidth = (max - min) / bins;

    const histogram = new Array(bins).fill(0);

    values.forEach(value => {
      const binIndex = Math.min(Math.floor((value - min) / binWidth), bins - 1);
      histogram[binIndex]++;
    });

    const maxCount = Math.max(...histogram);
    const barWidth = 30;

    let output = `\n${chalk.bold(viz.title || 'Histogram')}\n`;
    output += chalk.gray(`Column: ${column} | Bins: ${bins}\n\n`);

    histogram.forEach((count, i) => {
      const rangeStart = (min + i * binWidth).toFixed(2);
      const rangeEnd = (min + (i + 1) * binWidth).toFixed(2);
      const barLength = Math.round((count / maxCount) * barWidth);
      const bar = chalk.green('█'.repeat(barLength));

      output += `${chalk.cyan(`[${rangeStart} - ${rangeEnd}]`.padEnd(20))} ${bar} ${chalk.yellow(count)}\n`;
    });

    return output;
  }

  renderSummaryStats(stats: Record<string, any>): string {
    const table = new Table({
      head: [
        chalk.cyan('Column'),
        chalk.cyan('Type'),
        chalk.cyan('Count'),
        chalk.cyan('Null'),
        chalk.cyan('Unique'),
        chalk.cyan('Min'),
        chalk.cyan('Max'),
        chalk.cyan('Mean')
      ],
      style: {
        head: [],
        border: ['grey']
      }
    });

    Object.entries(stats).forEach(([column, stat]: [string, any]) => {
      table.push([
        chalk.white(column),
        chalk.blue(stat.dataType),
        chalk.yellow(stat.totalValues),
        chalk.red(stat.nullCount || 0),
        chalk.magenta(stat.uniqueValues),
        stat.min !== undefined ? chalk.green(stat.min.toFixed(2)) : '-',
        stat.max !== undefined ? chalk.green(stat.max.toFixed(2)) : '-',
        stat.mean !== undefined ? chalk.green(stat.mean.toFixed(2)) : '-'
      ]);
    });

    return `\n${chalk.bold('Statistical Summary')}\n${table.toString()}\n`;
  }

  createInteractiveChart(dataFile: DataFile, config: any): string {
    // For now, return ASCII charts. In future, could integrate with blessed-contrib
    // for interactive terminal dashboards
    return this.renderTable(dataFile, { limit: 10, title: 'Interactive View (Preview)' });
  }
}
