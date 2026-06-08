import { detectListingType } from './modules/button_injection/detectListingType.js';
import { findKaltmieteSection } from './modules/button_injection/findKaltmieteSection.js';
import { waitForElement } from './modules/button_injection/waitForElement.js';
import { createButton, injectButton } from './modules/button_injection/injectButton.js';
import { parse } from './modules/parser/parser.js';

const BUTTON_ID = 'mietbremsi-check-btn';

function cleanup() {
  document.getElementById(BUTTON_ID)?.remove();
}

function run() {
  cleanup();

  const listing = detectListingType(document);
  if (!listing?.applicable) return;

  const section = findKaltmieteSection(document);
  if (!section) {
    console.warn('Mietbremsi: Kaltmiete section not found — IS24 DOM may have changed');
    return;
  }

  const button = createButton();
  if (injectButton(section, button)) {
    button.addEventListener('click', () => {
      button.disabled = true;
      button.textContent = 'Wir rechnen...';
      button.style.opacity = '0.65';
      button.style.cursor = 'default';

      chrome.runtime.sendMessage({ type: 'OPEN_POPUP' }).catch(() => {
        button.disabled = false;
        button.textContent = 'Mietbremse prüfen';
        button.style.opacity = '1';
        button.style.cursor = 'pointer';
      });

      parse(document);
    });
  }
}

async function onNavigate() {
  cleanup();
  await waitForElement('#breadcrumbs');
  run();
}

waitForElement('#breadcrumbs').then(run);

// SPA navigation detection: intercept pushState/replaceState + popstate
const originalPushState = history.pushState.bind(history);
history.pushState = (...args) => {
  originalPushState(...args);
  onNavigate();
};

const originalReplaceState = history.replaceState.bind(history);
history.replaceState = (...args) => {
  originalReplaceState(...args);
  onNavigate();
};

window.addEventListener('popstate', onNavigate);
