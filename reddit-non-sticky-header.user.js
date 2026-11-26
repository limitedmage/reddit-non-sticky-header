// ==UserScript==
// @name         Reddit Non-Sticky Header
// @namespace    reddit-non-sticky-header
// @version      1.0.1
// @description  Make Reddit's small header scroll with the page.
// @match        https://www.reddit.com/*
// @run-at       document-end
// @grant        none
// ==/UserScript==

(() => {
  const style = document.createElement('style');
  style.textContent = `
    reddit-header-small {
      position: static !important;
    }
  `;
  (document.head || document.documentElement).appendChild(style);
})();
