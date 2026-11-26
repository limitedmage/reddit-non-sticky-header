// ==UserScript==
// @name         Reddit Non-Sticky Header
// @namespace    reddit-non-sticky-header
// @version      1.0.0
// @description  Make Reddit's small header scroll with the page.
// @match        https://www.reddit.com/*
// @run-at       document-start
// @grant        GM_addStyle
// ==/UserScript==

GM_addStyle(`
  reddit-header-small {
    position: static !important;
  }
`);
