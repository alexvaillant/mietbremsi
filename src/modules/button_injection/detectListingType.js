import listingTypes from '../../data/listingTypes.json' with { type: 'json' };

/**
 * Function that checks if a listing-type is applicable.
 * Includes: 'Wohnung mieten', 'WGs', etc.
 * Excludes: 'Wohnung kaufen', 'Haus kaufen', etc.
 * @param {Document} document
 * @returns {{ type: string, applicable: boolean } | null}
 */
export function detectListingType(document) {
  // Search for correct Element
  const anchor = document.querySelector(
    '#breadcrumbs .breadcrumbs-item:first-child a'
  );
  if (!anchor) return null;

  // String-Formatting
  const type = anchor.firstChild?.textContent?.trim() ?? '';
  if (!type) return null;

  // Get binary from json, regarding listingtype validity for "Mietbremse"
  const applicable = listingTypes[type] ?? false;
  return { type, applicable };
}
