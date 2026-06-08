import { describe, it, expect, beforeEach } from 'vitest';
import { waitForElement } from '../../../../src/modules/button_injection/waitForElement.js';

beforeEach(() => {
  document.body.innerHTML = '';
});

describe('waitForElement', () => {
  it('resolves true immediately when element already exists', async () => {
    document.body.innerHTML = '<div id="breadcrumbs"></div>';
    const result = await waitForElement('#breadcrumbs');
    expect(result).toBe(true);
  });

  it('resolves true when element is added after the call', async () => {
    const promise = waitForElement('#breadcrumbs', 1000);

    setTimeout(() => {
      const el = document.createElement('div');
      el.id = 'breadcrumbs';
      document.body.appendChild(el);
    }, 20);

    expect(await promise).toBe(true);
  });

  it('resolves false when element never appears before timeout', async () => {
    const result = await waitForElement('#breadcrumbs', 50);
    expect(result).toBe(false);
  });

  it('does not resolve true after timeout even if element appears later', async () => {
    const promise = waitForElement('#breadcrumbs', 30);

    setTimeout(() => {
      const el = document.createElement('div');
      el.id = 'breadcrumbs';
      document.body.appendChild(el);
    }, 60);

    expect(await promise).toBe(false);
  });
});
