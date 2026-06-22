import { LitElement, html, css } from 'lit'
import { customElement, property, state } from 'lit/decorators.js'
import './sticky-note-card'
import './sticky-note-form'
import './search-bar'
import './sort-dropdown'

interface StickyNote {
  id: string
  title: string
  content: string
  color: 'yellow' | 'blue' | 'green' | 'pink' | 'orange'
  createdAt: Date
  updatedAt: Date
  isPinned: boolean
}

type SortOption = 'created' | 'updated' | 'title'

@customElement('sticky-notes-app')
export class StickyNotesApp extends LitElement {
  static styles = css`
    :host {
      display: block;
      width: 100%;
      padding: 2rem 1rem;
      background-color: #f5f5f5;
    }

    .container {
      max-width: 1400px;
      margin: 0 auto;
      display: flex;
      flex-direction: column;
      gap: 2rem;
    }

    .header {
      text-align: center;
    }

    .title {
      font-size: 2.5rem;
      font-weight: 700;
      color: #1a1a1a;
      margin-bottom: 0.5rem;
    }

    .subtitle {
      font-size: 1rem;
      color: #666;
      margin: 0;
    }

    .controls {
      display: flex;
      gap: 1rem;
      flex-wrap: wrap;
      justify-content: center;
      align-items: center;
    }

    .board {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1.5rem;
    }

    .empty-state {
      grid-column: 1 / -1;
      text-align: center;
      padding: 3rem 1rem;
      color: #999;
    }

    .empty-state-icon {
      font-size: 3rem;
      margin-bottom: 1rem;
    }

    .undo-notification {
      position: fixed;
      bottom: 2rem;
      right: 2rem;
      background: white;
      border-left: 4px solid #4a90e2;
      padding: 1rem;
      border-radius: 4px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
      z-index: 1000;
    }

    .undo-btn {
      background: #4a90e2;
      color: white;
      border: none;
      padding: 0.5rem 1rem;
      border-radius: 4px;
      cursor: pointer;
      font-size: 0.9rem;
    }

    .undo-btn:hover {
      background: #3675c3;
    }
  `

  @state() private notes: StickyNote[] = []
  @state() private searchQuery = ''
  @state() private sortBy: SortOption = 'created'
  @state() private deletedNotes: StickyNote[] = []
  @state() private darkMode = false

  constructor() {
    super()
    this.loadNotes()
  }

  private loadNotes() {
    try {
      const saved = localStorage.getItem('sticky-notes')
      if (saved) {
        this.notes = JSON.parse(saved).map((note: any) => ({
          ...note,
          createdAt: new Date(note.createdAt),
          updatedAt: new Date(note.updatedAt),
        }))
      }
    } catch (err) {
      console.error('[v0] Error loading notes:', err)
    }
  }

  private saveNotes() {
    try {
      localStorage.setItem('sticky-notes', JSON.stringify(this.notes))
    } catch (err) {
      console.error('[v0] Error saving notes:', err)
    }
  }

  private getFilteredAndSortedNotes(): StickyNote[] {
    let filtered = this.notes.filter(
      (note) =>
        note.title.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
        note.content.toLowerCase().includes(this.searchQuery.toLowerCase()),
    )

    const pinned = filtered.filter((n) => n.isPinned)
    const unpinned = filtered.filter((n) => !n.isPinned)

    const sortFn = (a: StickyNote, b: StickyNote) => {
      switch (this.sortBy) {
        case 'title':
          return a.title.localeCompare(b.title)
        case 'updated':
          return b.updatedAt.getTime() - a.updatedAt.getTime()
        case 'created':
        default:
          return b.createdAt.getTime() - a.createdAt.getTime()
      }
    }

    return [...pinned.sort(sortFn), ...unpinned.sort(sortFn)]
  }

  private handleCreateNote(event: CustomEvent) {
    const { title, content, color } = event.detail
    const newNote: StickyNote = {
      id: Date.now().toString(),
      title,
      content,
      color,
      createdAt: new Date(),
      updatedAt: new Date(),
      isPinned: false,
    }
    this.notes = [...this.notes, newNote]
    this.saveNotes()
  }

  private handleDeleteNote(event: CustomEvent) {
    const { id } = event.detail
    const note = this.notes.find((n) => n.id === id)
    if (note) {
      this.notes = this.notes.filter((n) => n.id !== id)
      this.deletedNotes = [note]
      this.saveNotes()
      setTimeout(() => {
        this.deletedNotes = []
      }, 5000)
    }
  }

  private handleUpdateNote(event: CustomEvent) {
    const { id, title, content, color } = event.detail
    this.notes = this.notes.map((n) =>
      n.id === id
        ? {
            ...n,
            title,
            content,
            color,
            updatedAt: new Date(),
          }
        : n,
    )
    this.saveNotes()
  }

  private handleTogglePin(event: CustomEvent) {
    const { id } = event.detail
    this.notes = this.notes.map((n) =>
      n.id === id ? { ...n, isPinned: !n.isPinned } : n,
    )
    this.saveNotes()
  }

  private handleSearch(event: CustomEvent) {
    this.searchQuery = event.detail
  }

  private handleSort(event: CustomEvent) {
    this.sortBy = event.detail
  }

  private handleUndelete() {
    if (this.deletedNotes.length > 0) {
      this.notes = [...this.notes, ...this.deletedNotes]
      this.deletedNotes = []
      this.saveNotes()
    }
  }

  private toggleDarkMode() {
    this.darkMode = !this.darkMode
    document.documentElement.style.colorScheme = this.darkMode ? 'dark' : 'light'
  }

  render() {
    const filteredNotes = this.getFilteredAndSortedNotes()

    return html`
      <div class="container">
        <div class="header">
          <h1 class="title">📌 Sticky Notes</h1>
          <p class="subtitle">Keep track of your thoughts and ideas</p>
        </div>

        <div class="controls">
          <search-bar @search=${this.handleSearch}></search-bar>
          <sort-dropdown @sort=${this.handleSort}></sort-dropdown>
          <button
            @click=${() => this.toggleDarkMode()}
            style="padding: 0.5rem 1rem; border: none; border-radius: 4px; cursor: pointer;"
          >
            ${this.darkMode ? '☀️' : '🌙'}
          </button>
        </div>

        <sticky-note-form @create-note=${this.handleCreateNote}></sticky-note-form>

        <div class="board">
          ${filteredNotes.length === 0
            ? html`
                <div class="empty-state">
                  <div class="empty-state-icon">📝</div>
                  <div>
                    ${this.searchQuery
                      ? 'No notes match your search'
                      : 'No notes yet. Create one to get started!'}
                  </div>
                </div>
              `
            : filteredNotes.map(
                (note) => html`
                  <sticky-note-card
                    .note=${note}
                    @delete-note=${this.handleDeleteNote}
                    @update-note=${this.handleUpdateNote}
                    @toggle-pin=${this.handleTogglePin}
                  ></sticky-note-card>
                `,
              )}
        </div>

        ${this.deletedNotes.length > 0
          ? html`
              <div class="undo-notification">
                <div>Note deleted. You can undo this action.</div>
                <button class="undo-btn" @click=${this.handleUndelete}>Undo</button>
              </div>
            `
          : ''}
      </div>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'sticky-notes-app': StickyNotesApp
  }
}
