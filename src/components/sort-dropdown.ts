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
      padding: 0.5rem 1rem;
      border: 2px solid #e0e0e0;
      border-radius: 4px;
      font-family: inherit;
      font-size: 0.95rem;
      background-color: white;
      cursor: pointer;
      transition: border-color 0.2s;
    }

    select:focus {
      outline: none;
      border-color: #4a90e2;
      box-shadow: 0 0 0 3px rgba(74, 144, 226, 0.1);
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
      new CustomEvent('sort', {
        detail: this.sortBy,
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
