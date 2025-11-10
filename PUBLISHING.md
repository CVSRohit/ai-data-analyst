# Publishing Guide

This guide walks you through publishing the AI Data Analyst package to npm.

## Prerequisites

1. **npm Account**: Create an account at [npmjs.com](https://www.npmjs.com/signup)
2. **npm CLI**: Ensure npm is installed (`npm --version`)
3. **Package Built**: Run `npm run build` successfully
4. **Tests Passing**: Ensure all tests pass
5. **Clean Git State**: Commit all changes

## Pre-Publishing Checklist

- [ ] Update version in `package.json`
- [ ] Update CHANGELOG with new features
- [ ] Build succeeds (`npm run build`)
- [ ] Test locally with `npm link`
- [ ] README is complete and accurate
- [ ] LICENSE file is present
- [ ] `.gitignore` excludes sensitive files
- [ ] `.npmignore` configured (optional)
- [ ] Update author and repository fields in `package.json`

## Update Package Metadata

Before publishing, update these fields in `package.json`:

```json
{
  "name": "@ai-tools/data-analyst",
  "author": "Your Name <your.email@example.com>",
  "repository": {
    "type": "git",
    "url": "https://github.com/yourusername/ai-data-analyst.git"
  },
  "homepage": "https://github.com/yourusername/ai-data-analyst#readme",
  "bugs": {
    "url": "https://github.com/yourusername/ai-data-analyst/issues"
  }
}
```

## Publishing Steps

### 1. Login to npm

```bash
npm login
```

Enter your npm credentials when prompted.

### 2. Verify Package Contents

Check what will be published:

```bash
npm pack --dry-run
```

This shows all files that will be included in the package.

### 3. Test Package Installation

Create a test directory and install locally:

```bash
mkdir test-install
cd test-install
npm install ../ai-data-analyst
npx ai-data-analyst models
cd ..
rm -rf test-install
```

### 4. Publish to npm

For first-time publishing a scoped package:

```bash
# Public package (free)
npm publish --access public

# Or private package (requires paid account)
npm publish --access restricted
```

For subsequent updates:

```bash
npm publish
```

### 5. Verify Publication

```bash
# Check on npm
npm view @ai-tools/data-analyst

# Install from npm
npm install -g @ai-tools/data-analyst

# Test
ai-data-analyst --version
```

## Version Management

Follow [Semantic Versioning](https://semver.org/):

- **Patch** (1.0.x): Bug fixes, minor changes
  ```bash
  npm version patch
  ```

- **Minor** (1.x.0): New features, backwards compatible
  ```bash
  npm version minor
  ```

- **Major** (x.0.0): Breaking changes
  ```bash
  npm version major
  ```

Each `npm version` command:
1. Updates `package.json` version
2. Creates a git commit
3. Creates a git tag

Then publish:

```bash
npm publish
git push && git push --tags
```

## Publishing Workflow Example

```bash
# 1. Make changes and test
npm run build
npm link
ada models  # Test locally

# 2. Update version
npm version patch  # or minor/major

# 3. Update CHANGELOG.md with changes

# 4. Commit changes
git add .
git commit -m "Release v1.0.1"

# 5. Publish
npm publish --access public

# 6. Push to GitHub
git push origin main
git push --tags

# 7. Create GitHub Release
# Go to https://github.com/yourusername/ai-data-analyst/releases
# Create a new release with the version tag
```

## CI/CD Integration

### GitHub Actions Auto-Publish

Create `.github/workflows/publish.yml`:

```yaml
name: Publish to npm

on:
  push:
    tags:
      - 'v*'

jobs:
  publish:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          registry-url: 'https://registry.npmjs.org'
      - run: npm ci
      - run: npm run build
      - run: npm publish --access public
        env:
          NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}
```

Add `NPM_TOKEN` to GitHub Secrets:
1. Generate token at https://www.npmjs.com/settings/tokens
2. Add to GitHub: Settings → Secrets → Actions → New repository secret

## Package Scope Options

### Option 1: Unscoped Package
```json
{
  "name": "ai-data-analyst"
}
```
- Simple name
- Must be globally unique
- May be harder to get desired name

### Option 2: Scoped Package (Recommended)
```json
{
  "name": "@yourusername/ai-data-analyst"
}
```
- Namespaced under your username/org
- Easier to get desired name
- More professional

## Troubleshooting

### Error: Package name already exists
```bash
# Use a scoped package name
npm init --scope=@yourusername
```

### Error: 402 Payment Required
```bash
# Scoped packages default to private (paid)
# Publish as public:
npm publish --access public
```

### Error: You must be logged in to publish
```bash
npm login
npm whoami  # Verify login
```

### Error: Version already published
```bash
# Increment version
npm version patch
npm publish
```

## Post-Publishing

1. **Test Installation**
   ```bash
   npm install -g @ai-tools/data-analyst
   ai-data-analyst models
   ```

2. **Update Documentation**
   - Update README with npm install instructions
   - Update GitHub repo description
   - Create release notes on GitHub

3. **Promote**
   - Share on social media
   - Post on relevant forums (Reddit, Hacker News)
   - Update your portfolio/website

4. **Monitor**
   - Check npm download stats: `npm view @ai-tools/data-analyst`
   - Monitor GitHub issues
   - Respond to community feedback

## Useful npm Commands

```bash
# Check what will be published
npm pack --dry-run

# Check package details
npm view @ai-tools/data-analyst

# Check download stats
npm view @ai-tools/data-analyst downloads

# Unpublish (within 72 hours)
npm unpublish @ai-tools/data-analyst@1.0.0

# Deprecate version
npm deprecate @ai-tools/data-analyst@1.0.0 "Please upgrade to 1.0.1"

# Check who's logged in
npm whoami

# List all versions
npm view @ai-tools/data-analyst versions
```

## Security

1. **Enable 2FA** on your npm account
2. **Use Access Tokens** instead of password for CI/CD
3. **Audit Dependencies** regularly:
   ```bash
   npm audit
   npm audit fix
   ```

## Maintenance

Regular maintenance tasks:

```bash
# Update dependencies
npm update
npm outdated

# Security audit
npm audit

# Test installation
npm pack
npm install -g ./ai-tools-data-analyst-1.0.0.tgz
```

## Resources

- [npm Publishing Guide](https://docs.npmjs.com/packages-and-modules/contributing-packages-to-the-registry)
- [Semantic Versioning](https://semver.org/)
- [npm CLI Documentation](https://docs.npmjs.com/cli/)
- [GitHub Actions for npm](https://docs.github.com/en/actions/publishing-packages/publishing-nodejs-packages)
