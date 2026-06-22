import { LitElement, html, css } from 'lit'
import { customElement, state } from 'lit/decorators.js'

@customElement('sticky-notes-app')
export class StickyNotesApp extends LitElement {
  @state() notes: any[] = []
  static styles = css`
    :host {
      display: block;
      width: 100%;
      padding: 2rem;
      background: #f5f5f5;
    }

    .container {
      max-width: 1400px;
      margin: 0 auto;
    }

    .header {
      text-align: center;
      margin-bottom: 2rem;
    }

    .title {
      font-size: 2.5rem;
      font-weight: 700;
      margin: 0;
    }

    .board {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
      gap: 1.5rem;
    }

    .note {
      background: #fef3c7;
      padding: 1.5rem;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }

    .note-title {
      font-weight: 600;
      margin: 0 0 0.5rem 0;
    }

    .note-content {
      margin: 0;
    }

    .empty-state {
      text-align: center;
      color: #999;
      padding: 3rem;
    }
  `

  render() {
    return html`
      <div class="container">
        <div class="header">
          <h1 class="title">📌 Sticky Notes</h1>
        </div>

        <div class="board">
          <div class="empty-state">
            <div>📝</div>
            <div>No notes yet!</div>
          </div>
        </div>
      </div>
    `
  }
}
