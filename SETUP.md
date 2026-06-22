# Setup Guide for Sticky Notes App

## Getting Started on Your Laptop

### Step 1: Download the Project

**Option A: Download as ZIP from v0**
- Click the three dots menu in the top-right of v0
- Select "Download ZIP"
- Extract to your desired folder

**Option B: Clone from GitHub (if you have it configured)**
- Follow your repository instructions

**Option C: Manual copy**
- Copy all project files to your laptop

### Step 2: Install Node.js

If you don't have Node.js installed:
1. Visit https://nodejs.org/
2. Download the LTS (Long-Term Support) version
3. Run the installer and follow the prompts
4. Verify installation:
   ```bash
   node --version
   npm --version
   ```

### Step 3: Choose Your Package Manager

The project works with any of these:

- **npm** (comes with Node.js)
- **pnpm** (recommended, faster) - `npm install -g pnpm`
- **yarn** - `npm install -g yarn`
- **bun** - https://bun.sh

### Step 4: Install Dependencies

Navigate to the project folder in your terminal and run:

```bash
# Using npm
npm install

# Using pnpm (recommended)
pnpm install

# Using yarn
yarn install

# Using bun
bun install
```

This downloads all required packages (~300-500MB typically).

### Step 5: Start the Development Server

```bash
# Using npm
npm run dev

# Using pnpm
pnpm dev

# Using yarn
yarn dev

# Using bun
bun run dev
```

The terminal will show something like:
```
  VITE v5.x.x  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### Step 6: Open in Browser

Click the link or manually open:
```
http://localhost:5173
```

Your sticky notes app is now running! 🎉

## Available Commands

```bash
# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Preview the production build locally
npm run preview
```

## Troubleshooting

### Port Already in Use
If you see "Port XXXX is in use", Vite will automatically try the next port. Check the terminal output for the actual URL.

### Dependencies Won't Install
Try clearing the cache:
```bash
# npm
npm cache clean --force
npm install

# pnpm
pnpm store prune
pnpm install

# yarn
yarn cache clean
yarn install
```

### Module Not Found Errors
Make sure you ran `npm install` (or equivalent) in the project directory, not in a parent folder.

### Can't Find Vite or TypeScript
These must be installed as dev dependencies. Try:
```bash
npm install
npm run dev
```

## System Requirements

- Node.js 18.0.0 or higher
- 500MB free disk space
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection (only needed for initial setup)

## Next Steps

Once running, you can:
- Create and manage your sticky notes
- Customize colors and organization
- Toggle dark mode
- Export/backup by copying localStorage data
- Modify the code and see changes instantly with hot reload

## Project Structure Reminder

```
sticky-notes-app/
├── src/                    # Source code
│   ├── main.ts            # Entry point
│   ├── components/        # Web components
│   ├── types.ts           # TypeScript definitions
│   └── ...
├── index.html             # HTML template
├── vite.config.ts         # Build configuration
├── tsconfig.json          # TypeScript configuration
├── package.json           # Dependencies list
└── README.md              # Full documentation
```

## Questions?

Check the README.md for full documentation and feature descriptions.

Enjoy your sticky notes app! 📝
