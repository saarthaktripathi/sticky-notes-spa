import { LitElement, html, css } from 'lit'
import { customElement, state } from 'lit/decorators.js'
import type { SortOption } from '../types'

@customElement('sort-dropdown')
export class SortDropdown extends LitElement {
  static styles = css`
    :host {
      display: block;
    }

    .sort-container {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    .sort-label {
      font-weight: 500;
      color: #555;
      font-size: 0.95rem;
    }

    select {
      padding: 8px 12px;
      border: 1px solid #e0e0e0;
      border-radius: 6px;
      font-family: inherit;
      font-size: 14px;
      background-color: #f5f5f5;
      color: #333333;
      cursor: pointer;
      transition: all 0.2s;
    }

    select:focus {
      outline: none;
      border-color: #0891b2;
      background-color: #ffffff;
      box-shadow: 0 0 0 2px rgba(8, 145, 178, 0.1);
    }

    select:hover {
      border-color: #d0d0d0;
    }

    option {
      padding: 0.5rem;
    }
  `

  @state() private sortBy: SortOption = 'created'

  private handleSort(e: Event) {
    const select = e.target as HTMLSelectElement
    this.sortBy = select.value as SortOption
    this.dispatchEvent(
      new CustomEvent('sort-change', {
        detail: this.sortBy,
        bubbles: true,
        composed: true,
      }),
    )
  }

  render() {
    return html`
      <div class="sort-container">
        <label class="sort-label">Sort by:</label>
        <select .value=${this.sortBy} @change=${this.handleSort} aria-label="Sort notes by">
          <option value="created">📅 Created (Newest)</option>
          <option value="updated">✏️ Last Updated</option>
          <option value="title">🔤 Title (A-Z)</option>
        </select>
      </div>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'sort-dropdown': SortDropdown
  }
}
