import { LitElement, html, css } from 'lit'
import { customElement } from 'lit/decorators.js'

@customElement('simple-app')
export class SimpleApp extends LitElement {
  static styles = css`
    :host {
      display: block;
      padding: 20px;
      background: white;
    }

    h1 {
      color: red;
    }
  `

  render() {
    return html`
      <h1>Hello Lit!</h1>
      <p>This is a simple test</p>
    `
  }
}
