import { Component } from '@theme/component';

/**
 * Tabbed product carousel custom element.
 *
 * Pre-renders all tab panels server-side and switches between them client-side
 * without a page reload. Handles carousel scrolling via arrow buttons.
 */
class TabbedProductCarousel extends Component {
  connectedCallback() {
    super.connectedCallback();
  }

  /**
   * Handles a tab button click. Reads the zero-based tab index from the
   * clicked element's data-tab-index attribute and activates that tab.
   *
   * @param {Event} event
   */
  onTabClick(event) {
    const tab = /** @type {HTMLElement} */ (event.target);
    const index = parseInt(tab.dataset.tabIndex ?? '0', 10);
    this.switchToTab(index);
  }

  /**
   * Activates a tab panel by index.
   * - Sets aria-selected and is-active on [role="tab"] elements.
   * - Toggles hidden / is-active on [role="tabpanel"] elements.
   * - Updates all [data-tab-view-all] anchors to reflect the active tab's
   *   view-all URL and text.
   *
   * @param {number} index - Zero-based index of the tab to activate.
   */
  switchToTab(index) {
    const tabs = /** @type {NodeListOf<HTMLElement>} */ (
      this.querySelectorAll('[role="tab"]')
    );
    const panels = /** @type {NodeListOf<HTMLElement>} */ (
      this.querySelectorAll('[role="tabpanel"]')
    );
    const viewAllLinks = /** @type {NodeListOf<HTMLAnchorElement>} */ (
      this.querySelectorAll('[data-tab-view-all]')
    );

    const activeTab = tabs[index];
    if (!activeTab) return;

    for (const tab of tabs) {
      const isActive = tab === activeTab;
      tab.setAttribute('aria-selected', String(isActive));
      tab.classList.toggle('is-active', isActive);
    }

    for (const [i, panel] of panels.entries()) {
      const isActive = i === index;
      if (isActive) {
        panel.removeAttribute('hidden');
      } else {
        panel.setAttribute('hidden', '');
      }
      panel.classList.toggle('is-active', isActive);
    }

    const viewAllUrl = activeTab.dataset.viewAllUrl ?? '';
    const viewAllText = activeTab.dataset.viewAllText ?? 'Shop All';

    for (const link of viewAllLinks) {
      link.href = viewAllUrl;
      link.textContent = viewAllText;
    }
  }

  /**
   * Scrolls the active panel's carousel container to the left.
   */
  onPrevArrow() {
    const activePanel = /** @type {HTMLElement | null} */ (
      this.querySelector('[role="tabpanel"]:not([hidden])')
    );
    const carousel = activePanel?.querySelector('[data-carousel]');
    if (carousel instanceof HTMLElement) {
      carousel.scrollBy({ left: -360, behavior: 'smooth' });
    }
  }

  /**
   * Scrolls the active panel's carousel container to the right.
   */
  onNextArrow() {
    const activePanel = /** @type {HTMLElement | null} */ (
      this.querySelector('[role="tabpanel"]:not([hidden])')
    );
    const carousel = activePanel?.querySelector('[data-carousel]');
    if (carousel instanceof HTMLElement) {
      carousel.scrollBy({ left: 360, behavior: 'smooth' });
    }
  }
}

customElements.define('tabbed-product-carousel', TabbedProductCarousel);
