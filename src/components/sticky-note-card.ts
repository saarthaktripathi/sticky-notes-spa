import { LitElement, html, css } from 'lit'
import { customElement, property } from 'lit/decorators.js'
import type { StickyNote } from '../types'

@customElement('sticky-note-card')
export class StickyNoteCard extends LitElement {
  @property({ type: Object }) note: StickyNote | null = null

  static styles = css`
    :host {
      display: block;
    }

    .card {
      background: white;
      border-radius: 8px;
      padding: 16px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      transition: all 0.2s ease;
      display: flex;
      gap: 12px;
      align-items: flex-start;
    }

    .card:hover {
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }

    .color-indicator {
      width: 4px;
      border-radius: 2px;
      min-height: 80px;
      margin-top: 2px;
    }

    .card-content {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .card-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 8px;
    }

    .title {
      font-size: 16px;
      font-weight: 600;
      color: #333333;
      margin: 0;
      word-break: break-word;
    }

    .menu-btn {
      background: none;
      border: none;
      font-size: 20px;
      color: #999;
      cursor: pointer;
      padding: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
    }

    .menu-btn:hover {
      color: #333;
    }

    .description {
      font-size: 14px;
      color: #666666;
      line-height: 1.4;
      margin: 0;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .card-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 13px;
      color: #666666;
      margin-top: 4px;
    }

    .due-date {
      display: flex;
      align-items: center;
      gap: 4px;
    }

    .status-badge {
      display: inline-block;
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 12px;
      font-weight: 500;
      background-color: #f0f0f0;
      color: #333333;
    }

    .status-badge.completed {
      background-color: #d4edda;
      color: #155724;
    }

    .status-badge.in-progress {
      background-color: #fff3cd;
      color: #856404;
    }

    .status-badge.overdue {
      background-color: #f8d7da;
      color: #721c24;
    }

    .progress-bar {
      width: 100%;
      height: 4px;
      background-color: #e0e0e0;
      border-radius: 2px;
      overflow: hidden;
      margin-top: 8px;
    }

    .progress-fill {
      height: 100%;
      background-color: #0891b2;
      transition: width 0.3s ease;
    }
  `

  private getStatusBadgeClass(status: string): string {
    switch (status) {
      case 'Completed':
        return 'completed'
      case 'In Progress':
        return 'in-progress'
      case 'Overdue':
        return 'overdue'
      default:
        return ''
    }
  }

  private formatDate(date: Date | null): string {
    if (!date) return ''
    if (!(date instanceof Date)) date = new Date(date)
    const day = String(date.getDate()).padStart(2, '0')
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const year = date.getFullYear()
    return `${day}/${month}/${year}`
  }

  private handleEdit() {
    this.dispatchEvent(
      new CustomEvent('edit-note', {
        detail: this.note,
        bubbles: true,
        composed: true,
      }),
    )
  }

  private handleDelete() {
    if (this.note && confirm('Are you sure you want to delete this note?')) {
      this.dispatchEvent(
        new CustomEvent('delete-note', {
          detail: this.note.id,
          bubbles: true,
          composed: true,
        }),
      )
    }
  }

  private handlePin() {
    this.dispatchEvent(
      new CustomEvent('toggle-pin', {
        detail: this.note?.id,
        bubbles: true,
        composed: true,
      }),
    )
  }

  render() {
    if (!this.note) return html``

    const colorMap: { [key: string]: string } = {
      '#FFE5B4': '#FFC107',
      '#B4D4FF': '#2196F3',
      '#B4FFB4': '#4CAF50',
      '#FFB4E5': '#E91E63',
      '#FFB4B4': '#F44336',
      '#E5E5E5': '#9E9E9E',
      '#666666': '#424242',
    }

    return html`
      <div class="card">
        <div class="color-indicator" style="background-color: ${colorMap[this.note.color] || '#FFD700'}"></div>

        <div class="card-content">
          <div class="card-header">
            <h3 class="title">${this.note.title}</h3>
            <button class="menu-btn" @click=${this.handleEdit} title="Edit">✏️</button>
          </div>

          <p class="description">${this.note.content}</p>

          <div class="card-footer">
            ${this.note.endDate
              ? html` <div class="due-date">📅 Due on: ${this.formatDate(this.note.endDate)}</div> `
              : html``}
            <span class="status-badge ${this.getStatusBadgeClass(this.note.status)}">${this.note.status}</span>
          </div>

          ${this.note.completePercentage > 0
            ? html`
                <div class="progress-bar">
                  <div class="progress-fill" style="width: ${this.note.completePercentage}%"></div>
                </div>
              `
            : html``}
        </div>
      </div>
    `
  }
}
