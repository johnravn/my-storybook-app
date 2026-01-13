# Chromatic Setup Guide

## Quick Start

1. **Sign up for Chromatic:**
   - Visit [chromatic.com/start](https://www.chromatic.com/start)
   - Sign up with your GitHub, GitLab, or Bitbucket account
   - It's completely free for personal and open source projects

2. **Run the interactive setup:**
   ```bash
   npx chromatic --project-token
   ```
   
   This will:
   - Prompt you to enter your project token (you'll get this when you create a project on Chromatic)
   - Or you can run it interactively without a token and it will guide you

3. **First-time setup (interactive):**
   ```bash
   npx chromatic
   ```
   
   If you don't have a token set, Chromatic will:
   - Guide you through creating an account
   - Help you create a project
   - Provide you with a token
   - Save it for future use

4. **Publish your Storybook:**
   ```bash
   npm run chromatic
   ```

## Setting Your Project Token

You have several options:

### Option 1: Environment Variable (Recommended)
```bash
export CHROMATIC_PROJECT_TOKEN=your_token_here
npm run chromatic
```

### Option 2: Command Line Flag
```bash
npx chromatic --project-token=your_token_here
```

### Option 3: Config File
Create a `.chromaticrc.json` file:
```json
{
  "projectToken": "your_token_here"
}
```

### Option 4: Package.json Script
Update the script in `package.json`:
```json
"chromatic": "chromatic --project-token=your_token_here"
```

## What Happens When You Publish?

1. Chromatic builds your Storybook
2. Uploads it to their servers
3. Gives you a permanent, shareable URL
4. Updates automatically on each publish

## Your Storybook URL

After publishing, you'll get a URL like:
```
https://main--your-project-name.chromatic.com
```

You can share this URL with anyone - no login required!

## Automatic Publishing (CI/CD)

To automatically publish on every commit:

1. **GitHub Actions:**
   - Chromatic provides a GitHub Action
   - Add it to `.github/workflows/chromatic.yml`
   - It will publish on every push

2. **Other CI/CD:**
   - Chromatic works with any CI/CD system
   - Just run `npm run chromatic` in your build pipeline

## Need Help?

- [Chromatic Documentation](https://www.chromatic.com/docs)
- [Storybook + Chromatic Guide](https://storybook.js.org/tutorials/introduction-to-storybook/react/en/deploy/)
