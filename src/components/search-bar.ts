import { LitElement, html, css } from 'lit'
import { customElement, state } from 'lit/decorators.js'

@customElement('search-bar')
export class SearchBar extends LitElement {
  static styles = css`
    :host {
      display: block;
    }

    .search-container {
      position: relative;
      width: 300px;
    }

    @media (max-width: 768px) {
      .search-container {
        width: 100%;
      }
    }

    .search-wrapper {
      display: flex;
      align-items: center;
      background: #f5f5f5;
      border: 1px solid #e0e0e0;
      border-radius: 6px;
      padding: 8px 12px;
      transition: all 0.2s;
    }

    .search-wrapper:focus-within {
      border-color: #0891b2;
      background-color: #ffffff;
      box-shadow: 0 0 0 2px rgba(8, 145, 178, 0.1);
    }

    .search-icon {
      margin: 0 0.5rem;
      font-size: 1.2rem;
      color: #999;
    }

    input {
      flex: 1;
      border: none;
      background: transparent;
      font-size: 14px;
      font-family: inherit;
      color: #333333;
    }

    input:focus {
      outline: none;
    }

    input::placeholder {
      color: #999999;
    }

    .clear-btn {
      background: none;
      border: none;
      cursor: pointer;
      padding: 0 0.5rem;
      font-size: 1.1rem;
      color: #999;
      transition: color 0.2s;
      display: none;
    }

    .clear-btn:hover {
      color: #333;
    }

    .clear-btn.visible {
      display: block;
    }
  `

  @state() private query = ''

  private handleInput(e: Event) {
    const input = e.target as HTMLInputElement
    this.query = input.value
    this.dispatchEvent(
      new CustomEvent('search-input', {
        detail: this.query,
        bubbles: true,
        composed: true,
      }),
    )
  }

  private handleClear() {
    this.query = ''
    this.dispatchEvent(
      new CustomEvent('search', {
        detail: '',
      }),
    )
  }

  render() {
    return html`
      <div class="search-container">
        <div class="search-wrapper">
          <span class="search-icon">🔍</span>
          <input
            type="text"
            .value=${this.query}
            @input=${this.handleInput}
            placeholder="Search notes..."
            aria-label="Search notes"
          />
          <button
            class="clear-btn ${this.query ? 'visible' : ''}"
            @click=${this.handleClear}
            title="Clear search"
            aria-label="Clear search"
          >
            ✕
          </button>
        </div>
      </div>
    `
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'search-bar': SearchBar
  }
}
