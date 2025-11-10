# Demo Data for AI Data Analyst

This directory contains **realistic e-commerce data** for demonstrating the multi-file analysis capabilities of the AI Data Analyst CLI tool.

## Files Included

### 1. sales_transactions.csv
**Format:** CSV
**Rows:** 40 transactions
**Columns:** 9

E-commerce sales transactions from January-February 2024.

**Columns:**
- `transaction_id` - Unique transaction identifier
- `customer_id` - Links to customers.json
- `product_id` - Links to product_catalog.csv
- `date` - Transaction date
- `quantity` - Items purchased
- `unit_price` - Price per item
- `total_amount` - Total transaction value
- `payment_method` - Payment type (credit_card, paypal, debit_card)
- `region` - Geographic region (North America, Europe, Asia)

**Use Case:** Track sales performance, revenue trends, popular products

---

### 2. customers.json
**Format:** JSON
**Rows:** 20 customers
**Columns:** 12

Customer demographics and profile information.

**Fields:**
- `customer_id` - Unique customer identifier (links to sales)
- `name` - Customer name
- `email` - Email address
- `age` - Customer age
- `gender` - Gender
- `country` - Country
- `city` - City
- `signup_date` - Account creation date
- `membership_tier` - Bronze, Silver, Gold, Platinum
- `lifetime_value` - Total customer spend
- `total_orders` - Number of orders placed
- `preferred_category` - Favorite product category

**Use Case:** Customer segmentation, demographic analysis, LTV insights

---

### 3. product_catalog.csv
**Format:** CSV (Excel-compatible)
**Rows:** 10 products
**Columns:** 10

Product inventory and catalog information.

**Columns:**
- `product_id` - Unique product identifier (links to sales)
- `product_name` - Product name
- `category` - Product category
- `brand` - Brand name
- `price` - Retail price
- `cost` - Cost of goods
- `stock_quantity` - Current inventory
- `reorder_level` - Minimum stock threshold
- `supplier` - Supplier name
- `rating` - Customer rating (1-5)

**Use Case:** Inventory management, profit margin analysis, product performance

---

## Data Relationships

These files are **related** and can be analyzed together:

```
customers.json
     ↓ (customer_id)
sales_transactions.csv
     ↓ (product_id)
product_catalog.csv
```

### Common Fields:
- **customer_id**: Links customers → sales
- **product_id**: Links products → sales

---

## Demo Scenarios

### Scenario 1: Revenue Analysis
**Question:** "What are the top-selling products and total revenue by region?"

**Expected Insights:**
- Revenue breakdown by region
- Best-selling products
- Payment method preferences

---

### Scenario 2: Customer Segmentation
**Question:** "Analyze customer demographics and their purchasing behavior"

**Expected Insights:**
- Age groups and spending patterns
- Membership tier correlation with LTV
- Geographic distribution of high-value customers

---

### Scenario 3: Inventory & Sales Correlation
**Question:** "Which products need restocking based on sales velocity?"

**Expected Insights:**
- Fast-moving products vs. stock levels
- Profit margins by product
- Sales trends vs. inventory

---

### Scenario 4: Multi-File Cross Analysis
**Question:** "Find patterns between customer demographics, product preferences, and sales performance"

**Expected Insights:**
- Age/gender preferences for product categories
- Regional product performance
- High-value customer characteristics
- Seasonal trends

---

## How to Use for Demo

### Step 1: Navigate to demo-data directory
```bash
cd demo-data
```

### Step 2: Run multi-file analysis
```bash
ada mf
```

### Step 3: The tool will show:
```
📂 Files Found:
  1. sales_transactions.csv (40 rows, 9 columns)
  2. customers.json (20 rows, 12 columns)
  3. product_catalog.csv (10 rows, 10 columns)

🔗 Common Columns:
   customer_id, product_id
```

### Step 4: Ask a question
Examples:
- "Analyze sales trends and customer demographics"
- "What products are most popular with high-value customers?"
- "Compare sales performance across regions and customer segments"
- "Which products need restocking based on sales velocity?"

---

## Video Demo Suggestions

### 30-Second Demo
1. Navigate to demo-data
2. Run `ada mf`
3. Ask: "What are the key insights across all datasets?"
4. Show AI analysis output

### 2-Minute Demo
1. Show individual files first (`ada viz sales_transactions.csv`)
2. Run `ada mf`
3. Ask specific question about cross-file patterns
4. Highlight AI insights about:
   - Customer segments
   - Product performance
   - Regional trends
   - Inventory recommendations

### 5-Minute Full Demo
1. **Introduction**: Show the 3 files separately
2. **Multi-File Launch**: Run `ada mf`
3. **File Discovery**: Show automatic file detection
4. **Query 1**: Sales & customer correlation
5. **Query 2**: Inventory recommendations
6. **Query 3**: Regional performance analysis
7. **Conclusion**: Highlight cross-file insights

---

## Key Highlights for Video

✨ **Show these features:**
1. Automatic file discovery (CSV, JSON, mixed formats)
2. Common column detection
3. Interactive query prompt
4. Real-time AI analysis
5. Cross-file insights
6. Actionable recommendations

🎯 **Talking Points:**
- "Analyzes multiple data sources simultaneously"
- "Finds relationships across datasets automatically"
- "No code required - just natural language questions"
- "Works with CSV, JSON, and Excel files"
- "Built by BoVerse.io Team using Claude AI"

---

**Perfect for:** Product demos, investor presentations, customer onboarding, tutorial videos

**Package:** ai-data-analyst v1.1.0
**Command:** `ada mf` or `ada analyze-folder`
