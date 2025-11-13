// utils/domUtils.ts

/**
 * Sets margin-top to 0 for the first heading (H1/H2/H3) in the provided selector.
 * @param selector - CSS selector for the container element
 */
export const removeMarginFromFirstHeading = (selector: string): void => {
  const contentContainer = document.querySelector(selector);
  if (!contentContainer) return;

  const firstElement = contentContainer.firstElementChild;

  if (firstElement && ["H1", "H2", "H3"].includes(firstElement.tagName)) {
    firstElement.setAttribute("style", "margin-top: 0;");
  }
};
