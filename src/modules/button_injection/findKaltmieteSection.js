/**
 * Finds the place, where the "Mietbremse-Check" Button get's injected
 * @param {Document} document
 * @returns {Element | null} the .mainCriteria container to inject after, or null if absent
 */
export function findKaltmieteSection(document) {
  // Finds DOM-Element of the Kaltmiete
  const priceSpan = document.querySelector(
    '.is24qa-maincriteria-baserent-label-main .is24-preis-value'
  );
  if (!priceSpan) return null;

  return priceSpan.closest('.mainCriteria') ?? null;
}
