# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.0] - 2025-01-XX

### Added

#### Multi-File Analysis (Major Feature!)
- **New command:** `analyze-folder` (alias: `mf`) to analyze multiple files at once
- Automatically scans directory for all CSV, JSON, and Excel files
- Interactive workflow:
  1. Displays all found files with row/column counts
  2. Shows common columns across datasets
  3. Asks user what they want to analyze
  4. Provides comprehensive cross-file analysis
- Cross-file pattern detection and relationship analysis
- Data integration suggestions (common columns, join keys)
- Comparative analysis across multiple datasets
- Support for analyzing 2+ files simultaneously

#### New Classes
- `MultiFileLoader`: Loads and manages multiple data files
- `MultiFileAnalyzer`: Specialized AI analysis for multiple datasets

#### Enhanced Features
- Common column detection across files
- Combined dataset statistics
- Multi-file visualization recommendations
- Cross-dataset insights generation

### Technical Details
- Added support for directory scanning
- Enhanced AI prompts for multi-dataset analysis
- Improved data summarization for large file sets

## [1.0.0] - 2025-01-XX

### Added

#### Core Features
- AI-powered data analysis using Claude models via OpenRouter and Anthropic APIs
- Support for multiple file formats: CSV, JSON, Excel (.xlsx, .xls)
- Natural language query interface for data analysis
- Interactive analysis mode with conversation context
- Model selection from 5 Claude models (3.5 Sonnet, Opus, Sonnet, Haiku)

#### Visualizations
- ASCII table rendering with color-coded data types
- Bar charts for categorical comparisons
- Line charts for time series and trends
- Histogram for distribution analysis
- Statistical summary tables with descriptive statistics

#### CLI Commands
- `setup` - Interactive configuration wizard for API credentials
- `analyze` - Analyze data files with natural language queries
- `interactive` - Start conversational analysis session
- `models` - List all available Claude models
- `config` - View and manage configuration
- `visualize` - Generate various chart types

#### Authentication & Security
- Secure configuration storage in `~/.ai-data-analyst/`
- Support for environment variables (.env)
- Multiple API provider support (OpenRouter, Anthropic)
- API key encryption recommendations in documentation

#### Data Analysis
- Automatic data profiling and statistics
- Column type inference (numeric, text, date, boolean)
- Descriptive statistics (min, max, mean, median, count, null values)
- Data quality assessment
- Pattern recognition and trend analysis

#### Developer Experience
- TypeScript codebase for type safety
- Modular architecture for easy extension
- Comprehensive error handling
- Streaming support for real-time analysis
- Programmatic API for Node.js integration

#### Documentation
- Complete README with examples and use cases
- Security guide with best practices
- Publishing guide for npm
- API key management strategies
- Sample data files for testing

### Technical Details
- Node.js 18+ required
- Built with TypeScript 5.7
- Uses Anthropic SDK for Claude API
- Commander.js for CLI framework
- Inquirer for interactive prompts
- PapaParse for CSV parsing
- XLSX for Excel file support
- Chalk for terminal colors
- Ora for loading spinners
- Asciichart for terminal visualizations

### Package Information
- Package name: `ai-data-analyst`
- CLI commands: `ai-data-analyst`, `ada` (short alias)
- License: MIT
- Built by: BoVerse.io Team

---

## Future Releases (Roadmap)

### [1.2.0] - Planned
- Export analysis reports (PDF, HTML, Markdown)
- Support for SQL databases (PostgreSQL, MySQL, SQLite)
- Advanced statistical tests (correlation, regression, hypothesis testing)
- Custom visualization templates
- Data transformation and cleaning capabilities

### [1.3.0] - Planned
- RESTful API endpoints
- Web dashboard interface
- Real-time data source integration
- Scheduled analysis and reporting

### [2.0.0] - Future
- Collaborative analysis sessions
- Plugin system for custom analyzers
- Machine learning model integration
- Jupyter notebook export
- Cloud deployment options

---

## Version History

- **1.1.0** - Multi-file analysis feature
- **1.0.0** - Initial release with core functionality
