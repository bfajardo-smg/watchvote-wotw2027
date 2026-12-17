/*
 * Entry point: picks the desktop or mobile flow, the starting screen,
 * and renders the demo toolbar.
 *
 * URL parameters (all optional):
 *   ?view=desktop | mobile          default: mobile under 768px wide, else desktop
 *   ?screen=<preset>                one of the PRESETS keys below
 *   ?toolbar=0                      hide the demo toolbar
 * Example: index.html?view=mobile&screen=results
 */
(function () {
  'use strict';
  const { html, Fragment } = window.WV;
  const React = window.React;

  // Same starting states as the canvas artboards (Desktop/Mobile 1 to 8).
  const ALL_VOTES = { mainstream: 'yes', vintage: 'no', micro: 'yes', indep: 'yes' };
  const PRESETS = {
    home: { label: '1. Home', props: { startScreen: 'home' } },
    login: { label: '2. Log in', props: { startScreen: 'login' } },
    vote: { label: '3. Voting, 4 watches', props: { startScreen: 'vote' } },
    expanded: {
      label: '4. Expanded card',
      props: { startScreen: 'expanded', startActive: 'vintage', startReasons: ['Dial', 'Heritage', 'Collectability'], startExp: 'I’ve tried it on' }
    },
    'one-voted': { label: '5. One vote locked', props: { startScreen: 'vote', startVotes: { mainstream: 'yes' } } },
    'all-voted': { label: '6. All votes locked', props: { startScreen: 'vote', startVotes: ALL_VOTES } },
    results: { label: '7. Results and comments', props: { startScreen: 'results', startActive: 'vintage', startVotes: ALL_VOTES } },
    specs: { label: '8. Technical specs', props: { startScreen: 'expanded', startActive: 'vintage', startSpecs: true } }
  };

  const params = new URLSearchParams(location.search);
  const autoView = () => (window.matchMedia('(max-width: 767px)').matches ? 'mobile' : 'desktop');

  function readState() {
    const view = params.get('view') === 'mobile' || params.get('view') === 'desktop' ? params.get('view') : autoView();
    const screen = PRESETS[params.get('screen')] ? params.get('screen') : 'home';
    return { view, screen };
  }

  function writeState(s) {
    params.set('view', s.view);
    params.set('screen', s.screen);
    history.replaceState(null, '', '?' + params.toString());
  }

  function setFlowCss(view) {
    document.getElementById('flow-css').setAttribute('href', 'assets/css/flow-' + view + '.css');
  }

  class App extends React.Component {
    constructor(props) {
      super(props);
      this.state = Object.assign(readState(), { run: 0 });
      setFlowCss(this.state.view);
    }

    go(patch) {
      const next = Object.assign({}, this.state, patch, { run: this.state.run + 1 });
      setFlowCss(next.view);
      writeState(next);
      window.scrollTo(0, 0);
      this.setState(next);
    }

    render() {
      const { view, screen, run } = this.state;
      const Flow = view === 'mobile' ? window.WV.FlowMobile : window.WV.FlowDesktop;
      const flow = html`<${Flow} key=${view + screen + run} ...${PRESETS[screen].props} />`;
      const showToolbar = params.get('toolbar') !== '0';
      document.body.classList.toggle('has-demo-bar', showToolbar);

      return html`
        <${Fragment}>
          ${view === 'mobile' ? html`<div class="stage-mobile">${flow}</div>` : flow}
          ${showToolbar ? html`
            <nav class="demo-bar" aria-label="Prototype controls">
              <div class="demo-bar__views" role="group" aria-label="Viewport">
                <button type="button" aria-pressed=${view === 'desktop'} onClick=${() => this.go({ view: 'desktop' })}>Desktop</button>
                <button type="button" aria-pressed=${view === 'mobile'} onClick=${() => this.go({ view: 'mobile' })}>Mobile</button>
              </div>
              <label class="demo-bar__screen">
                <span class="sr-only">Start screen</span>
                <select value=${screen} onChange=${(e) => this.go({ screen: e.target.value })}>
                  ${Object.keys(PRESETS).map((k) => html`<option key=${k} value=${k}>${PRESETS[k].label}</option>`)}
                </select>
              </label>
              <button type="button" class="demo-bar__reset" onClick=${() => this.go({})}>Restart</button>
            </nav>` : null}
        <//>`;
    }
  }

  ReactDOM.createRoot(document.getElementById('root')).render(html`<${App} />`);
})();
