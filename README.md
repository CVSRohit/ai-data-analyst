# 🤖 AI Data Analyst

<div align="center">

```
    _    ___   ____        _          _                _           _
   / \  |_ _| |  _ \  __ _| |_ __ _  / \   _ __   __ _| |_   _ ___| |_
  / _ \  | |  | | | |/ _` | __/ _` |/ _ \ | '_ \ / _` | | | | / __| __|
 / ___ \ | |  | |_| | (_| | || (_| / ___ \| | | | (_| | | |_| \__ \ |_
/_/   \_\___| |____/ \__,_|\__\__,_/_/   \_\_| |_|\__,_|_|\__, |___/\__|
                                                           |___/
```

### **AI-Powered Data Analysis in Your Terminal**

*Powered by Claude AI • Built by [BoVerse.io](https://boverse.io) Team*

[![npm version](https://img.shields.io/npm/v/ai-data-analyst.svg)](https://www.npmjs.com/package/ai-data-analyst)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue)](https://www.typescriptlang.org/)

[Quick Start](#-quick-start) • [Features](#-key-features) • [Documentation](#-documentation) • [Examples](#-usage-examples)

</div>

---

## ✨ What is AI Data Analyst?

**AI Data Analyst** is a powerful CLI tool that brings the intelligence of Claude AI to your data analysis workflow. Ask questions in plain English, get instant insights, and visualize your data—all from your terminal.

```bash
# Install globally
npm install -g ai-data-analyst

# Analyze your data
ada analyze sales.csv --query "What are my top products by revenue?"

# Start interactive analysis
ada interactive customers.json
```

---

## 🚀 Key Features

<table>
<tr>
<td width="50%">

### 💬 **Natural Language Queries**
Ask questions about your data in plain English. No SQL, no code—just ask!

```bash
ada analyze data.csv \
  -q "What patterns exist in Q4 sales?"
```

</td>
<td width="50%">

### 🧠 **Multiple Claude Models**
Choose from Claude 3.5 Sonnet, Opus, Sonnet, or Haiku based on your analysis needs.

```bash
ada models  # List all available models
```

</td>
</tr>

<tr>
<td>

### 📊 **Terminal Visualizations**
Beautiful ASCII charts that work everywhere: bar charts, line graphs, histograms, and tables.

```bash
ada viz data.csv --type bar
```

</td>
<td>

### 🔄 **Interactive Mode**
Conversational analysis with context retention—ask follow-up questions naturally.

```bash
ada i sales.csv
> What's the average revenue?
> How does it compare to last month?
```

</td>
</tr>

<tr>
<td>

### 📁 **Multi-Format Support**
Works with CSV, JSON, and Excel (.xlsx/.xls) files seamlessly.

```bash
ada analyze data.csv
ada analyze data.json
ada analyze report.xlsx
```

</td>
<td>

### 📂 **Multi-File Analysis**
Analyze multiple files at once and find cross-dataset patterns.

```bash
ada analyze-folder ./data
# or
ada mf
```

</td>
</tr>

<tr>
<td>

### ⚡ **Streaming Output**
See analysis results in real-time as Claude generates insights.

```bash
ada analyze large-data.csv \
  --query "Comprehensive analysis" --stream
```

</td>
<td>

### 🔒 **Secure Configuration**
API keys stored securely outside your project with OS keychain integration support.

```bash
ada setup  # Guided configuration
```

</td>
</tr>
</table>

---

## ⚡ Quick Start

### 1. Install

```bash
npm install -g ai-data-analyst
```

### 2. Setup

Run the setup wizard to configure your API credentials:

```bash
ada setup
```

You'll be prompted to:
- ✅ Select API provider (OpenRouter or Anthropic)
- ✅ Enter your API key
- ✅ Choose your default Claude model

<details>
<summary><b>📌 Where to get API keys?</b></summary>

**OpenRouter (Recommended)** - Unified access to all Claude models
1. Visit [openrouter.ai](https://openrouter.ai/)
2. Sign up for a free account
3. Navigate to "Keys" section
4. Create a new API key
5. Copy the key (starts with `sk-or-v1-`)

**Anthropic Direct API**
1. Visit [console.anthropic.com](https://console.anthropic.com/)
2. Sign up for an account
3. Navigate to API Keys
4. Create a new key
5. Copy the key

</details>

### 3. Analyze Your Data

```bash
# Quick analysis
ada analyze sales.csv --query "What are the main trends?"

# With visualizations
ada analyze data.csv -q "Show top categories" -v

# Interactive mode
ada i customers.json
```

---

## 📖 Documentation

### Commands Overview

| Command | Alias | Description |
|---------|-------|-------------|
| `ada setup` | - | Configure API credentials and settings |
| `ada analyze <file>` | - | Analyze a data file with AI |
| `ada interactive <file>` | `ada i` | Start interactive analysis session |
| `ada visualize <file>` | `ada viz` | Generate visualizations |
| `ada analyze-folder [dir]` | `ada mf` | Analyze multiple files at once |
| `ada models` | - | List available Claude models |
| `ada config` | - | Show current configuration |

---

### 🔍 `analyze` - AI-Powered Analysis

Analyze any data file with natural language queries.

```bash
ada analyze <file> [options]

Options:
  -q, --query <query>     Your question about the data
  -m, --model <model>     Specify Claude model to use
  -v, --visualize         Generate visualizations
  -s, --stats             Show statistical summary
  --stream                Stream analysis output in real-time
```

**Examples:**

```bash
# Basic analysis
ada analyze sales.csv -q "Summarize this dataset"

# With visualizations and stats
ada analyze sales.csv -q "What are the trends?" -v -s

# Using specific model with streaming
ada analyze data.json -m anthropic/claude-3-opus -q "Deep analysis" --stream

# Quick exploration
ada analyze report.xlsx -q "Show me the key insights" -v
```

---

### 💬 `interactive` - Conversational Analysis

Start an interactive session where you can ask multiple questions with context retention.

```bash
ada interactive <file> [options]
ada i <file>              # Short alias

Options:
  -m, --model <model>     Specify Claude model to use
```

**Interactive Commands:**

| Command | Description |
|---------|-------------|
| `<your question>` | Ask anything about your data |
| `/stats` | Show statistical summary |
| `/viz [type]` | Generate visualization (table, bar, line, histogram) |
| `/table` | Display data as a table |
| `/columns` | List all column names |
| `/history` | Show conversation history |
| `/clear` | Clear conversation history |
| `/help` | Show help message |
| `/exit` | Exit interactive mode |

**Example Session:**

```bash
$ ada i sales.csv

🔬 Interactive Data Analysis Mode
Type your questions or use /commands

You: What's the total revenue?
AI: The total revenue across all transactions is $458,302...

You: Which product has the highest sales?
AI: Based on the analysis, "Widget Pro" has the highest sales with $89,430...

You: Show me a bar chart
[Bar chart visualization appears]

You: /exit
👋 Goodbye!
```

---

### 📊 `visualize` - Generate Charts

Create visualizations directly from your data.

```bash
ada visualize <file> [options]
ada viz <file>            # Short alias

Options:
  -t, --type <type>           Visualization type (table, bar, line, histogram)
  -x, --x-column <column>     X-axis column name
  -y, --y-column <column>     Y-axis column name
  --limit <number>            Limit rows (default: 20)
```

**Examples:**

```bash
# Show data table
ada viz data.csv

# Bar chart
ada viz sales.csv --type bar --x-column product --y-column revenue

# Line chart (time series)
ada viz metrics.csv --type line --x-column date --y-column value

# Histogram (distribution)
ada viz customers.json --type histogram --y-column age

# Limit rows
ada viz large-data.csv --type table --limit 50
```

---

### 📂 `analyze-folder` - Multi-File Analysis

Analyze multiple data files in a directory simultaneously and find cross-file patterns.

```bash
ada analyze-folder [directory]
ada mf                    # Short alias

Options:
  -m, --model <model>     Specify Claude model to use
  --stream                Stream the analysis output
```

**What it does:**

- 🔍 Finds all CSV, JSON, and Excel files in the directory
- 📊 Displays summary of all files (rows, columns, types)
- 🔗 Identifies common columns across files
- 💡 Suggests how files can be combined
- 🧠 Provides comprehensive cross-file insights

**Example:**

```bash
$ ada mf ./sales-data

📂 Files Found:

  1. Q1-sales.csv
     CSV | 1,245 rows | 8 columns
  2. Q2-sales.csv
     CSV | 1,389 rows | 8 columns
  3. products.json
     JSON | 45 rows | 12 columns

🔗 Common Columns:
   product_id, date, revenue

📊 Combined Summary:
  Total files: 3
  File types: csv, json
  Total rows: 2,679
  Unique columns: 18

What would you like to know about these datasets?
> Find correlations between quarterly sales and product categories

🔍 Analyzing multiple datasets...
```

---

### 🎯 `models` - List Available Models

View all Claude models you can use for analysis.

```bash
ada models
```

**Output:**

```
Available Claude Models:

★ Claude 3.5 Sonnet
  ID: anthropic/claude-3.5-sonnet
  Description: Most intelligent, best for complex analysis
  Context Window: 200,000 tokens

  Claude 3 Opus
  ID: anthropic/claude-3-opus
  Description: Powerful model for deep analytical tasks
  Context Window: 200,000 tokens

  Claude 3 Sonnet
  ID: anthropic/claude-3-sonnet
  Description: Balanced performance and intelligence
  Context Window: 200,000 tokens

  Claude 3 Haiku
  ID: anthropic/claude-3-haiku
  Description: Fast and efficient for quick analysis
  Context Window: 200,000 tokens
```

---

### ⚙️ `config` - Manage Configuration

View or clear your configuration settings.

```bash
# Show current config
ada config

# Clear configuration
ada config --clear
```

---

## 💡 Usage Examples

### Example 1: Sales Analysis

```bash
# Quick stats view
ada viz sales.csv --limit 10

# Analyze sales trends
ada analyze sales.csv \
  -q "What are the monthly sales trends? Which products are top performers?" \
  -v --stream

# Interactive exploration
ada i sales.csv
> What's the average order value?
> How does revenue vary by region?
> Show me a bar chart of sales by category
> /viz bar
```

### Example 2: Customer Insights

```bash
# Demographic analysis
ada analyze customers.json \
  -q "Analyze customer demographics and identify key segments" \
  -s

# Age distribution
ada viz customers.json --type histogram --y-column age

# Interactive deep dive
ada i customers.json
> What percentage of customers are repeat buyers?
> Show customer lifetime value distribution
> /stats
```

### Example 3: Financial Analysis

```bash
# Comprehensive financial review
ada analyze financials.xlsx \
  -q "Identify cost optimization opportunities and revenue trends" \
  -m anthropic/claude-3-opus \
  -v -s

# Quick P&L visualization
ada viz financials.xlsx --type table --limit 50
```

### Example 4: Multi-Dataset Analysis

```bash
# Analyze all files in data folder
ada mf ./quarterly-reports

# The tool will ask you what you want to analyze:
> Compare performance across all quarters and identify growth patterns
```

---

## 📁 Supported File Formats

### CSV Files
```bash
ada analyze sales.csv
```
- ✅ Automatic delimiter detection
- ✅ Type inference for columns
- ✅ Handles large files efficiently

### JSON Files
```bash
ada analyze data.json
```
- ✅ Array of objects: `[{...}, {...}]`
- ✅ Single object: `{...}` (auto-wrapped)
- ✅ Nested structure support

### Excel Files
```bash
ada analyze report.xlsx
```
- ✅ `.xlsx` and `.xls` formats
- ✅ Reads first sheet by default
- ✅ Preserves number formatting

---

## 🛠️ Programmatic Usage

Use AI Data Analyst as a library in your Node.js projects:

```javascript
const { DataLoader, AIClient, DataAnalyzer, ConfigManager } = require('ai-data-analyst');

const configManager = new ConfigManager();
const config = {
  apiKey: configManager.getApiKey(),
  provider: 'openrouter',
  model: 'anthropic/claude-3.5-sonnet',
  maxTokens: 4096,
  temperature: 0.7
};

const dataLoader = new DataLoader();
const aiClient = new AIClient(config);
const analyzer = new DataAnalyzer(aiClient);

(async () => {
  const dataFile = await dataLoader.loadFile('data.csv');

  const result = await analyzer.analyzeData({
    data: dataFile,
    query: 'What insights can you find in this data?'
  });

  console.log(result.analysis);

  // With streaming
  await analyzer.streamAnalysis(
    { data: dataFile, query: 'Comprehensive analysis' },
    (chunk) => process.stdout.write(chunk)
  );
})();
```

---

## 🔒 Security Best Practices

### API Key Storage Options

#### ✅ **Option 1: Setup Command (Recommended)**

```bash
ada setup
```

- Stored at: `~/.ai-data-analyst/config.json`
- Outside your project directory
- File permissions: `chmod 600` (user-only)
- Never committed to git

#### ✅ **Option 2: Environment Variables**

```bash
# .env file
OPENROUTER_API_KEY=your_key_here
# or
ANTHROPIC_API_KEY=your_key_here
```

**Important:** Always add `.env` to `.gitignore`!

#### ✅ **Option 3: System Environment**

```bash
# Add to ~/.zshrc or ~/.bashrc
export OPENROUTER_API_KEY="your_key_here"
```

#### ✅ **Option 4: OS Keychain (Most Secure)**

**macOS:**
```bash
# Store
security add-generic-password -a $USER -s ai-data-analyst -w "your_api_key"

# Retrieve
security find-generic-password -a $USER -s ai-data-analyst -w
```

**Linux (libsecret):**
```bash
secret-tool store --label='AI Data Analyst' api-key openrouter
```

**Windows (PowerShell):**
```powershell
cmdkey /generic:"ai-data-analyst" /user:"api-key" /pass:"your_api_key"
```

### Security Checklist

- ✅ Never commit API keys to version control
- ✅ Use `.env` files (add to `.gitignore`)
- ✅ Rotate API keys regularly
- ✅ Use separate keys for dev/prod
- ✅ Monitor API usage via provider dashboard
- ✅ Set restrictive file permissions on config files

---

## 🐛 Troubleshooting

### "Not configured" Error

```bash
ada setup
```

### API Key Issues

```bash
# Check current config
ada config

# Reconfigure
ada config --clear
ada setup
```

### File Loading Errors

```bash
# Verify file exists and check format
ada viz data.csv --type table

# Use absolute path
ada analyze /full/path/to/file.csv
```

### Model Not Available

```bash
# List available models
ada models

# Try a different model
ada analyze data.csv -m anthropic/claude-3-haiku -q "test"
```

### Performance Tips

1. **Choose the right model:**
   - Haiku: Quick, simple tasks
   - Sonnet: Balanced performance
   - Opus: Deep, complex analysis

2. **Large files:** Consider sampling first
3. **Use streaming:** For long analyses
4. **Interactive mode:** More efficient for multiple queries

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. 🍴 Fork the repository
2. 🌿 Create a feature branch (`git checkout -b feature/amazing-feature`)
3. ✍️ Make your changes
4. ✅ Add tests if applicable
5. 📝 Update documentation
6. 🚀 Submit a pull request

---

## 📝 Development

### Clone & Install

```bash
git clone https://github.com/CVSRohit/ai-data-analyst.git
cd ai-data-analyst
npm install
```

### Build

```bash
npm run build
```

### Development Mode

```bash
npm run dev
```

### Test Locally

```bash
# Link globally
npm link

# Test commands
ada setup
ada analyze test-data/sample-sales.csv
```

---

## 📊 Project Stats

| Metric | Value |
|--------|-------|
| Package Size | ~2.5MB (with dependencies) |
| Install Time | ~10-15 seconds |
| Build Time | <5 seconds |
| CLI Startup | <1 second |
| Node.js Version | ≥18.0.0 |

---

## 🗺️ Roadmap

### Upcoming Features

- [ ] Export reports (PDF, HTML, Markdown)
- [ ] Database support (PostgreSQL, MySQL, SQLite)
- [ ] Advanced statistical tests
- [ ] Custom visualization templates
- [ ] Data transformation capabilities
- [ ] REST API server mode
- [ ] Web dashboard interface
- [ ] Collaborative analysis sessions
- [ ] Plugin system
- [ ] ML model integration

---

## 📜 License

MIT License - see [LICENSE](LICENSE) file for details

---

## 🙏 Acknowledgments

- **Powered by** [Anthropic's Claude](https://www.anthropic.com/)
- **Built with** TypeScript, Node.js, and ❤️
- **API Access via** [OpenRouter](https://openrouter.ai/)
- **Created by** [BoVerse.io Team](https://boverse.io)

---

## 📞 Support

- **Issues:** [GitHub Issues](https://github.com/CVSRohit/ai-data-analyst/issues)
- **Discussions:** [GitHub Discussions](https://github.com/CVSRohit/ai-data-analyst/discussions)
- **Documentation:** Check out the [Wiki](https://github.com/CVSRohit/ai-data-analyst/wiki)

---

<div align="center">

**⭐ Star this repo if you find it helpful!**

*Built with ❤️ by [BoVerse.io Team](https://boverse.io)*

**Empowering data analysis with AI**

[⬆ Back to Top](#-ai-data-analyst)

</div>
