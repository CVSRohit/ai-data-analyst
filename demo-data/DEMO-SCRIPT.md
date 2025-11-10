# AI Data Analyst - Demo Script 🎬

This is your step-by-step guide for recording a professional demo video of the AI Data Analyst CLI tool.

---

## 🎯 Demo Overview

**Duration**: 3-5 minutes
**Use Case**: E-commerce Multi-File Data Analysis
**Highlight**: Multi-file analysis with Claude AI

---

## 📋 Pre-Demo Checklist

Before you start recording:

```bash
# 1. Ensure package is installed/updated
npm install -g ai-data-analyst

# 2. Verify version
ada --version
# Should show: 1.1.1

# 3. Navigate to demo directory
cd /path/to/ai-data-analyst/demo-data

# 4. Verify files exist
ls -l
# Should see: customers.json, product_catalog.csv, sales_transactions.csv

# 5. Clear terminal for clean recording
clear
```

---

## 🎬 Demo Script - Sequential Steps

### **STEP 1: Introduction** (10 seconds)

**What to say:**
> "Hi! Today I'm showing you AI Data Analyst - a CLI tool that uses Claude AI to analyze multiple data files at once. Let me show you how it works."

**On screen:**
```bash
# Show you're in the demo-data directory
pwd
```

---

### **STEP 2: Show the Data Files** (15 seconds)

**What to say:**
> "I have three different data files here - sales transactions in CSV, customer demographics in JSON, and a product catalog."

**Commands to run:**
```bash
# List the files
ls -lh

# Optional: Peek at one file
head -5 sales_transactions.csv
```

**What to point out:**
- Different file formats (CSV, JSON)
- Real e-commerce data
- These files are related

---

### **STEP 3: Launch Multi-File Analysis** (5 seconds)

**What to say:**
> "Now, instead of analyzing each file separately, I'll analyze all of them together with one command."

**Command to run:**
```bash
ada mf
```

**Or the full version:**
```bash
ada analyze-folder
```

---

### **STEP 4: File Discovery** (20 seconds)

**What happens:**
The tool will display:
- Banner with "AI Data Analyst" ASCII art
- Files found (3 files, ~70 rows)
- Individual file details
- Common columns detected

**What to say:**
> "The tool automatically found all three data files, detected 70 total rows, and even identified common columns like customer_id and product_id that link these datasets."

**On screen - Expected output:**
```
     _    ___   ____        _             _                _           _
    / \  |_ _| |  _ \  __ _| |_ __ _     / \   _ __   __ _| |_   _ ___| |_
   / _ \  | |  | | | |/ _` | __/ _` |   / _ \ | '_ \ / _` | | | | / __| __|
  / ___ \ | |  | |_| | (_| | || (_| |  / ___ \| | | | (_| | | |_| \__ \ |_
 /_/   \_\___| |____/ \__,_|\__\__,_| /_/   \_\_| |_|\__,_|_|\__, |___/\__|
                                                             |___/
Powered by Claude AI
Built by BoVerse.io Team

✔ Found 3 data files with 70 total rows

📂 Files Found:
  1. sales_transactions.csv
     CSV | 40 rows | 9 columns
  2. customers.json
     JSON | 20 rows | 12 columns
  3. product_catalog.csv
     CSV | 10 rows | 10 columns

🔗 Common Columns:
   customer_id, product_id
```

---

### **STEP 5: Ask Analysis Question - Query #1** (60-90 seconds)

**What to say:**
> "Now it's asking me what I want to know. Let me ask it to find insights across all these datasets."

**Prompt appears:**
```
What would you like to know about these datasets?
```

**Type this question:**
```
What are the key insights across all datasets? Analyze customer purchasing patterns, product performance, and regional trends.
```

**What to say while AI is processing:**
> "The tool is now analyzing all three files together using Claude Sonnet 4.5 - the latest AI model from Anthropic."

**Expected AI Response will include:**
- Overview of all datasets
- Customer insights (age groups, membership tiers, spending)
- Product performance (top sellers, profit margins)
- Regional trends (which regions buy what)
- Cross-file patterns
- Recommendations

**What to highlight:**
- Multi-file insights
- Claude AI understanding relationships
- Actionable recommendations

---

### **STEP 6: Ask Second Question (Optional)** (30 seconds)

**If time permits, you can run it again with a more specific question:**

**Command:**
```bash
ada mf
```

**When prompted, type:**
```
Which products should we restock urgently based on sales velocity and current inventory levels?
```

**What to say:**
> "I can also ask more specific questions. Let me check which products need restocking based on actual sales data."

**Expected insights:**
- Products with high sales but low inventory
- Specific reorder recommendations
- Products at risk of stockout

---

### **STEP 7: Show Other Features** (20 seconds)

**What to say:**
> "The tool can also analyze single files, create visualizations, and offers an interactive mode."

**Quick command demos:**
```bash
# Show single file visualization
ada viz sales_transactions.csv --limit 10

# List available Claude models
ada models
```

---

### **STEP 8: Wrap Up** (10 seconds)

**What to say:**
> "That's AI Data Analyst - analyze multiple data files with natural language, powered by Claude AI. It's available now on npm."

**Show on screen:**
```bash
# Installation command
npm install -g ai-data-analyst

# Or visit
# npmjs.com/package/ai-data-analyst
```

---

## 🎯 Alternative Demo Paths

### **Path A: Speed Demo (30 seconds)**

1. `cd demo-data`
2. `ada mf`
3. Ask: "Summarize all datasets and find patterns"
4. Show results
5. Done!

### **Path B: Feature-Focused (5 minutes)**

1. Show individual file analysis
2. Show multi-file analysis
3. Ask 2-3 different questions
4. Show visualizations
5. Demonstrate model selection

### **Path C: Business-Focused (3 minutes)**

1. Set context: "E-commerce business needs insights"
2. Show files: sales, customers, products
3. Ask: "How can we increase revenue?"
4. Ask: "Which customer segments are most valuable?"
5. Show actionable insights

---

## 💡 Suggested Questions to Ask

Pick 1-2 of these based on your demo flow:

### **General Analysis Questions:**
```
What are the key insights across all datasets?
```
```
Analyze customer purchasing patterns, product performance, and regional trends.
```

### **Business Intelligence Questions:**
```
Which customer segments generate the most revenue?
```
```
What products are most popular with high-value customers?
```

### **Operational Questions:**
```
Which products should we restock based on sales velocity and inventory?
```
```
Are there any data quality issues or anomalies across the files?
```

### **Strategic Questions:**
```
How can we optimize our product catalog and pricing?
```
```
What regional strategies should we implement based on sales patterns?
```

### **Comparative Questions:**
```
Compare sales performance across different regions and identify opportunities.
```
```
Find correlations between customer demographics and product preferences.
```

---

## 🎨 Visual Tips for Recording

### **Terminal Setup:**
```bash
# Use a clean terminal with good contrast
# Recommended: Dark background with light text

# Increase font size for recording
# Recommended: 16-18pt font

# Clear screen before each command
clear

# Use a simple prompt (optional)
export PS1="$ "
```

### **Screen Recording Settings:**
- **Resolution**: 1920x1080 minimum
- **Frame Rate**: 30 fps
- **Focus**: Terminal window (hide browser tabs if doing screen recording)
- **Pointer**: Consider showing mouse for emphasis

### **Pacing:**
- Pause 2-3 seconds after each command before speaking
- Let AI responses fully stream before commenting
- Don't rush - let viewers read the output

---

## 📝 Talking Points to Emphasize

### **Key Messages:**
1. ✅ "Analyzes multiple files simultaneously"
2. ✅ "Works with CSV, JSON, and Excel"
3. ✅ "Natural language - no coding required"
4. ✅ "Powered by Claude Sonnet 4.5 - the latest AI"
5. ✅ "Finds relationships across datasets automatically"
6. ✅ "Built by BoVerse.io Team"

### **Benefits to Highlight:**
- Saves time vs. analyzing files separately
- No need to write code or SQL
- Works in any terminal
- Understands business context
- Provides actionable insights

---

## 🎬 Quick Reference - The Perfect 3-Minute Demo

```bash
# [00:00-00:10] Introduction
"Let me show you AI Data Analyst"

# [00:10-00:20] Show files
ls -lh

# [00:20-00:25] Launch tool
ada mf

# [00:25-00:45] Watch file discovery
(Tool shows 3 files, common columns)

# [00:45-02:30] Ask question
Type: "What are the key insights across all datasets?"
(AI analyzes and responds)

# [02:30-02:50] Highlight insights
"Notice how it found patterns across all files..."

# [02:50-03:00] Closing
"Install with: npm install -g ai-data-analyst"
```

---

## 🚀 Advanced Demo Ideas

### **Show Different Scenarios:**

**Scenario 1: Data Discovery**
```
I just received these data files. What's in them and how are they related?
```

**Scenario 2: Problem Solving**
```
Our sales are declining. What does the data tell us?
```

**Scenario 3: Opportunity Finding**
```
Where are our biggest growth opportunities?
```

---

## 📊 Expected Performance

**File Loading:** 1-2 seconds
**AI Analysis:** 10-30 seconds (depends on question complexity)
**Total Demo Time:** 2-5 minutes

---

## ✅ Post-Demo Checklist

After recording:

- [ ] Video clearly shows terminal output
- [ ] Audio is clear and professional
- [ ] AI insights are visible on screen
- [ ] Installation command shown at end
- [ ] BoVerse.io branding visible
- [ ] NPM package name mentioned
- [ ] Use case is clear

---

## 🎯 Call to Action (End of Video)

**Text to show on screen:**

```
AI Data Analyst
Analyze multiple data files with natural language

Install:
npm install -g ai-data-analyst

Learn more:
npmjs.com/package/ai-data-analyst

Built by BoVerse.io Team
Powered by Claude AI
```

---

## 💪 Pro Tips

1. **Practice first** - Run through the demo 2-3 times before recording
2. **Have questions ready** - Copy-paste complex questions for consistency
3. **Check audio** - Test microphone levels before full recording
4. **Lighting matters** - Good lighting on your face if doing talking head
5. **Edit strategically** - Cut long pauses, but keep authentic AI wait times
6. **Add captions** - Highlight key insights as text overlays
7. **Background music** - Subtle, professional music can enhance engagement

---

**You're ready to record! 🎬**

**Good luck with your demo video!** 🚀

---

*Demo script for ai-data-analyst v1.1.1*
*Package: https://www.npmjs.com/package/ai-data-analyst*
*Built by BoVerse.io Team*
