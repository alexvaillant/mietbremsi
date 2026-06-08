import { describe, it, expect, beforeEach } from 'vitest';
import { findKaltmieteSection } from '../../../../src/modules/button_injection/findKaltmieteSection.js';

const FULL_CRITERIA_HTML = `
  <div class="main-criteria-container">
    <div class="mainCriteria flex-item is24-preis-section">
      <div class="is24qa-maincriteria-baserent-label-main is24-value">
        <span class="is24-preis-value">350 €</span>
      </div>
      <div class="is24qa-maincriteria-baserent-label-main-label is24-label">
        Kaltmiete<span> 10,03 €/m²</span>
      </div>
    </div>
    <div class="mainCriteria flex-item is24-number-section">
      <div class="is24qa-maincriteria-space-label-main is24-value">34,89 m²</div>
      <div class="is24qa-maincriteria-space-label-main-label is24-label">Fläche</div>
    </div>
    <div class="mainCriteria flex-item is24-preis-section">
      <div class="is24qa-maincriteria-rentincludingutilities-label-main is24-value">
        <span class="">500 €</span>
      </div>
      <div class="is24qa-maincriteria-rentincludingutilities-label-main-label is24-label">Warmmiete</div>
    </div>
  </div>
`;

beforeEach(() => {
  document.body.innerHTML = '';
});

describe('findKaltmieteSection', () => {
  it('returns null when the criteria block is absent', () => {
    expect(findKaltmieteSection(document)).toBeNull();
  });

  it('returns null for "Preis auf Anfrage" (no .is24-preis-value span)', () => {
    document.body.innerHTML = `
      <div class="main-criteria-container">
        <div class="mainCriteria flex-item is24-preis-section">
          <div class="is24qa-maincriteria-baserent-label-main is24-value">Preis auf Anfrage</div>
          <div class="is24qa-maincriteria-baserent-label-main-label is24-label">Kaltmiete</div>
        </div>
      </div>
    `;
    expect(findKaltmieteSection(document)).toBeNull();
  });

  it('returns the .mainCriteria container when a valid price exists', () => {
    document.body.innerHTML = FULL_CRITERIA_HTML;
    const result = findKaltmieteSection(document);
    expect(result).not.toBeNull();
    expect(result.classList.contains('mainCriteria')).toBe(true);
  });

  it('returns the Kaltmiete container, not the Warmmiete one', () => {
    document.body.innerHTML = FULL_CRITERIA_HTML;
    const result = findKaltmieteSection(document);
    expect(result.querySelector('.is24qa-maincriteria-baserent-label-main')).not.toBeNull();
    expect(result.querySelector('.is24qa-maincriteria-rentincludingutilities-label-main')).toBeNull();
  });

  it('ignores other "Kaltmiete" text nodes elsewhere in the DOM', () => {
    document.body.innerHTML = `
      ${FULL_CRITERIA_HTML}
      <div class="some-other-section">
        <span>Kaltmiete</span>
        <span>Kaltmiete inkl. Heizkosten</span>
      </div>
    `;
    const result = findKaltmieteSection(document);
    expect(result.classList.contains('mainCriteria')).toBe(true);
    expect(result.querySelector('.is24qa-maincriteria-baserent-label-main')).not.toBeNull();
  });
});