import { describe, it, expect, beforeEach } from 'vitest';
import { createButton, injectButton } from '../../../../src/modules/button_injection/injectButton.js';

function makeAnchor() {
  const el = document.createElement('div');
  el.className = 'mainCriteria';
  document.body.appendChild(el);
  return el;
}

beforeEach(() => {
  document.body.innerHTML = '';
});

describe('createButton', () => {
  it('creates a button element', () => {
    const btn = createButton();
    expect(btn.tagName).toBe('BUTTON');
  });

  it('has the data-mietbremsi marker attribute', () => {
    expect(createButton().getAttribute('data-mietbremsi')).toBe('true');
  });

  it('has the correct id', () => {
    expect(createButton().id).toBe('mietbremsi-check-btn');
  });

  it('has non-empty text content', () => {
    expect(createButton().textContent.trim().length).toBeGreaterThan(0);
  });
});

describe('injectButton', () => {
  it('inserts the button inside the anchor and returns true', () => {
    const anchor = makeAnchor();
    const btn = createButton();

    const result = injectButton(anchor, btn);

    expect(result).toBe(true);
    expect(anchor.lastElementChild).toBe(btn);
  });

  it('returns false and does not inject when button is already present', () => {
    const anchor = makeAnchor();
    const first = createButton();
    injectButton(anchor, first);

    const second = createButton();
    const result = injectButton(anchor, second);

    expect(result).toBe(false);
    expect(document.querySelectorAll('[data-mietbremsi]').length).toBe(1);
  });

  it('is idempotent across multiple calls', () => {
    const anchor = makeAnchor();
    injectButton(anchor, createButton());
    injectButton(anchor, createButton());
    injectButton(anchor, createButton());

    expect(document.querySelectorAll('[data-mietbremsi]').length).toBe(1);
  });
});
