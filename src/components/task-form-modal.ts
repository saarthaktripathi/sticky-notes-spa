import { LitElement, html, css } from 'lit'
import { customElement, state, property } from 'lit/decorators.js'
import { StickyNote } from '../types'

@customElement('task-form-modal')
export class TaskFormModal extends LitElement {
  @property({ type: Boolean }) isOpen = false
  @property({ type: Object }) editingNote: StickyNote | null = null

  @state() private noteTitle = ''
  @state() private noteContent = ''
  @state() private startDate = ''
  @state() private endDate = ''
  @state() private status: 'Not Started' | 'In Progress' | 'Completed' | 'Overdue' = 'Not Started'
  @state() private completePercentage = 0
  @state() private selectedColor = '#FFE5B4'

  static styles = css`
    :host {
      --overlay-bg: rgba(0, 0, 0, 0.5);
      --modal-bg: #ffffff;
      --modal-shadow: 0 4px 20px rgba(0, 0, 0, 0.15);
      --border-color: #e0e0e0;
      --text-primary: #333333;
      --text-secondary: #666666;
      --input-bg: #f5f5f5;
      --accent-color: #0891b2;
    }

    .overlay {
      display: none;
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: var(--overlay-bg);
      z-index: 1000;
    }

    .overlay.open {
      display: block;
    }

    .modal {
      display: none;
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background-color: var(--modal-bg);
      border-radius: 8px;
      box-shadow: var(--modal-shadow);
      z-index: 1001;
      max-width: 500px;
      width: 90%;
      max-height: 90vh;
      overflow-y: auto;
    }

    .modal.open {
      display: flex;
      flex-direction: column;
    }

    .modal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 24px;
      border-bottom: 1px solid var(--border-color);
    }

    .modal-title {
      font-size: 18px;
      font-weight: 600;
      color: var(--text-primary);
      margin: 0;
    }

    .close-btn {
      background: none;
      border: none;
      font-size: 24px;
      color: var(--text-secondary);
      cursor: pointer;
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
    }

    .close-btn:hover {
      color: var(--text-primary);
    }

    .modal-content {
      padding: 24px;
      display: flex;
      flex-direction: column;
      gap: 20px;
      flex: 1;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .form-group label {
      font-size: 14px;
      font-weight: 500;
      color: var(--text-primary);
    }

    .required::after {
      content: ' *';
      color: #ef4444;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }

    input[type="text"],
    input[type="date"],
    select,
    textarea {
      padding: 10px 12px;
      border: 1px solid var(--border-color);
      border-radius: 6px;
      font-size: 14px;
      font-family: inherit;
      background-color: var(--input-bg);
      color: var(--text-primary);
    }

    input[type="text"]::placeholder,
    textarea::placeholder {
      color: var(--text-secondary);
    }

    input[type="text"]:focus,
    input[type="date"]:focus,
    select:focus,
    textarea:focus {
      outline: none;
      border-color: var(--accent-color);
      background-color: #ffffff;
    }

    textarea {
      min-height: 100px;
      resize: vertical;
    }

    .color-picker {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      gap: 8px;
    }

    .color-option {
      width: 40px;
      height: 40px;
      border-radius: 6px;
      border: 2px solid transparent;
      cursor: pointer;
      position: relative;
      transition: all 0.2s ease;
    }

    .color-option:hover {
      transform: scale(1.1);
    }

    .color-option.selected {
      border-color: var(--text-primary);
      box-shadow: 0 0 0 2px var(--modal-bg), 0 0 0 4px var(--text-primary);
    }

    .color-option.selected::after {
      content: '✓';
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      font-size: 20px;
      font-weight: bold;
      color: #333;
    }

    .color-1 { background-color: #FFE5B4; }
    .color-2 { background-color: #B4D4FF; }
    .color-3 { background-color: #B4FFB4; }
    .color-4 { background-color: #FFB4E5; }
    .color-5 { background-color: #FFB4B4; }
    .color-6 { background-color: #E5E5E5; }
    .color-7 { background-color: #666666; }

    .percentage-input {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .percentage-input input {
      flex: 1;
    }

    .percentage-unit {
      font-size: 14px;
      color: var(--text-secondary);
      min-width: 30px;
    }

    .modal-footer {
      display: flex;
      justify-content: flex-end;
      gap: 12px;
      padding: 24px;
      border-top: 1px solid var(--border-color);
      background-color: #fafafa;
    }

    .btn {
      padding: 10px 24px;
      border: none;
      border-radius: 6px;
      font-size: 14px;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .btn-cancel {
      background-color: transparent;
      color: var(--accent-color);
      border: 1px solid var(--border-color);
    }

    .btn-cancel:hover {
      background-color: var(--input-bg);
    }

    .btn-create {
      background-color: var(--accent-color);
      color: white;
    }

    .btn-create:hover {
      background-color: #0e7490;
    }

    .btn-create:disabled {
      background-color: #d0d0d0;
      cursor: not-allowed;
    }
  `

  connectedCallback() {
    super.connectedCallback()
    this.resetForm()
  }

  updated(changedProperties: any) {
    if (changedProperties.has('editingNote') && this.editingNote) {
      this.loadNoteData()
    }
  }

  private loadNoteData() {
    if (!this.editingNote) return
    this.noteTitle = this.editingNote.title
    this.noteContent = this.editingNote.content
    this.startDate = this.editingNote.startDate ? this.formatDateForInput(this.editingNote.startDate) : ''
    this.endDate = this.editingNote.endDate ? this.formatDateForInput(this.editingNote.endDate) : ''
    this.status = this.editingNote.status
    this.completePercentage = this.editingNote.completePercentage
    this.selectedColor = this.editingNote.color
  }

  private formatDateForInput(date: Date): string {
    if (!(date instanceof Date)) date = new Date(date)
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  }

  private resetForm() {
    this.noteTitle = ''
    this.noteContent = ''
    this.startDate = ''
    this.endDate = ''
    this.status = 'Not Started'
    this.completePercentage = 0
    this.selectedColor = '#FFE5B4'
  }

  private handleClose() {
    this.dispatchEvent(new CustomEvent('close-modal', { bubbles: true, composed: true }))
  }

  private handleSubmit() {
    if (!this.noteTitle.trim() || !this.noteContent.trim()) {
      alert('Please fill in all required fields')
      return
    }

    const startDate = this.startDate ? new Date(this.startDate) : null
    const endDate = this.endDate ? new Date(this.endDate) : null

    this.dispatchEvent(
      new CustomEvent('save-note', {
        detail: {
          title: this.noteTitle.trim(),
          content: this.noteContent.trim(),
          startDate,
          endDate,
          status: this.status,
          completePercentage: this.completePercentage,
          color: this.selectedColor,
        },
        bubbles: true,
        composed: true,
      }),
    )
  }

  private handleColorSelect(color: string) {
    this.selectedColor = color
  }

  render() {
    const colors = ['#FFE5B4', '#B4D4FF', '#B4FFB4', '#FFB4E5', '#FFB4B4', '#E5E5E5', '#666666']

    return html`
      <div class="overlay ${this.isOpen ? 'open' : ''}" @click=${this.handleClose}></div>

      <div class="modal ${this.isOpen ? 'open' : ''}">
        <div class="modal-header">
          <h2 class="modal-title">${this.editingNote ? 'Edit Task' : 'Create Task'}</h2>
          <button class="close-btn" @click=${this.handleClose}>×</button>
        </div>

        <div class="modal-content">
          <div class="form-group">
            <label class="required">Subject</label>
            <input
              type="text"
              .value=${this.noteTitle}
              @input=${(e: Event) => {
                this.noteTitle = (e.target as HTMLInputElement).value
              }}
              placeholder="Label"
            />
          </div>

          <div class="form-group">
            <label>Description</label>
            <textarea
              .value=${this.noteContent}
              @input=${(e: Event) => {
                this.noteContent = (e.target as HTMLTextAreaElement).value
              }}
              placeholder="Enter description..."
            ></textarea>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label>Start Date</label>
              <input
                type="date"
                .value=${this.startDate}
                @input=${(e: Event) => {
                  this.startDate = (e.target as HTMLInputElement).value
                }}
              />
            </div>
            <div class="form-group">
              <label>End Date</label>
              <input
                type="date"
                .value=${this.endDate}
                @input=${(e: Event) => {
                  this.endDate = (e.target as HTMLInputElement).value
                }}
              />
            </div>
          </div>

          <div class="form-row">
            <div class="form-group">
              <label>Status</label>
              <select
                .value=${this.status}
                @change=${(e: Event) => {
                  this.status = (e.target as HTMLSelectElement).value as any
                }}
              >
                <option value="Not Started">Not Started</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
                <option value="Overdue">Overdue</option>
              </select>
            </div>
            <div class="form-group">
              <label>Complete %</label>
              <div class="percentage-input">
                <input
                  type="number"
                  min="0"
                  max="100"
                  .value=${this.completePercentage.toString()}
                  @input=${(e: Event) => {
                    const val = parseInt((e.target as HTMLInputElement).value) || 0
                    this.completePercentage = Math.min(100, Math.max(0, val))
                  }}
                />
                <span class="percentage-unit">%</span>
              </div>
            </div>
          </div>

          <div class="form-group">
            <label>Color Code</label>
            <div class="color-picker">
              ${colors.map(
                (color, idx) => html`
                  <div
                    class="color-option color-${idx + 1} ${this.selectedColor === color ? 'selected' : ''}"
                    @click=${() => this.handleColorSelect(color)}
                    role="button"
                    tabindex="0"
                  ></div>
                `,
              )}
            </div>
          </div>
        </div>

        <div class="modal-footer">
          <button class="btn btn-cancel" @click=${this.handleClose}>Cancel</button>
          <button class="btn btn-create" @click=${this.handleSubmit}>
            ${this.editingNote ? 'Update' : 'Create'}
          </button>
        </div>
      </div>
    `
  }
}
