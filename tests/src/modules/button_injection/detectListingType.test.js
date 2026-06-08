import { describe, it, expect, beforeEach } from 'vitest';
import { detectListingType } from '../../../../src/modules/button_injection/detectListingType.js';

function setBreadcrumb(firstItemText) {
  document.body.innerHTML = `
    <div id="breadcrumbs">
      <ul class="breadcrumbs">
        <li class="breadcrumbs-item">
          <a href="/some/path">${firstItemText}<svg><path d="M12 28z"></path></svg></a>
        </li>
        <li class="breadcrumbs-item">
          <a href="/other">Nordrhein-Westfalen<svg><path d="M12 28z"></path></svg></a>
        </li>
      </ul>
    </div>
  `;
}

beforeEach(() => {
  document.body.innerHTML = '';
});

describe('detectListingType', () => {
  it('returns null when breadcrumb is absent', () => {
    expect(detectListingType(document)).toBeNull();
  });

  it('detects an applicable rental listing', () => {
    setBreadcrumb('Wohnung mieten');
    expect(detectListingType(document)).toEqual({ type: 'Wohnung mieten', applicable: true });
  });

  it('detects a non-applicable buy listing', () => {
    setBreadcrumb('Wohnung kaufen');
    expect(detectListingType(document)).toEqual({ type: 'Wohnung kaufen', applicable: false });
  });

  it('detects Haus mieten as applicable', () => {
    setBreadcrumb('Haus mieten');
    expect(detectListingType(document)).toEqual({ type: 'Haus mieten', applicable: true });
  });

  it('detects Neubau as not applicable', () => {
    setBreadcrumb('Neubau');
    expect(detectListingType(document)).toEqual({ type: 'Neubau', applicable: false });
  });

  it('defaults to not applicable for unknown types', () => {
    setBreadcrumb('Unbekannter Typ');
    expect(detectListingType(document)).toEqual({ type: 'Unbekannter Typ', applicable: false });
  });

  it('ignores SVG text when reading the type', () => {
    setBreadcrumb('Wohnung mieten');
    const result = detectListingType(document);
    expect(result?.type).toBe('Wohnung mieten');
  });
});
