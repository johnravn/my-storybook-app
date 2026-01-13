# Storybook Component Showcase

This project showcases a component library built with React, TypeScript, Vite, and Storybook. It includes reusable components like Button, Card, Input, and Badge with comprehensive Storybook documentation.

## Getting Started

### Development

Run the development server:
```bash
npm run dev
```

Run Storybook locally:
```bash
npm run storybook
```

### Building Storybook

To build Storybook as a static site for deployment:
```bash
npm run build-storybook
```

This creates a `storybook-static` folder with all the static files ready to deploy.

## Deploying Storybook

There are several ways to deploy and share your Storybook:

### Option 1: Chromatic (Recommended - Official Storybook Hosting) ⭐

Chromatic is Storybook's official hosting platform and offers free publishing with automatic updates.

1. **Sign up for Chromatic:**
   - Go to [chromatic.com](https://www.chromatic.com/start)
   - Sign up with GitHub, GitLab, or Bitbucket
   - It's free for open source and personal projects

2. **Get your project token:**
   - After signing up, create a new project
   - Chromatic will provide you with a project token (looks like: `abc123def456`)

3. **Update the script in package.json:**
   - Replace `YOUR_PROJECT_TOKEN` in the `chromatic` script with your actual token
   - Or set it as an environment variable: `CHROMATIC_PROJECT_TOKEN`

4. **Publish to Chromatic:**
   ```bash
   npm run chromatic
   ```

   This will:
   - Build your Storybook
   - Upload it to Chromatic
   - Give you a shareable URL (e.g., `https://main--your-project.chromatic.com`)
   - Automatically update on every publish

5. **Optional: Set up CI/CD:**
   - Chromatic can automatically publish on every commit/push
   - Connect your Git repository in Chromatic settings
   - Add the Chromatic GitHub Action or similar for your CI/CD

**Benefits:**
- ✅ Free hosting
- ✅ Automatic updates
- ✅ Visual testing capabilities
- ✅ Shareable URLs
- ✅ No manual deployment needed

### Option 2: Netlify

1. **Build Storybook:**
   ```bash
   npm run build-storybook
   ```

2. **Deploy to Netlify:**
   - Go to [netlify.com](https://netlify.com) and sign up/login
   - Drag and drop the `storybook-static` folder to Netlify
   - Or connect your Git repository and set:
     - **Build command:** `npm run build-storybook`
     - **Publish directory:** `storybook-static`
   - Netlify will give you a shareable URL (e.g., `https://your-storybook.netlify.app`)

### Option 2: Vercel

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Deploy:**
   ```bash
   npm run build-storybook
   vercel --prod storybook-static
   ```

   Or connect your Git repo to Vercel and configure:
   - **Build Command:** `npm run build-storybook`
   - **Output Directory:** `storybook-static`

### Option 3: GitHub Pages

1. **Install gh-pages:**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Add to package.json scripts:**
   ```json
   "deploy-storybook": "npm run build-storybook && gh-pages -d storybook-static"
   ```

3. **Deploy:**
   ```bash
   npm run deploy-storybook
   ```

   Your Storybook will be available at: `https://yourusername.github.io/my-storybook-app`

### Option 4: Share Static Files Directly

1. **Build Storybook:**
   ```bash
   npm run build-storybook
   ```

2. **Share the folder:**
   - Zip the `storybook-static` folder
   - Share via email, cloud storage (Google Drive, Dropbox), or file sharing service
   - Recipient can open `index.html` in their browser

3. **Or use a simple HTTP server:**
   ```bash
   cd storybook-static
   npx serve
   ```
   This gives you a local URL to share on your network.

### Option 5: Storybook Cloud (Official)

Storybook offers a hosted service at [storybook.js.org](https://storybook.js.org). You can publish your Storybook there for free.

## Components

This project includes the following components:

- **Button** - Multiple variants (primary, secondary, danger, success) and sizes
- **Card** - Flexible card component with optional image, title, and footer
- **Input** - Form input with validation states and error messages
- **Badge** - Label component with various color variants and sizes

All components are fully documented in Storybook with interactive examples.

---

## React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
