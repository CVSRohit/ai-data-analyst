# Quick Start Guide

Get started with AI Data Analyst in 5 minutes!

## Installation

```bash
npm install -g @ai-tools/data-analyst
```

## Setup

Run the setup wizard:

```bash
ai-data-analyst setup
```

You'll be asked to:
1. Choose API provider (OpenRouter or Anthropic)
2. Enter your API key
3. Select your default Claude model

### Getting API Keys

**OpenRouter (Recommended):**
1. Visit https://openrouter.ai/
2. Sign up for a free account
3. Go to "Keys" section
4. Create a new API key
5. Copy the key (starts with `sk-or-v1-`)

**Anthropic Direct:**
1. Visit https://console.anthropic.com/
2. Sign up for an account
3. Navigate to API Keys
4. Create a new key
5. Copy the key

## Your First Analysis

### 1. Quick Data View

```bash
# View your data
ada viz data.csv
```

### 2. Ask a Question

```bash
# Analyze with natural language
ada analyze data.csv --query "What are the main trends in this data?"
```

### 3. Generate Charts

```bash
# Create a bar chart
ada viz data.csv --type bar --x-column category --y-column value

# Create a line chart
ada viz data.csv --type line --y-column price

# Create a histogram
ada viz data.csv --type histogram --y-column age
```

### 4. Interactive Mode

```bash
# Start interactive session
ada interactive data.csv
```

In interactive mode, you can:
- Ask questions: `What is the average revenue?`
- Generate charts: `/viz bar`
- View stats: `/stats`
- Show data: `/table`
- List columns: `/columns`
- Exit: `/exit`

## Example Workflows

### Sales Analysis

```bash
# Download sample data
curl -o sales.csv https://raw.githubusercontent.com/yourusername/ai-data-analyst/main/examples/sample-sales.csv

# Quick stats
ada viz sales.csv --limit 10

# Analyze trends
ada analyze sales.csv -q "What products are selling best?" -v

# Interactive exploration
ada i sales.csv
> What's the revenue by region?
> Show a bar chart of revenue by product
> /viz bar
```

### Customer Insights

```bash
# Analyze customer data
ada analyze customers.json -q "What are the customer segments?"

# View age distribution
ada viz customers.json --type histogram --y-column age

# Interactive analysis
ada i customers.json
> What is the average customer spend?
> How does spending vary by subscription type?
```

## Tips & Tricks

### Use the Short Alias

```bash
# Instead of
ai-data-analyst analyze data.csv

# Use
ada analyze data.csv
```

### Streaming for Long Analyses

```bash
ada analyze large-data.csv --query "Comprehensive analysis" --stream
```

### Change Models

```bash
# List available models
ada models

# Use a specific model
ada analyze data.csv -m anthropic/claude-3-opus -q "Deep analysis"
```

### Combine Options

```bash
# Stats + visualizations + streaming
ada analyze data.csv -s -v --stream -q "Analyze this data"
```

## Common Commands

```bash
# Setup
ada setup                          # Configure API credentials
ada config                         # View current configuration
ada models                         # List available models

# Analysis
ada analyze file.csv               # Analyze with default query
ada analyze file.csv -q "query"    # Analyze with specific query
ada analyze file.csv -v            # Include visualizations
ada analyze file.csv -s            # Show statistics

# Visualization
ada viz file.csv                   # Show table
ada viz file.csv --type bar        # Bar chart
ada viz file.csv --type line       # Line chart
ada viz file.csv --type histogram  # Histogram

# Interactive
ada i file.csv                     # Start interactive session
```

## File Format Examples

### CSV
```csv
date,product,revenue
2024-01-01,Widget,1000
2024-01-02,Gadget,1500
```

### JSON
```json
[
  {"name": "Alice", "age": 30, "score": 95},
  {"name": "Bob", "age": 25, "score": 87}
]
```

### Excel
Any `.xlsx` or `.xls` file works. The first sheet will be analyzed.

## Troubleshooting

### "Not configured" Error

```bash
ada setup
```

### API Key Issues

```bash
# Check configuration
ada config

# Reconfigure
ada config --clear
ada setup
```

### File Not Found

```bash
# Use absolute path
ada analyze /full/path/to/file.csv

# Or navigate to directory
cd /path/to/directory
ada analyze file.csv
```

### Model Not Available

```bash
# List available models
ada models

# Use a different model
ada analyze data.csv -m anthropic/claude-3-haiku -q "test"
```

## Next Steps

1. **Read the full README**: `cat README.md`
2. **Check security guide**: `cat SECURITY.md`
3. **Try the examples**: Files in `examples/` directory
4. **Use programmatically**: Import in your Node.js projects

## Support

- **Issues**: Report at https://github.com/yourusername/ai-data-analyst/issues
- **Discussions**: https://github.com/yourusername/ai-data-analyst/discussions
- **Documentation**: Full README and guides included

## Example Session

```bash
# Setup
$ ada setup
? Select API provider: OpenRouter
? Enter your API key: sk-or-v1-...
? Select default Claude model: Claude 3.5 Sonnet
✓ Configuration saved successfully!

# Analyze
$ ada analyze sales.csv -q "What are the trends?"
📊 Analyzing data...

Analysis Results:
┌─────────────────────────────────────────────────┐
│ The data shows strong upward trends in revenue  │
│ with Device D and Widget A being top performers │
│ Revenue peaks in early February...              │
└─────────────────────────────────────────────────┘

# Interactive
$ ada i sales.csv
🔬 Interactive Data Analysis Mode

You: What's the average revenue?
AI: The average revenue across all products is $2,520.50...

You: /viz bar
[Bar chart displayed]

You: /exit
👋 Goodbye!
```

Happy analyzing! 🎉
## Multi-File Analysis (NEW!)

Analyze multiple files at once:

```bash
# Analyze all data files in current directory
ada analyze-folder

# or
ada mf

# Analyze files in specific directory
ada mf ./data-folder
```

The tool will:
1. Find all CSV, JSON, Excel files
2. Show you what it found
3. Ask what you want to analyze
4. Provide cross-file insights!

