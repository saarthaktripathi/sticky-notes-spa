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
      background: white;
      border: 2px solid #e0e0e0;
      border-radius: 4px;
      padding: 0.5rem;
      transition: border-color 0.2s;
    }

    .search-wrapper:focus-within {
      border-color: #4a90e2;
      box-shadow: 0 0 0 3px rgba(74, 144, 226, 0.1);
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
      font-size: 0.95rem;
      font-family: inherit;
    }

    input:focus {
      outline: none;
    }

    input::placeholder {
      color: #ccc;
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
      new CustomEvent('search', {
        detail: this.query,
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
