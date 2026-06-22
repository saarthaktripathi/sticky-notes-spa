console.log("[v0] Test file loaded");

import { LitElement, html } from 'lit';
import { customElement } from 'lit/decorators.js';

@customElement('test-component')
class TestComponent extends LitElement {
  render() {
    return html`<div>TEST CONTENT</div>`;
  }
}

console.log("[v0] Test component registered");
