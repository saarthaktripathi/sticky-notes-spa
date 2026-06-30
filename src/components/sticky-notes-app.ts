import { LitElement, html, css } from 'lit'
import { customElement, state } from 'lit/decorators.js'
import type { StickyNote, SortOption } from '../types'
import './sticky-note-card'
import './task-form-modal'
import './search-bar'
import './sort-dropdown'

@customElement('sticky-notes-app')
export class StickyNotesApp extends LitElement {
  @state() private notes: StickyNote[] = []
  @state() private searchQuery = ''
  @state() private sortBy: SortOption = 'created'
  @state() private showModal = false
  @state() private editingNote: StickyNote | null = null
  @state() private deletedNote: StickyNote | null = null
  @state() private showUndoNotification = false

  static styles = css`
    :host {
      display: block;
      width: 100%;
      height: 100%;
      background-color: #ffffff;
    }

    .app-container {
      display: flex;
      flex-direction: column;
      height: 100%;
      max-height: 100vh;
    }

    .header {
      background: white;
      border-bottom: 1px solid #e0e0e0;
      padding: 16px 20px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
    }

    .header-left {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .header-title {
      font-size: 18px;
      font-weight: 600;
      color: #0891b2;
      margin: 0;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .header-icons {
      display: flex;
      gap: 8px;
    }

    .icon-btn {
      background: none;
      border: 1px solid #e0e0e0;
      width: 36px;
      height: 36px;
      border-radius: 6px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 18px;
      transition: all 0.2s ease;
    }

    .icon-btn:hover {
      background-color: #f5f5f5;
      border-color: #d0d0d0;
    }

    .controls {
      background: white;
      padding: 16px 20px;
      display: flex;
      gap: 12px;
      align-items: center;
      border-bottom: 1px solid #e0e0e0;
    }

    .search-wrapper {
      flex: 1;
      max-width: 400px;
    }

    .add-btn {
      background: none;
      border: none;
      width: 36px;
      height: 36px;
      border-radius: 50%;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 24px;
      transition: all 0.2s ease;
    }

    .add-btn:hover {
      background-color: #f0f0f0;
    }

    .notes-container {
      flex: 1;
      overflow-y: auto;
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 12px;
      color: #999999;
      padding: 60px 20px;
      text-align: center;
    }

    .empty-state-icon {
      font-size: 48px;
    }

    .empty-state-text {
      font-size: 16px;
      color: #999999;
    }

    .undo-notification {
      position: fixed;
      bottom: 20px;
      right: 20px;
      background: white;
      border-left: 4px solid #0891b2;
      padding: 16px 20px;
      border-radius: 6px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 12px;
      z-index: 500;
      animation: slideIn 0.3s ease;
    }

    @keyframes slideIn {
      from {
        transform: translateX(400px);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }

    .undo-text {
      font-size: 14px;
      color: #333333;
    }

    .undo-btn {
      background: #0891b2;
      color: white;
      border: none;
      padding: 6px 12px;
      border-radius: 4px;
      cursor: pointer;
      font-size: 12px;
      font-weight: 500;
      transition: background-color 0.2s ease;
    }

    .undo-btn:hover {
      background-color: #0e7490;
    }
  `

  constructor() {
    super()
    this.loadNotesFromStorage()
  }

  private loadNotesFromStorage() {
    try {
      const saved = localStorage.getItem('sticky-notes-v2')
      if (saved) {
        this.notes = JSON.parse(saved).map((note: any) => ({
          ...note,
          createdAt: new Date(note.createdAt),
          updatedAt: new Date(note.updatedAt),
          startDate: note.startDate ? new Date(note.startDate) : null,
          endDate: note.endDate ? new Date(note.endDate) : null,
        }))
      }
    } catch (err) {
      console.error('[v0] Error loading notes:', err)
    }
  }

  private saveNotesToStorage() {
    try {
      localStorage.setItem('sticky-notes-v2', JSON.stringify(this.notes))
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

    const sorted = [...filtered].sort((a, b) => {
      switch (this.sortBy) {
        case 'updated':
          return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
        case 'title':
          return a.title.localeCompare(b.title)
        case 'created':
        default:
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      }
    })

    // Pinned notes first
    return sorted.sort((a, b) => (b.isPinned ? 1 : 0) - (a.isPinned ? 1 : 0))
  }

  private handleOpenModal() {
    this.editingNote = null
    this.showModal = true
  }

  private handleCloseModal() {
    this.showModal = false
    this.editingNote = null
  }

  private handleSaveNote(event: any) {
    const detail = event.detail

    if (this.editingNote) {
      const index = this.notes.findIndex((n) => n.id === this.editingNote!.id)
      if (index !== -1) {
        this.notes[index] = {
          ...this.notes[index],
          title: detail.title,
          content: detail.content,
          color: detail.color,
          startDate: detail.startDate,
          endDate: detail.endDate,
          status: detail.status,
          completePercentage: detail.completePercentage,
          updatedAt: new Date(),
        }
      }
    } else {
      const newNote: StickyNote = {
        id: Date.now().toString(),
        title: detail.title,
        content: detail.content,
        color: detail.color,
        startDate: detail.startDate,
        endDate: detail.endDate,
        status: detail.status,
        completePercentage: detail.completePercentage,
        createdAt: new Date(),
        updatedAt: new Date(),
        isPinned: false,
      }
      this.notes = [newNote, ...this.notes]
    }

    this.saveNotesToStorage()
    this.handleCloseModal()
    this.requestUpdate()
  }

  private handleEditNote(event: any) {
    this.editingNote = event.detail
    this.showModal = true
  }

  private handleDeleteNote(event: any) {
    const id = event.detail
    const noteIndex = this.notes.findIndex((n) => n.id === id)
    if (noteIndex !== -1) {
      this.deletedNote = this.notes[noteIndex]
      this.notes.splice(noteIndex, 1)
      this.showUndoNotification = true
      this.saveNotesToStorage()
      this.requestUpdate()

      setTimeout(() => {
        this.showUndoNotification = false
        this.requestUpdate()
      }, 5000)
    }
  }

  private handleUndo() {
    if (this.deletedNote) {
      this.notes = [this.deletedNote, ...this.notes]
      this.saveNotesToStorage()
      this.showUndoNotification = false
      this.deletedNote = null
      this.requestUpdate()
    }
  }

  private handleTogglePin(event: any) {
    const id = event.detail
    const note = this.notes.find((n) => n.id === id)
    if (note) {
      note.isPinned = !note.isPinned
      this.saveNotesToStorage()
      this.requestUpdate()
    }
  }

  private handleSearch(event: any) {
    this.searchQuery = event.detail
    this.requestUpdate()
  }

  private handleSort(event: any) {
    this.sortBy = event.detail
    this.requestUpdate()
  }

  render() {
    const displayNotes = this.getFilteredAndSortedNotes()

    return html`
      <div class="app-container">
        <div class="header">
          <div class="header-left">
            <div class="header-title">
              <span>🛡️</span>
              <span>Sticky Notes</span>
            </div>
          </div>
          <div class="header-icons">
            <button class="icon-btn" title="Switch View">📋</button>
            <button class="icon-btn" title="Settings">⚙️</button>
          </div>
        </div>

        <div class="controls">
          <div class="search-wrapper">
            <search-bar @search-input=${this.handleSearch}></search-bar>
          </div>
          <sort-dropdown @sort-change=${this.handleSort}></sort-dropdown>
          <button class="add-btn" @click=${this.handleOpenModal} title="Add new note">+</button>
        </div>

        <div class="notes-container">
          ${displayNotes.length === 0
            ? html`
                <div class="empty-state">
                  <div class="empty-state-icon">📝</div>
                  <div class="empty-state-text">No notes yet! Create one to get started.</div>
                </div>
              `
            : displayNotes.map(
                (note) => html`
                  <sticky-note-card
                    .note=${note}
                    @edit-note=${this.handleEditNote}
                    @delete-note=${this.handleDeleteNote}
                    @toggle-pin=${this.handleTogglePin}
                  ></sticky-note-card>
                `,
              )}
        </div>
      </div>

      <task-form-modal
        .isOpen=${this.showModal}
        .editingNote=${this.editingNote}
        @close-modal=${this.handleCloseModal}
        @save-note=${this.handleSaveNote}
      ></task-form-modal>

      ${this.showUndoNotification
        ? html`
            <div class="undo-notification">
              <span class="undo-text">Note deleted</span>
              <button class="undo-btn" @click=${this.handleUndo}>Undo</button>
            </div>
          `
        : html``}
    `
  }
}
