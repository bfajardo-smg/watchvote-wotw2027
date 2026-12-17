/*
 * Small runtime that lets the flows run as plain static files.
 * - html: htm bound to a React.createElement wrapper, so templates can use
 *   HTML attribute names (class, for) and CSS strings in style="".
 * - DS: the WatchVote design system components (React), from watchvote-ds.js.
 * - DCLogic: base class for the flows (a React class component).
 */
(function () {
  'use strict';
  const React = window.React;

  function cssProp(name) {
    if (name.startsWith('--')) return name; // CSS custom property
    if (name.startsWith('-ms-')) name = name.slice(1);
    return name.replace(/-([a-z])/g, (m, c) => c.toUpperCase());
  }

  // Split "a: b; c: url(x;y)" on semicolons that are not inside parentheses.
  function parseStyle(str) {
    const out = {};
    let depth = 0;
    let buf = '';
    const flush = () => {
      const i = buf.indexOf(':');
      if (i > 0) {
        const key = buf.slice(0, i).trim();
        const val = buf.slice(i + 1).trim();
        if (key && val) out[cssProp(key)] = val;
      }
      buf = '';
    };
    for (const ch of str) {
      if (ch === '(') depth++;
      if (ch === ')') depth--;
      if (ch === ';' && depth === 0) flush();
      else buf += ch;
    }
    flush();
    return out;
  }

  function h(type, props, ...children) {
    if (typeof type === 'string' && props) {
      const p = {};
      for (const k in props) {
        const v = props[k];
        if (k === 'class') p.className = v;
        else if (k === 'for') p.htmlFor = v;
        else if (k === 'style' && typeof v === 'string') p.style = parseStyle(v);
        else p[k] = v;
      }
      props = p;
    }
    return React.createElement(type, props, ...children);
  }

  class DCLogic extends React.Component {
    constructor(props) {
      super(props);
      this.state = {};
    }

    // Modals (log in, technical specs) are placed near the top of the page.
    // Bring them into view if they open while the page is scrolled.
    componentDidUpdate(prevProps, prevState) {
      const opened =
        (this.state.specs && !prevState.specs) ||
        (this.state.screen === 'login' && prevState.screen !== 'login');
      if (opened) window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  window.WV = {
    html: window.htm.bind(h),
    DS: window.WatchVoteDesignSystem_c234e6,
    DCLogic,
    Fragment: React.Fragment
  };
})();
