import { LitElement, html, css } from 'lit'
import { customElement, property, state } from 'lit/decorators.js'
import type { StickyNote } from '../types'

@customElement('sticky-note-card')
export class StickyNoteCard extends LitElement {
  static styles = css`
    :host {
      display: block;
    }

    .card {
      border-radius: 8px;
      padding: 1.5rem;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      transition: all 0.2s ease-in-out;
      cursor: default;
      user-select: none;
      position: relative;
      display: flex;
      flex-direction: column;
      height: 100%;
      min-height: 300px;
    }

    .card:hover {
      transform: translateY(-4px);
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 0.5rem;
      margin-bottom: 1rem;
    }

    .title {
      font-size: 1.2rem;
      font-weight: 600;
      color: inherit;
      margin: 0;
      word-break: break-word;
      flex: 1;
    }

    .actions {
      display: flex;
      gap: 0.5rem;
    }

    button {
      background: rgba(0, 0, 0, 0.1);
      border: none;
      width: 32px;
      height: 32px;
      border-radius: 4px;
      cursor: pointer;
      font-size: 1.1rem;
      transition: all 0.2s;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    button:hover {
      background: rgba(0, 0, 0, 0.2);
    }

    button:active {
      transform: scale(0.95);
    }

    button:focus {
      outline: 2px solid #4a90e2;
      outline-offset: 2px;
    }

    .content {
      flex: 1;
      font-size: 0.95rem;
      line-height: 1.6;
      color: inherit;
      word-wrap: break-word;
      white-space: pre-wrap;
      margin-bottom: 1rem;
      overflow-y: auto;
      max-height: 200px;
    }

    .footer {
      font-size: 0.8rem;
      color: rgba(0, 0, 0, 0.5);
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-top: auto;
      padding-top: 1rem;
      border-top: 1px solid rgba(0, 0, 0, 0.1);
    }

    .timestamp {
      display: flex;
      flex-direction: column;
    }

    /* Color variants */
    .card.yellow {
      background-color: #fef3c7;
      color: #78350f;
    }

    .card.blue {
      background-color: #dbeafe;
      color: #1e3a8a;
    }

    .card.green {
      background-color: #dcfce7;
      color: #166534;
    }

    .card.pink {
      background-color: #fbcfe8;
      color: #831843;
    }

    .card.orange {
      background-color: #fed7aa;
      color: #7c2d12;
    }

    .pin-badge {
      position: absolute;
      top: 0.5rem;
      right: 0.5rem;
      font-size: 1.5rem;
      opacity: 0.6;
    }
  `

  @property({ type: Object })
  note!: StickyNote

  @state() private isEditing = false
  @state() private editTitle = ''
  @state() private editContent = ''
  @state() private editColor: 'yellow' | 'blue' | 'green' | 'pink' | 'orange' = 'yellow'

  connectedCallback() {
    super.connectedCallback()
    this.editTitle = this.note.title
    this.editContent = this.note.content
    this.editColor = this.note.color
  }

  private handleEdit() {
    this.isEditing = true
  }

  private handleSave() {
    this.dispatchEvent(
      new CustomEvent('update-note', {
        detail: {
          id: this.note.id,
          title: this.editTitle,
          content: this.editContent,
          color: this.editColor,
        },
      }),
    )
    this.isEditing = false
  }

  private handleCancel() {
    this.editTitle = this.note.title
    this.editContent = this.note.content
    this.editColor = this.note.color
    this.isEditing = false
  }

  private handleDelete() {
    if (confirm('Are you sure you want to delete this note?')) {
      this.dispatchEvent(
        new CustomEvent('delete-note', {
          detail: { id: this.note.id },
        }),
      )
    }
  }

  private handlePin() {
    this.dispatchEvent(
      new CustomEvent('toggle-pin', {
        detail: { id: this.note.id },
      }),
    )
  }

  private formatDate(date: Date): string {
    const today = new Date()
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)

    const dateOnly = new Date(date.getFullYear(), date.getMonth(), date.getDate())
    const todayOnly = new Date(today.getFullYear(), today.getMonth(), today.getDate())
    const yesterdayOnly = new Date(
      yesterday.getFullYear(),
      yesterday.getMonth(),
      yesterday.getDate(),
    )

    if (dateOnly.getTime() === todayOnly.getTime()) {
      return `Today at ${date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`
    } else if (dateOnly.getTime() === yesterdayOnly.getTime()) {
      return `Yesterday at ${date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`
    } else {
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: date.getFullYear() !== today.getFullYear() ? 'numeric' : undefined,
      })
    }
  }

  render() {
    if (this.isEditing) {
      return html`
        <div class="card ${this.editColor}">
          <div class="card-header">
            <input
              type="text"
              .value=${this.editTitle}
              @input=${(e: Event) =>
                (this.editTitle = (e.target as HTMLInputElement).value.slice(0, 100))}
              maxlength="100"
              style="
                font-size: 1.2rem;
                font-weight: 600;
                border: none;
                border-bottom: 2px solid currentColor;
                background: transparent;
                flex: 1;
                font-family: inherit;
                color: inherit;
              "
              placeholder="Note title"
            />
          </div>

          <textarea
            .value=${this.editContent}
            @input=${(e: Event) =>
              (this.editContent = (e.target as HTMLTextAreaElement).value.slice(0, 1000))}
            maxlength="1000"
            style="
              flex: 1;
              border: none;
              background: transparent;
              font-family: inherit;
              color: inherit;
              font-size: 0.95rem;
              resize: none;
              margin-bottom: 1rem;
            "
            placeholder="Note content"
          ></textarea>

          <div class="footer">
            <div>
              <label style="display: flex; gap: 0.5rem; align-items: center;">
                Color:
                <select
                  .value=${this.editColor}
                  @change=${(e: Event) =>
                    (this.editColor = (e.target as HTMLSelectElement).value as any)}
                  style="padding: 0.25rem; border-radius: 4px;"
                >
                  <option value="yellow">🟨 Yellow</option>
                  <option value="blue">🟦 Blue</option>
                  <option value="green">🟩 Green</option>
                  <option value="pink">🟧 Pink</option>
                  <option value="orange">🟧 Orange</option>
                </select>
              </label>
            </div>
            <div class="actions">
              <button @click=${this.handleSave} title="Save changes">✓</button>
              <button @click=${this.handleCancel} title="Cancel editing">✕</button>
            </div>
          </div>
        </div>
      `
    }

    return html`
      <div class="card ${this.note.color}">
        ${this.note.isPinned ? html`<div class="pin-badge">📌</div>` : ''}

        <div class="card-header">
          <h3 class="title">${this.note.title}</h3>
          <div class="actions">
            <button @click=${this.handlePin} title="Pin/unpin note">
              ${this.note.isPinned ? '📌' : '📍'}
            </button>
            <button @click=${this.handleEdit} title="Edit note">✏️</button>
            <button @click=${this.handleDelete} title="Delete note">🗑️</button>
          </div>
        </div>

        <div class="content">${this.note.content}</div>

        <div class="footer">
          <div class="timestamp">
            <span title="Created: ${this.note.createdAt.toLocaleString()}">
              Created: ${this.formatDate(this.note.createdAt)}
            </span>
            ${this.note.createdAt.getTime() !== this.note.updatedAt.getTime()
              ? html`
                  <span title="Updated: ${this.note.updatedAt.toLocaleString()}">
                    Updated: ${this.formatDate(this.note.updatedAt)}
                  </span>
                `
              : ''}
          </div>
        </div>
      </div>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'sticky-note-card': StickyNoteCard
  }
}
