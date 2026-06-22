# Sticky Notes App

A beautiful, modern sticky notes application built with Lit, Vite, and TypeScript. Create, organize, search, and manage your notes with ease.

## Features

- 📝 **Create Notes** - Add notes with titles (up to 100 chars) and content (up to 1000 chars)
- 🎨 **Color Selection** - Choose from 5 colors: Yellow, Blue, Green, Pink, Orange
- 📌 **Pin Notes** - Keep important notes at the top
- 🔍 **Search** - Real-time search across note titles and content
- 📊 **Sort** - Sort by creation date, last updated, or alphabetically
- ✏️ **Edit Notes** - Modify existing notes
- 🗑️ **Delete with Undo** - Delete notes with 5-second undo window
- 🌙 **Dark Mode** - Toggle between light and dark themes
- 💾 **Auto-Save** - All notes persisted to localStorage
- 📱 **Responsive Design** - Works on desktop and tablet

## Tech Stack

- **Lit 3.x** - Lightweight Web Components library
- **Vite 5.x** - Fast build tool and dev server
- **TypeScript** - Type-safe JavaScript
- **CSS Grid** - Responsive layout

## Quick Start

### Prerequisites
- Node.js (v18+)
- npm, yarn, pnpm, or bun

### Installation

1. **Clone or download the project**
   ```bash
   cd sticky-notes-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   # or
   yarn install
   # or
   bun install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   pnpm dev
   ```

   The app will open at `http://localhost:5173` (or next available port)

4. **Build for production**
   ```bash
   npm run build
   # or
   pnpm build
   ```

   The optimized build will be in the `dist/` folder

5. **Preview the production build**
   ```bash
   npm run preview
   # or
   pnpm preview
   ```

## Project Structure

```
src/
├── main.ts                          # Entry point - imports all components
├── types.ts                         # TypeScript type definitions
├── components/
│   ├── sticky-notes-app.ts         # Main app component
│   ├── sticky-note-card.ts         # Individual note card component
│   ├── sticky-note-form.ts         # Note creation form component
│   ├── search-bar.ts               # Search functionality
│   └── sort-dropdown.ts            # Sort options
├── index.html                       # HTML template
└── vite.config.ts                  # Vite configuration
```

## How to Use

1. **Create a Note**
   - Enter a title and content in the form
   - Choose a color from the dropdown
   - Click "Create Note"

2. **Search Notes**
   - Type in the search bar to filter notes by title or content
   - Search is case-insensitive and real-time

3. **Sort Notes**
   - Use the sort dropdown to organize by:
     - Creation date (newest first)
     - Last updated date
     - Title (alphabetically)

4. **Pin a Note**
   - Click the pin icon (📍) to pin a note
   - Pinned notes (📌) appear at the top

5. **Edit a Note**
   - Click the edit icon (✏️) on a note to modify it

6. **Delete a Note**
   - Click the delete icon (🗑️)
   - Confirm the deletion in the dialog
   - Use "Undo" within 5 seconds to restore

7. **Dark Mode**
   - Toggle the moon/sun icon (🌙/☀️) in the top right

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Notes

- All data is stored locally in your browser's localStorage
- Clearing browser data will delete all notes
- Notes are not synced across devices
- The app works offline once loaded

## Development

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Create optimized production build
- `npm run preview` - Preview production build locally

### TypeScript Configuration

The project uses `useDefineForClassFields: false` to ensure Lit decorators work correctly. This is important for the `@state()` and `@customElement()` decorators.

## License

MIT

## Contributing

Feel free to fork, modify, and use this project as you like!
