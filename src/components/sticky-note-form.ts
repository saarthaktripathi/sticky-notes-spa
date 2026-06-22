import { LitElement, html, css } from 'lit'
import { customElement, state } from 'lit/decorators.js'

@customElement('sticky-note-form')
export class StickyNoteForm extends LitElement {
  static styles = css`
    :host {
      display: block;
    }

    .form-container {
      background: white;
      border-radius: 8px;
      padding: 1.5rem;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      margin: 0 1rem;
    }

    .form-title {
      font-size: 1.2rem;
      font-weight: 600;
      margin-bottom: 1rem;
      color: #333;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      margin-bottom: 1rem;
    }

    label {
      font-weight: 500;
      color: #555;
      font-size: 0.9rem;
    }

    input,
    textarea,
    select {
      padding: 0.75rem;
      border: 2px solid #e0e0e0;
      border-radius: 4px;
      font-family: inherit;
      font-size: 0.95rem;
      transition: border-color 0.2s;
    }

    input:focus,
    textarea:focus,
    select:focus {
      outline: none;
      border-color: #4a90e2;
      box-shadow: 0 0 0 3px rgba(74, 144, 226, 0.1);
    }

    textarea {
      resize: vertical;
      min-height: 100px;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }

    @media (max-width: 768px) {
      .form-row {
        grid-template-columns: 1fr;
      }
    }

    .char-counter {
      font-size: 0.8rem;
      color: #999;
      text-align: right;
    }

    .char-counter.warning {
      color: #f59e0b;
    }

    .char-counter.error {
      color: #ef4444;
    }

    .button-group {
      display: flex;
      gap: 0.5rem;
      margin-top: 1rem;
    }

    button {
      flex: 1;
      padding: 0.75rem 1.5rem;
      font-size: 1rem;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-weight: 500;
      transition: all 0.2s;
    }

    .submit-btn {
      background-color: #4a90e2;
      color: white;
    }

    .submit-btn:hover:not(:disabled) {
      background-color: #3675c3;
    }

    .submit-btn:active:not(:disabled) {
      transform: scale(0.98);
    }

    .submit-btn:disabled {
      background-color: #ccc;
      cursor: not-allowed;
    }

    .reset-btn {
      background-color: #e0e0e0;
      color: #333;
    }

    .reset-btn:hover {
      background-color: #d0d0d0;
    }

    .reset-btn:active {
      transform: scale(0.98);
    }
  `

  @state() private noteTitle = ''
  @state() private noteContent = ''
  @state() private noteColor: 'yellow' | 'blue' | 'green' | 'pink' | 'orange' = 'yellow'

  private handleTitleChange(e: Event) {
    const input = e.target as HTMLInputElement
    this.noteTitle = input.value.slice(0, 100)
  }

  private handleContentChange(e: Event) {
    const textarea = e.target as HTMLTextAreaElement
    this.noteContent = textarea.value.slice(0, 1000)
  }

  private handleColorChange(e: Event) {
    const select = e.target as HTMLSelectElement
    this.noteColor = select.value as any
  }

  private handleSubmit() {
    if (this.noteTitle.trim() && this.noteContent.trim()) {
      this.dispatchEvent(
        new CustomEvent('create-note', {
          detail: {
            title: this.noteTitle.trim(),
            content: this.noteContent.trim(),
            color: this.noteColor,
          },
        }),
      )
      this.resetForm()
    }
  }

  private resetForm() {
    this.noteTitle = ''
    this.noteContent = ''
    this.noteColor = 'yellow'
  }

  private getTitleCounterClass(): string {
    if (this.noteTitle.length > 90) return 'error'
    if (this.noteTitle.length > 80) return 'warning'
    return ''
  }

  private getContentCounterClass(): string {
    if (this.noteContent.length > 900) return 'error'
    if (this.noteContent.length > 800) return 'warning'
    return ''
  }

  render() {
    const isFilled = this.noteTitle.trim() && this.noteContent.trim()

    return html`
      <div class="form-container">
        <h2 class="form-title">✨ Create a New Note</h2>

        <div class="form-group">
          <label for="title">Title</label>
          <input
            id="title"
            type="text"
            .value=${this.noteTitle}
            @input=${this.handleTitleChange}
            placeholder="Enter note title..."
            maxlength="100"
          />
          <div class="char-counter ${this.getTitleCounterClass()}">
            ${this.noteTitle.length}/100
          </div>
        </div>

        <div class="form-group">
          <label for="content">Content</label>
          <textarea
            id="content"
            .value=${this.noteContent}
            @input=${this.handleContentChange}
            placeholder="Enter note content..."
            maxlength="1000"
          ></textarea>
          <div class="char-counter ${this.getContentCounterClass()}">
            ${this.noteContent.length}/1000
          </div>
        </div>

        <div class="form-group">
          <label for="color">Color</label>
          <select
            id="color"
            .value=${this.noteColor}
            @change=${this.handleColorChange}
          >
            <option value="yellow">🟨 Yellow</option>
            <option value="blue">🟦 Blue</option>
            <option value="green">🟩 Green</option>
            <option value="pink">🟧 Pink</option>
            <option value="orange">🟧 Orange</option>
          </select>
        </div>

        <div class="button-group">
          <button class="submit-btn" @click=${this.handleSubmit} ?disabled=${!isFilled}>
            Create Note
          </button>
          <button class="reset-btn" @click=${this.resetForm}>Clear</button>
        </div>
      </div>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'sticky-note-form': StickyNoteForm
  }
}
