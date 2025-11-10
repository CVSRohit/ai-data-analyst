import fs from 'fs';
import path from 'path';
import Papa from 'papaparse';
import * as XLSX from 'xlsx';
import { DataFile } from '../types';

export class DataLoader {
  async loadFile(filePath: string): Promise<DataFile> {
    const absolutePath = path.resolve(filePath);

    if (!fs.existsSync(absolutePath)) {
      throw new Error(`File not found: ${absolutePath}`);
    }

    const ext = path.extname(absolutePath).toLowerCase();

    switch (ext) {
      case '.csv':
        return this.loadCSV(absolutePath);
      case '.json':
        return this.loadJSON(absolutePath);
      case '.xlsx':
      case '.xls':
        return this.loadExcel(absolutePath);
      default:
        throw new Error(`Unsupported file type: ${ext}. Supported types: .csv, .json, .xlsx, .xls`);
    }
  }

  private async loadCSV(filePath: string): Promise<DataFile> {
    return new Promise((resolve, reject) => {
      const fileContent = fs.readFileSync(filePath, 'utf-8');

      Papa.parse(fileContent, {
        header: true,
        dynamicTyping: true,
        skipEmptyLines: true,
        complete: (results) => {
          const data = results.data;
          const columns = results.meta.fields || [];

          resolve({
            path: filePath,
            type: 'csv',
            data,
            columns,
            rowCount: data.length
          });
        },
        error: (error: any) => {
          reject(new Error(`CSV parsing error: ${error.message}`));
        }
      });
    });
  }

  private async loadJSON(filePath: string): Promise<DataFile> {
    try {
      const fileContent = fs.readFileSync(filePath, 'utf-8');
      const jsonData = JSON.parse(fileContent);

      let data: any[];
      if (Array.isArray(jsonData)) {
        data = jsonData;
      } else if (typeof jsonData === 'object' && jsonData !== null) {
        // If it's an object, wrap it in an array
        data = [jsonData];
      } else {
        throw new Error('JSON must be an array or object');
      }

      // Extract columns from the first object
      const columns = data.length > 0 ? Object.keys(data[0]) : [];

      return {
        path: filePath,
        type: 'json',
        data,
        columns,
        rowCount: data.length
      };
    } catch (error: any) {
      throw new Error(`JSON parsing error: ${error.message}`);
    }
  }

  private async loadExcel(filePath: string): Promise<DataFile> {
    try {
      const workbook = XLSX.readFile(filePath);
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];

      const data = XLSX.utils.sheet_to_json(worksheet, { defval: null });
      const columns = data.length > 0 ? Object.keys(data[0] as Record<string, any>) : [];

      return {
        path: filePath,
        type: 'excel',
        data,
        columns,
        rowCount: data.length
      };
    } catch (error: any) {
      throw new Error(`Excel parsing error: ${error.message}`);
    }
  }

  getDataSummary(dataFile: DataFile): string {
    const summary = [
      `File: ${path.basename(dataFile.path)}`,
      `Type: ${dataFile.type.toUpperCase()}`,
      `Rows: ${dataFile.rowCount}`,
      `Columns: ${dataFile.columns.length}`,
      `Column Names: ${dataFile.columns.join(', ')}`
    ];

    // Sample data (first 3 rows)
    if (dataFile.data.length > 0) {
      summary.push('\nSample Data (first 3 rows):');
      summary.push(JSON.stringify(dataFile.data.slice(0, 3), null, 2));
    }

    return summary.join('\n');
  }

  getColumnStats(dataFile: DataFile): Record<string, any> {
    const stats: Record<string, any> = {};

    dataFile.columns.forEach(column => {
      const values = dataFile.data.map(row => row[column]).filter(v => v !== null && v !== undefined);
      const numericValues = values.filter(v => typeof v === 'number');

      stats[column] = {
        totalValues: values.length,
        nullCount: dataFile.rowCount - values.length,
        uniqueValues: new Set(values).size,
        dataType: this.inferDataType(values)
      };

      if (numericValues.length > 0) {
        stats[column].min = Math.min(...numericValues);
        stats[column].max = Math.max(...numericValues);
        stats[column].mean = numericValues.reduce((a, b) => a + b, 0) / numericValues.length;
        stats[column].median = this.calculateMedian(numericValues);
      }
    });

    return stats;
  }

  private inferDataType(values: any[]): string {
    if (values.length === 0) return 'unknown';

    const types = new Set(values.map(v => typeof v));

    if (types.has('number')) return 'numeric';
    if (types.has('boolean')) return 'boolean';
    if (types.has('string')) {
      // Check if strings are dates
      const sampleValue = values.find(v => typeof v === 'string');
      if (sampleValue && !isNaN(Date.parse(sampleValue))) {
        return 'date';
      }
      return 'text';
    }

    return 'mixed';
  }

  private calculateMedian(numbers: number[]): number {
    const sorted = [...numbers].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);

    if (sorted.length % 2 === 0) {
      return (sorted[mid - 1] + sorted[mid]) / 2;
    }

    return sorted[mid];
  }
}
