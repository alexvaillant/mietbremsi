/**
 * A mutationObserver in order to check if user changes the webpage -> Button Handling is dependent on this.
 * Resolves true when `selector` appears in the DOM, false if `timeout` expires first.
 * @param {string} selector
 * @param {number} timeout ms
 * @returns {Promise<boolean>}
 */
export function waitForElement(selector, timeout = 5000) {
  return new Promise((resolve) => {
    if (document.querySelector(selector)) {
      resolve(true);
      return;
    }

    const observer = new MutationObserver(() => {
      if (document.querySelector(selector)) {
        observer.disconnect();
        resolve(true);
      }
    });

    observer.observe(document.body, { childList: true, subtree: true });

    setTimeout(() => {
      observer.disconnect();
      resolve(false);
    }, timeout);
  });
}
