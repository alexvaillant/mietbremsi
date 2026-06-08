const BUTTON_ID = 'mietbremsi-check-btn';

export function createButton() {
  const btn = document.createElement('button');
  btn.id = BUTTON_ID;
  btn.setAttribute('data-mietbremsi', 'true');
  btn.textContent = 'Mietbremse prüfen';

  Object.assign(btn.style, {
    backgroundColor: '#00875A',
    color: '#ffffff',
    border: 'none',
    borderRadius: '4px',
    padding: '4px 10px',
    fontSize: '12px',
    fontFamily: 'inherit',
    fontWeight: '600',
    cursor: 'pointer',
    marginTop: '8px',
    display: 'block',
    width: 'fit-content',
  });

  return btn;
}

/**
 * @param {Element} anchor  the .mainCriteria element returned by findKaltmieteSection
 * @param {HTMLButtonElement} button  element from createButton()
 * @returns {boolean} false if the button is already present (idempotency guard)
 */
export function injectButton(anchor, button) {
  if (document.querySelector('[data-mietbremsi]')) return false;
  anchor.appendChild(button);
  return true;
}
