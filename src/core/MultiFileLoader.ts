import fs from 'fs';
import path from 'path';
import { DataLoader } from './DataLoader';
import { DataFile } from '../types';

export interface MultiFileData {
  files: DataFile[];
  directory: string;
  totalFiles: number;
  totalRows: number;
}

export class MultiFileLoader {
  private dataLoader: DataLoader;

  constructor() {
    this.dataLoader = new DataLoader();
  }

  async loadDirectory(dirPath: string): Promise<MultiFileData> {
    const absolutePath = path.resolve(dirPath);

    if (!fs.existsSync(absolutePath)) {
      throw new Error(`Directory not found: ${absolutePath}`);
    }

    const stats = fs.statSync(absolutePath);
    if (!stats.isDirectory()) {
      throw new Error(`Path is not a directory: ${absolutePath}`);
    }

    // Get all files in directory
    const allFiles = fs.readdirSync(absolutePath);

    // Filter for supported file types
    const supportedExtensions = ['.csv', '.json', '.xlsx', '.xls'];
    const dataFiles = allFiles.filter(file => {
      const ext = path.extname(file).toLowerCase();
      return supportedExtensions.includes(ext);
    });

    if (dataFiles.length === 0) {
      throw new Error(`No data files found in directory. Supported formats: CSV, JSON, Excel (.xlsx, .xls)`);
    }

    // Load all files
    const loadedFiles: DataFile[] = [];
    let totalRows = 0;

    for (const fileName of dataFiles) {
      const filePath = path.join(absolutePath, fileName);
      try {
        const dataFile = await this.dataLoader.loadFile(filePath);
        loadedFiles.push(dataFile);
        totalRows += dataFile.rowCount;
      } catch (error: any) {
        console.warn(`Warning: Could not load ${fileName}: ${error.message}`);
      }
    }

    if (loadedFiles.length === 0) {
      throw new Error('No files could be loaded successfully');
    }

    return {
      files: loadedFiles,
      directory: absolutePath,
      totalFiles: loadedFiles.length,
      totalRows
    };
  }

  getFilesSummary(multiFileData: MultiFileData): string {
    const lines = [
      `Directory: ${multiFileData.directory}`,
      `Total Files: ${multiFileData.totalFiles}`,
      `Total Rows: ${multiFileData.totalRows.toLocaleString()}`,
      '',
      'Files:',
    ];

    multiFileData.files.forEach((file, index) => {
      const fileName = path.basename(file.path);
      lines.push(`  ${index + 1}. ${fileName}`);
      lines.push(`     Type: ${file.type.toUpperCase()}`);
      lines.push(`     Rows: ${file.rowCount.toLocaleString()}`);
      lines.push(`     Columns: ${file.columns.length} (${file.columns.slice(0, 5).join(', ')}${file.columns.length > 5 ? '...' : ''})`);
      lines.push('');
    });

    return lines.join('\n');
  }

  getCombinedDataSummary(multiFileData: MultiFileData): string {
    const allColumns = new Set<string>();
    const fileTypes = new Set<string>();

    multiFileData.files.forEach(file => {
      file.columns.forEach(col => allColumns.add(col));
      fileTypes.add(file.type);
    });

    return [
      'Combined Dataset Summary:',
      `  Total files: ${multiFileData.totalFiles}`,
      `  File types: ${Array.from(fileTypes).join(', ')}`,
      `  Total rows: ${multiFileData.totalRows.toLocaleString()}`,
      `  Unique columns across all files: ${allColumns.size}`,
      '',
      'Analysis Options:',
      '  • Analyze all files together',
      '  • Compare datasets',
      '  • Find common patterns',
      '  • Merge on common columns',
      '  • Individual file analysis',
    ].join('\n');
  }

  getCommonColumns(files: DataFile[]): string[] {
    if (files.length === 0) return [];
    if (files.length === 1) return files[0].columns;

    // Find columns that exist in ALL files
    const firstFileColumns = new Set(files[0].columns);
    const commonColumns = Array.from(firstFileColumns).filter(col =>
      files.every(file => file.columns.includes(col))
    );

    return commonColumns;
  }

  getAllUniqueColumns(files: DataFile[]): string[] {
    const allColumns = new Set<string>();
    files.forEach(file => {
      file.columns.forEach(col => allColumns.add(col));
    });
    return Array.from(allColumns).sort();
  }

  combineDataForAnalysis(multiFileData: MultiFileData): string {
    const summary: string[] = [];

    summary.push('=== MULTI-FILE DATASET OVERVIEW ===\n');
    summary.push(`Directory: ${multiFileData.directory}`);
    summary.push(`Total Files: ${multiFileData.totalFiles}`);
    summary.push(`Total Rows: ${multiFileData.totalRows.toLocaleString()}\n`);

    // Common columns analysis
    const commonColumns = this.getCommonColumns(multiFileData.files);
    const allColumns = this.getAllUniqueColumns(multiFileData.files);

    if (commonColumns.length > 0) {
      summary.push(`Common Columns (in all files): ${commonColumns.join(', ')}\n`);
    }

    summary.push(`All Unique Columns: ${allColumns.join(', ')}\n`);

    // Individual file summaries
    summary.push('=== INDIVIDUAL FILE DETAILS ===\n');

    multiFileData.files.forEach((file, index) => {
      const fileName = path.basename(file.path);
      summary.push(`File ${index + 1}: ${fileName}`);
      summary.push(`  Type: ${file.type.toUpperCase()}`);
      summary.push(`  Rows: ${file.rowCount.toLocaleString()}`);
      summary.push(`  Columns: ${file.columns.join(', ')}`);

      // Get column stats
      const stats = this.dataLoader.getColumnStats(file);
      summary.push(`  Column Statistics:`);

      Object.entries(stats).forEach(([col, stat]: [string, any]) => {
        if (stat.dataType === 'numeric') {
          summary.push(`    ${col}: ${stat.dataType}, mean=${stat.mean?.toFixed(2)}, min=${stat.min}, max=${stat.max}`);
        } else {
          summary.push(`    ${col}: ${stat.dataType}, unique=${stat.uniqueValues}, nulls=${stat.nullCount}`);
        }
      });

      // Sample data
      if (file.data.length > 0) {
        summary.push(`  Sample Data (first 2 rows):`);
        summary.push(JSON.stringify(file.data.slice(0, 2), null, 2));
      }

      summary.push('');
    });

    return summary.join('\n');
  }
}
