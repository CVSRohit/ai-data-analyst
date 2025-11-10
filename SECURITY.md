# Security Guide

## API Key Storage Best Practices

### Overview

The AI Data Analyst CLI stores sensitive API keys. Here are the best practices for secure storage and usage.

### Security Levels

#### Level 1: Basic (Default)
**Location**: `~/.ai-data-analyst/config.json`

```bash
ai-data-analyst setup
```

**Pros:**
- Easy to set up
- Stored outside project directory
- Not committed to git

**Cons:**
- Stored in plain text
- Vulnerable if system is compromised

**Recommended for:** Development and personal use

#### Level 2: Environment Variables
**Location**: `.env` file or shell profile

```bash
# .env file
OPENROUTER_API_KEY=sk-or-v1-...
```

**Pros:**
- Standard practice
- Easy to manage per environment
- Supported by most deployment platforms

**Cons:**
- Still plain text
- Can be accidentally committed

**Recommended for:** Development teams, staging environments

#### Level 3: OS Keychain (Recommended)
**Location**: System keychain/credential manager

**macOS Keychain:**
```bash
# Store
security add-generic-password \
  -a $USER \
  -s ai-data-analyst-api-key \
  -w "your-api-key-here"

# Retrieve
security find-generic-password \
  -a $USER \
  -s ai-data-analyst-api-key \
  -w
```

**Linux (libsecret):**
```bash
# Install
sudo apt-get install libsecret-tools

# Store
secret-tool store \
  --label='AI Data Analyst API Key' \
  application ai-data-analyst \
  key api-key

# Retrieve
secret-tool lookup application ai-data-analyst key api-key
```

**Windows:**
```powershell
# Store
cmdkey /generic:"ai-data-analyst" /user:"api-key" /pass:"your-api-key"

# Retrieve
(New-Object System.Net.NetworkCredential("", (cmdkey /list:"ai-data-analyst"))).Password
```

**Pros:**
- Encrypted by OS
- Protected by system authentication
- Follows OS security standards

**Cons:**
- More complex setup
- Platform-specific

**Recommended for:** Production use, sensitive environments

#### Level 4: Secrets Management (Enterprise)

For enterprise deployments, use dedicated secrets management:

**HashiCorp Vault:**
```bash
vault kv put secret/ai-data-analyst api_key="your-key"
vault kv get -field=api_key secret/ai-data-analyst
```

**AWS Secrets Manager:**
```bash
aws secretsmanager create-secret \
  --name ai-data-analyst-api-key \
  --secret-string "your-key"
```

**Azure Key Vault:**
```bash
az keyvault secret set \
  --vault-name myKeyVault \
  --name ai-data-analyst-api-key \
  --value "your-key"
```

**Recommended for:** Enterprise deployments, CI/CD pipelines

## Implementation Examples

### Using Keychain Integration

Create a wrapper script `~/.local/bin/ada-secure`:

```bash
#!/bin/bash

# Retrieve API key from keychain
if [[ "$OSTYPE" == "darwin"* ]]; then
  # macOS
  export OPENROUTER_API_KEY=$(security find-generic-password -a $USER -s ai-data-analyst-api-key -w)
elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
  # Linux
  export OPENROUTER_API_KEY=$(secret-tool lookup application ai-data-analyst key api-key)
fi

# Run the CLI
ai-data-analyst "$@"
```

Make it executable:
```bash
chmod +x ~/.local/bin/ada-secure
```

Use it:
```bash
ada-secure analyze data.csv
```

### CI/CD Integration

**GitHub Actions:**
```yaml
name: Data Analysis

on: [push]

jobs:
  analyze:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Setup Node.js
        uses: actions/setup-node@v2
      - name: Install AI Data Analyst
        run: npm install -g @ai-tools/data-analyst
      - name: Run Analysis
        env:
          OPENROUTER_API_KEY: ${{ secrets.OPENROUTER_API_KEY }}
        run: |
          ai-data-analyst analyze data.csv -q "Generate report"
```

**GitLab CI:**
```yaml
analyze:
  script:
    - npm install -g @ai-tools/data-analyst
    - ai-data-analyst analyze data.csv -q "Generate report"
  variables:
    OPENROUTER_API_KEY: $OPENROUTER_API_KEY
```

## Security Checklist

- [ ] API keys never committed to version control
- [ ] `.env` files in `.gitignore`
- [ ] Config files have restrictive permissions (`chmod 600`)
- [ ] Using environment-specific keys (dev/staging/prod)
- [ ] API keys rotated regularly (every 90 days)
- [ ] API usage monitored for anomalies
- [ ] Keys stored in OS keychain or secrets manager for production
- [ ] Team members use individual API keys
- [ ] API key access logged and audited
- [ ] Emergency key revocation process in place

## File Permissions

Ensure config files have proper permissions:

```bash
# Config directory
chmod 700 ~/.ai-data-analyst

# Config file
chmod 600 ~/.ai-data-analyst/config.json

# Shell profile (if storing exports)
chmod 600 ~/.zshrc  # or ~/.bashrc
```

## API Key Rotation

### Recommended Schedule
- **Development**: Every 90 days
- **Production**: Every 30-60 days
- **Suspected compromise**: Immediately

### Rotation Process

1. Generate new API key in provider dashboard
2. Update configuration:
   ```bash
   ai-data-analyst setup
   ```
3. Test with new key:
   ```bash
   ai-data-analyst config
   ada analyze test.csv -q "test"
   ```
4. Revoke old key in provider dashboard
5. Update team/deployment configs

## Monitoring and Alerts

### OpenRouter
- Monitor usage at https://openrouter.ai/usage
- Set up spending limits
- Enable email alerts for unusual activity

### Anthropic
- Monitor usage at https://console.anthropic.com/
- Review API logs regularly
- Set up billing alerts

## Incident Response

If you suspect your API key has been compromised:

1. **Immediate Actions:**
   ```bash
   # Clear local config
   ai-data-analyst config --clear

   # Revoke key in provider dashboard
   # (Login to OpenRouter/Anthropic and delete the key)
   ```

2. **Investigation:**
   - Check API usage logs for unauthorized activity
   - Review recent git commits for accidental exposure
   - Check GitHub/GitLab for exposed secrets

3. **Recovery:**
   ```bash
   # Generate new API key
   # Run setup with new key
   ai-data-analyst setup
   ```

4. **Prevention:**
   - Review and update security practices
   - Implement stricter access controls
   - Consider upgrading to keychain storage

## Additional Resources

- [OWASP API Security Top 10](https://owasp.org/www-project-api-security/)
- [OpenRouter Security Best Practices](https://openrouter.ai/docs/security)
- [Anthropic Security Guidelines](https://docs.anthropic.com/security)

## Reporting Security Issues

If you discover a security vulnerability in this tool, please email:
**security@your-domain.com**

Do not open public GitHub issues for security vulnerabilities.
