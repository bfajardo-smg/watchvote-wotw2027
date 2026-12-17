/*
 * FlowMobile: Watch of the Week prototype (mobile, 390).
 * Generated from the Claude Design canvas source (FlowMobile.dc.html) by tools/convert.py.
 * State and copy live in renderVals(); markup lives in render().
 */
(function () {
  'use strict';
  const { html, DS, DCLogic, Fragment } = window.WV;

  class FlowMobile extends DCLogic {
  st() {
    const p = this.props || {};
    const s = this.state || {};
    const start = p.startScreen || 'home';
    return {
      screen: s.screen ?? start,
      authed: s.authed ?? (start !== 'home' && start !== 'login'),
      votes: s.votes ?? p.startVotes ?? {},
      active: s.active ?? p.startActive ?? 'vintage',
      draftVote: s.draftVote ?? 'yes',
      reasons: s.reasons ?? p.startReasons ?? [],
      exp: s.exp !== undefined ? s.exp : (p.startExp ?? null),
      specs: s.specs ?? p.startSpecs ?? false
    };
  }
  renderVals() {
    const S = this.st();
    const set = (o, cb) => this.setState(Object.assign({}, S, o), cb);
    const vt = (o) => {
      const run = (done) => set(o, () => { try { window.scrollTo(0, 0); } catch (e) {} if (done) done(); });
      if (typeof document !== 'undefined' && document.startViewTransition) { document.startViewTransition(() => new Promise((r) => run(r))); } else { run(); }
    };
    const top = () => { try { window.scrollTo(0, 0); } catch (e) {} };
    const WATCHES = [
      { id: 'mainstream', cat: 'Mainstream', brand: 'Rolex', name: 'Oyster Perpetual Day-Date “Lapis Lazuli”', ref: 'Ref. 18038', img: 'assets/img/watches/rolex-day-date-lapis-lazuli.webp' },
      { id: 'vintage', cat: 'Vintage', brand: 'Rolex', name: 'Cosmograph Daytona “Big Red”', ref: 'Ref. 6263', img: 'assets/img/watches/rolex-daytona-big-red.webp' },
      { id: 'micro', cat: 'Microbrands', brand: 'Brew', name: 'Metric Chrono “Taxi”', ref: '[Reference]', img: 'assets/img/watches/brew-metric-chrono-taxi.webp' },
      { id: 'indep', cat: 'Independent', brand: 'Beaubleu', name: 'La Pièce n°1 “Moka”', ref: '[Reference]', img: 'assets/img/watches/beaubleu-la-piece-moka.webp' }
    ];
    const tag = (v) => ({
      style: 'align-self: flex-start; display: inline-flex; align-items: center; height: 32px; padding: 0 12px; border-radius: 8px; font-family: var(--font-sans); font-weight: 500; font-size: 14px; letter-spacing: 0.04em; text-transform: uppercase; ' + (v === 'yes' ? 'background: var(--green-100); color: var(--green-900)' : 'background: var(--red-100); color: var(--red-900)'),
      sm: 'width: 100%; box-sizing: border-box; display: flex; align-items: center; justify-content: center; gap: 4px; height: 40px; padding: 0 4px; border-radius: 8px; font-family: var(--font-sans); font-weight: 500; font-size: 14px; line-height: 1; letter-spacing: 0.02em; text-transform: uppercase; white-space: nowrap; ' + (v === 'yes' ? 'background: var(--green-100); color: var(--green-900); box-shadow: inset 0 0 0 1px var(--green-500)' : 'background: var(--red-100); color: var(--red-900); box-shadow: inset 0 0 0 1px var(--red-500)'),
      icon: v === 'yes' ? 'assets/img/logos/icon-color-check.svg' : 'assets/img/logos/icon-color-x.svg',
      text: 'You voted ' + (v === 'yes' ? 'YES' : 'NO')
    });
    const watches = WATCHES.map((w, i) => {
      const v = S.votes[w.id];
      const t = tag(v);
      const ring = v === 'yes' ? 'inset 0 0 0 2px var(--green-500)' : v === 'no' ? 'inset 0 0 0 2px var(--red-500)' : 'inset 0 0 0 1px var(--border-subtle)';
      return Object.assign({}, w, {
        alt: w.brand + ' ' + w.name.replace(/[“”]/g, ''),
        heroStyle: 'height: 176px; width: auto; display: block; flex: none; position: relative; z-index: ' + (i + 1) + '; animation-delay: ' + (i * 180) + 'ms; margin-left: ' + (i === 0 ? 0 : -36) + 'px; filter: drop-shadow(0 10px 12px rgba(14, 21, 42, 0.18))',
        voted: !!v, open: !v, votedYes: v === 'yes', votedNo: v === 'no',
        tagStyle: t.style, tagStyleSm: t.sm, tagIcon: t.icon, tagText: t.text,
        cardStyle: 'background: var(--bg-primary); border-radius: 10px; box-shadow: ' + ring + '; padding: 12px; display: flex; flex-direction: column; gap: 12px; view-transition-name: wv-card-' + w.id,
        onYes: () => vt({ screen: 'expanded', active: w.id, draftVote: 'yes', reasons: [], exp: null }),
        onNo: () => vt({ screen: 'expanded', active: w.id, draftVote: 'no', reasons: [], exp: null }),
        onResults: () => vt({ screen: 'results', active: w.id })
      });
    });
    const a = watches.find((w) => w.id === S.active) || watches[1];
    const aVote = S.votes[S.active] || S.draftVote;
    const at = tag(aVote);
    const REASONS = ['Design', 'Dial', 'Case', 'Movement', 'Finishing', 'Complication', 'Innovation', 'Brand', 'Heritage', 'Story', 'Rarity', 'Exclusivity', 'Price', 'Wearability', 'Size', 'Legibility', 'Materials', 'Craftsmanship', 'Long term value', 'Collectability', 'Personal Taste'];
    const reasons = REASONS.map((r) => ({
      label: r, on: S.reasons.indexOf(r) > -1, cls: S.reasons.indexOf(r) > -1 ? 'is-on' : '',
      toggle: () => set({ reasons: S.reasons.indexOf(r) > -1 ? S.reasons.filter((x) => x !== r) : S.reasons.concat([r]) })
    }));
    const exps = ['I own it', 'I’ve tried it on', 'Neither'].map((e) => ({ label: e, on: S.exp === e, pick: () => set({ exp: e }) }));
    const canLock = S.reasons.length > 0 && !!S.exp;
    const isYes = S.draftVote === 'yes';
    
    const slide = (this.state && this.state.slide) || 0;
    const AV = ['assets/img/avatars/avatar-john.png', 'assets/img/avatars/avatar-2.jpg', 'assets/img/avatars/avatar-3.jpg', 'assets/img/avatars/avatar-4.jpg'];
    return {
      yes: true,
      joinAvatars: AV.map((src, i) => ({ src: src, style: 'width: 40px; height: 40px; border-radius: 50%; object-fit: cover; display: block; box-shadow: 0 0 0 2px #FFFFFF; position: relative; z-index: ' + (4 - i) + '; margin-left: ' + (i === 0 ? 0 : -10) + 'px' })),
      infoCards: [
        { icon: 'IconMembership', title: 'Collectors Only', text: 'Exclusive for registered WatchVote collectors.' },
        { icon: 'IconSpotlight', title: 'Weekly Spotlight', text: 'A new watch curated by our editors every Monday.' },
        { icon: 'IconList', title: 'Community Driven', text: 'Real collectors. Real opinions. One watch at a time.' },
        { icon: 'IconShape', title: 'No Brand Influence', text: 'Independent votes. No sponsorships. No industry advertising. No noise.' }
      ].map((c, i, all) => Object.assign({}, c, {
        pos: (i + 1) + ' of ' + all.length,
        dotLabel: 'Show card ' + (i + 1) + ' of ' + all.length,
        current: slide === i ? 'true' : 'false',
        dotStyle: 'display: block; height: 8px; border-radius: 4px; transition: width 200ms ease, background-color 200ms ease; ' + (slide === i ? 'width: 24px; background: var(--brand-accent)' : 'width: 8px; background: #857A6F'),
        go: (e) => { try { const t = e.currentTarget.closest('section').querySelector('.wv-track'); t.scrollTo({ left: i * (t.clientWidth - 16), behavior: 'smooth' }); } catch (err) {} this.setState({ slide: i }); }
      })),
      onCardsScroll: (e) => { const t = e.currentTarget; const w = t.clientWidth - 16; const i = Math.max(0, Math.min(3, Math.round(t.scrollLeft / w))); if (i !== slide) this.setState({ slide: i }); },
      navItems: [{ label: 'About Us' }, { label: 'Vote', active: true }, { label: 'Past Winners' }, { label: 'Blog', dropdown: true }, { label: 'Collector’s Choice Awards' }],
      authed: S.authed,
      showHero: S.screen === 'home' || S.screen === 'login',
      isLogin: S.screen === 'login',
      isVote: S.screen === 'vote',
      isExpanded: S.screen === 'expanded',
      isResults: S.screen === 'results',
      specs: S.specs,
      watches: watches,
      a: Object.assign({}, a, { tagStyle: at.style, tagStyleSm: at.sm, tagIcon: at.icon, tagText: at.text }),
      reasons: reasons,
      exps: exps,
      reasonsTitle: 'Select one or more reasons:',
      yesLabel: isYes ? 'VOTING YES' : 'YES',
      noLabel: !isYes ? 'VOTING NO' : 'NO',
      yesWrap: 'wv-v wv-v-yes ' + (isYes ? 'is-on' : 'is-off'),
      noWrap: 'wv-v wv-v-no ' + (!isYes ? 'is-on' : 'is-off'),
      cantLock: !canLock,
      lockHintSentence: 'Votes can’t be changed once submitted.',
      lockHint: canLock ? 'Votes can’t be changed once submitted' : 'Pick at least one reason and your experience to lock your vote',
      comments: [
        { initials: 'AB', who: '@[username]', vote: 'no', text: '[Comment from a collector who voted NO. One to three lines about the reasons behind the vote.]', replies: [] },
        { img: 'assets/img/avatars/avatar-john.png', who: '@[username]', vote: 'yes', text: '[Comment from a collector who voted YES. One to three lines about the reasons behind the vote.]', replies: [{ initials: 'CD', who: '@[username]', text: '[Reply from another collector to this comment. One to two lines.]' }] },
        { initials: 'EF', who: '@[username]', vote: 'yes', text: '[Comment from a collector who voted YES.]', replies: [] },
        { img: 'assets/img/avatars/avatar-2.jpg', who: '@[username]', vote: 'no', text: '[Comment from a collector who voted NO. One to three lines about the reasons behind the vote.]', replies: [] }
      ].map((c) => Object.assign({}, c, { hasImg: !!c.img, noImg: !c.img, voteCls: 'wv-vote wv-vote-' + c.vote, voteText: 'Voted ' + c.vote.toUpperCase(), hasReplies: c.replies.length > 0 })),
      goLogin: () => { set({ screen: 'login' }); },
      closeLogin: () => set({ screen: 'home' }),
      doLogin: () => { set({ screen: 'vote', authed: true }); top(); },
      backToAll: () => vt({ screen: 'vote', specs: false }),
      setYes: () => set({ draftVote: 'yes', reasons: [] }),
      setNo: () => set({ draftVote: 'no', reasons: [] }),
      lock: () => { if (!canLock) return; const nv = Object.assign({}, S.votes); nv[S.active] = S.draftVote; vt({ votes: nv, screen: 'vote', reasons: [], exp: null }); },
      openSpecs: () => { set({ specs: true }); top(); },
      closeSpecs: () => set({ specs: false })
    };
  }

    render() {
      const v = this.renderVals();
      return html`<div style="position: relative; width: 100%; min-height: 100vh; background: var(--bg-whisper); font-family: var(--font-sans); color: var(--text-primary)">

<div style="padding: 16px 16px 0">
<${DS.NavigationMobile} logged=${v.authed} initial="B" items=${v.navItems} logoBasePath="assets/img/logos"><//>
</div>

${(v.showHero) ? html`
<section class="wv-hero" style="padding: 32px 16px 40px; margin-top: 16px; display: flex; flex-direction: column; gap: 24px">
<div style="display: flex; align-items: center; justify-content: center; padding: 8px 0">
${(v.watches || []).map((w, w_i) => html`<${Fragment} key=${w_i}>
<img class="wv-drop" src=${w.img} alt=${w.alt} style=${w.heroStyle} />
<//>`)}
</div>
<div style="display: flex; flex-direction: column; gap: 16px">
<span style="align-self: flex-start; display: inline-flex; align-items: center; gap: 8px; height: 32px; padding: 0 16px; border-radius: 999px; background: var(--green-100); color: var(--green-900); font-family: var(--font-sans); font-weight: 500; font-size: 14px; letter-spacing: 0.06em; text-transform: uppercase"><span style="width: 8px; height: 8px; border-radius: 50%; background: var(--green-500)"></span>Voting open</span>
<div style="display: flex; flex-direction: column; gap: 4px">
<h1 class="wv-h2" style="font-size: 44px; text-wrap: balance">Watch of the Week</h1>
<p style="font-family: var(--font-display); font-style: italic; font-weight: 400; font-size: 28px; line-height: 1.25; color: var(--text-accent)">Four watches, four worlds</p>
</div>
<p style="font-family: var(--font-sans); font-weight: 400; font-size: 16px; line-height: 1.35; letter-spacing: 0; text-transform: uppercase; color: var(--brand-primary); white-space: nowrap">Would you add these to your collection?</p>
<div class="wv-full" style="padding-top: 8px">
<${DS.Button} variant="dark" size="large" iconRight=${v.yes} onClick=${v.goLogin}>START VOTING<//>
</div>
<div style="display: flex; align-items: center; gap: 16px; padding-top: 8px">
<div style="display: flex">
${(v.joinAvatars || []).map((av, av_i) => html`<${Fragment} key=${av_i}>
<img src=${av.src} alt="" style=${av.style} />
<//>`)}
</div>
<p style="font-family: var(--font-sans); font-size: 16px; line-height: 1.35; color: var(--brand-primary)"><strong style="font-weight: 600">655 collectors</strong><br />have joined WatchVote</p>
</div>
</div>
</section>
<section style="background: var(--bg-tertiary); padding: 0 0 32px; display: flex; flex-direction: column; gap: 24px" aria-roledescription="carousel" aria-label="Why WatchVote">
<div class="wv-track" onScroll=${v.onCardsScroll} style="display: flex; gap: 16px; overflow-x: auto; scroll-snap-type: x mandatory; padding: 0 16px; scroll-padding: 0 16px">
${(v.infoCards || []).map((ic, ic_i) => html`<${Fragment} key=${ic_i}>
<div aria-roledescription="slide" aria-label=${ic.pos} style="flex: 0 0 100%; scroll-snap-align: start; background: var(--bg-primary); padding: 32px 24px; min-height: 200px; display: flex; flex-direction: column; gap: 16px">
<div style="color: var(--brand-accent); width: 40px; height: 40px"><${DS.Icon} name=${ic.icon} size=${40}><//></div>
<h2 class="wv-h4" style="font-size: 28px; padding-top: 8px">${ic.title}</h2>
<p class="wv-body-sm" style="text-wrap: pretty">${ic.text}</p>
</div>
<//>`)}
</div>
<div style="display: flex; justify-content: center; align-items: center; gap: 0">
${(v.infoCards || []).map((ic, ic_i) => html`<${Fragment} key=${ic_i}>
<button type="button" aria-label=${ic.dotLabel} aria-current=${ic.current} onClick=${ic.go} style="height: 32px; padding: 0 4px; border: none; background: transparent; cursor: pointer; display: flex; align-items: center"><span style=${ic.dotStyle}></span></button>
<//>`)}
</div>
</section>
` : null}

${(v.isVote) ? html`
<section style="padding: 32px 16px 40px; display: flex; flex-direction: column; gap: 24px">
<div style="display: flex; flex-direction: column; gap: 8px">
<h1 class="wv-h2">Watch of the Week</h1>
<p class="wv-body-sm" style="color: var(--text-secondary); text-wrap: pretty">Would you add these watches to your collection?</p>
</div>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px">
${(v.watches || []).map((w, w_i) => html`<${Fragment} key=${w_i}>
<article style=${w.cardStyle}>
<div style="display: flex; align-items: center; justify-content: space-between; height: 28px">
<span style="display: inline-flex; align-items: center; height: 28px; padding: 0 8px; border-radius: 6px; background: #F5F5F5; color: var(--text-secondary); font-family: var(--font-sans); font-weight: 500; font-size: 12px; letter-spacing: 0.02em; text-transform: uppercase; white-space: nowrap">${w.cat}</span>
</div>
<div style="height: 144px; display: flex; align-items: center; justify-content: center">
<img src=${w.img} alt=${w.alt} style="height: 124px; width: auto; display: block; view-transition-name: wv-img-${w.id}" />
</div>
<div style="display: flex; flex-direction: column; gap: 4px">
<p style="font-family: var(--font-display); font-style: italic; font-size: 16px; line-height: 1.25; color: var(--text-accent)">${w.brand}</p>
<h2 class="wv-h6" style="min-height: 68px; text-wrap: pretty">${w.name}</h2>
</div>
${(w.open) ? html`
<div class="wv-compact" style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; margin-top: auto">
<${DS.VoteButton} vote="yes" markBasePath="assets/img/logos" onClick=${w.onYes}>YES<//>
<${DS.VoteButton} vote="no" markBasePath="assets/img/logos" onClick=${w.onNo}>NO<//>
</div>
` : null}
${(w.voted) ? html`
<div style="display: flex; flex-direction: column; gap: 8px; margin-top: auto">
<div style=${w.tagStyleSm}><img src=${w.tagIcon} alt="" style="height: 24px; width: auto; display: block; flex: none; transform: scale(1.9)" /><span>${w.tagText}</span></div>
<button class="wv-link" type="button" onClick=${w.onResults} style="align-self: center; font-size: 14px; letter-spacing: 0.02em">Comments & Results</button>
</div>
` : null}
</article>
<//>`)}
</div>
</section>
` : null}

${(v.isExpanded) ? html`
<section style="padding: 32px 16px 40px; display: flex; flex-direction: column; gap: 24px">
<div style="display: flex; flex-direction: column; gap: 8px">
<h1 class="wv-h2">Watch of the Week</h1>
<p class="wv-body-sm" style="color: var(--text-secondary); text-wrap: pretty">Would you add these watches to your collection?</p>
</div>
<div style="view-transition-name: wv-card-${v.a.id}; position: relative; background: var(--bg-primary); border-radius: 10px; box-shadow: inset 0 0 0 1px var(--border-subtle); padding: 24px 16px; display: flex; flex-direction: column; gap: 24px">
<button class="wv-close" type="button" aria-label="Close and go back to all watches" onClick=${v.backToAll} style="position: absolute; top: 16px; right: 8px; z-index: 2"><${DS.Icon} name="IconClose" size=${24}><//></button>
<div style="display: flex; flex-direction: column; gap: 16px">
<span style="align-self: flex-start; display: inline-flex; align-items: center; height: 28px; padding: 0 8px; border-radius: 6px; background: #F5F5F5; color: var(--text-secondary); font-family: var(--font-sans); font-weight: 500; font-size: 12px; letter-spacing: 0.02em; text-transform: uppercase; white-space: nowrap">${v.a.cat}</span>
<div style="display: flex; gap: 16px; align-items: center">
<div style="width: 112px; height: 136px; flex: none; display: flex; align-items: center; justify-content: center">
<img src=${v.a.img} alt=${v.a.alt} style="height: 120px; width: auto; display: block; view-transition-name: wv-img-${v.a.id}" />
</div>
<div style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px">
<p class="wv-h5-italic" style="color: var(--text-accent)">${v.a.brand}</p>
<h2 class="wv-h4" style="text-wrap: pretty">${v.a.name}</h2>
</div>
</div>
<div style="width: 100%; display: flex; justify-content: center"><button class="wv-link" type="button" onClick=${v.openSpecs}>View technical specs</button></div>
</div>
<div style="display: flex; flex-direction: column; gap: 16px; padding-top: 24px; border-top: 1px solid var(--border-subtle)">
<div class="wv-mid" style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 8px">
<div class=${v.yesWrap}><${DS.VoteButton} vote="yes" markBasePath="assets/img/logos" onClick=${v.setYes}>YES<//></div>
<div class=${v.noWrap}><${DS.VoteButton} vote="no" markBasePath="assets/img/logos" onClick=${v.setNo}>NO<//></div>
</div>
</div>
<div style="display: flex; flex-direction: column; gap: 16px; padding-top: 24px; border-top: 1px solid var(--border-subtle)">
<p class="wv-label-sm" style="line-height: 1.4">${v.reasonsTitle}<span style="color: var(--feedback-error-default)">*</span></p>
<div class="wv-reasons" style="display: flex; flex-wrap: wrap; gap: 8px">
${(v.reasons || []).map((r, r_i) => html`<${Fragment} key=${r_i}>
<div class=${r.cls}><${DS.Checkbutton} checked=${r.on} onChange=${r.toggle}>${r.label}<//></div>
<//>`)}
</div>
</div>
<div style="display: flex; flex-direction: column; gap: 16px; padding-top: 24px; border-top: 1px solid var(--border-subtle)">
<p class="wv-label-sm" style="line-height: 1.4">What’s your experience with this timepiece?<span style="color: var(--feedback-error-default)">*</span></p>
<div style="display: flex; flex-direction: column; gap: 8px">
${(v.exps || []).map((e, e_i) => html`<${Fragment} key=${e_i}>
<div class="wv-full"><${DS.Checkbutton} checked=${e.on} onChange=${e.pick}>${e.label}<//></div>
<//>`)}
</div>
</div>
<div style="display: flex; flex-direction: column; gap: 12px; padding-top: 24px; border-top: 1px solid var(--border-subtle)">
<div class="wv-full"><${DS.Button} variant="dark" size="large" disabled=${v.cantLock} onClick=${v.lock}>LOCK VOTE<//></div>
<p class="wv-caption" style="text-align: center; text-wrap: balance">${v.lockHintSentence}</p>
</div>
</div>
</section>
` : null}

${(v.isResults) ? html`
<section style="padding: 16px 16px 40px; display: flex; flex-direction: column; gap: 16px">
<div><button class="wv-link" type="button" onClick=${v.backToAll} style="text-decoration: none"><${DS.Icon} name="IconArrowLeft" size=${20}><//>Watch of the Week</button></div>
<div style="view-transition-name: wv-card-${v.a.id}; background: var(--bg-primary); border-radius: 10px; box-shadow: inset 0 0 0 1px var(--border-subtle); padding: 24px 16px; display: flex; flex-direction: column; gap: 16px">
<div style="display: flex; gap: 16px; align-items: center">
<div style="width: 96px; height: 112px; flex: none; display: flex; align-items: center; justify-content: center">
<img src=${v.a.img} alt=${v.a.alt} style="height: 96px; width: auto; display: block; view-transition-name: wv-img-${v.a.id}" />
</div>
<div style="display: flex; flex-direction: column; gap: 4px; min-width: 0">
<span style="align-self: flex-start; display: inline-flex; align-items: center; height: 28px; padding: 0 8px; margin-bottom: 4px; border-radius: 6px; background: #F5F5F5; color: var(--text-secondary); font-family: var(--font-sans); font-weight: 500; font-size: 12px; letter-spacing: 0.02em; text-transform: uppercase; white-space: nowrap">${v.a.cat}</span>
<p style="font-family: var(--font-display); font-style: italic; font-size: 16px; color: var(--text-accent)">${v.a.brand}</p>
<h1 class="wv-h5" style="text-wrap: pretty">${v.a.name}</h1>
</div>
</div>
<div style="display: flex; flex-direction: column; gap: 12px; padding-top: 16px; border-top: 1px solid var(--border-subtle)">
<div style="display: flex; justify-content: space-between; align-items: baseline">
<span class="wv-label" style="color: var(--feedback-success-text)">62% YES</span>
<span class="wv-label" style="color: var(--feedback-error-text)">38% NO</span>
</div>
<div style="display: flex; height: 12px; border-radius: 6px; overflow: hidden; gap: 2px">
<span style="display: block; width: 62%; background: var(--green-500)"></span>
<span style="display: block; flex: 1; background: var(--red-500)"></span>
</div>
<div style="display: flex; flex-direction: column; gap: 12px">
<p class="wv-caption">1,350 votes so far</p>
<div style=${v.a.tagStyleSm}><img src=${v.a.tagIcon} alt="" style="height: 24px; width: auto; display: block; flex: none; transform: scale(1.9)" /><span>${v.a.tagText}</span></div>
</div>
</div>
<div style="display: flex; justify-content: center"><button class="wv-link" type="button" onClick=${v.openSpecs}>View technical specs</button></div>
</div>
<div style="margin-top: 8px; background: var(--bg-primary); border-radius: 10px; box-shadow: inset 0 0 0 1px var(--border-subtle); padding: 24px 16px 8px; display: flex; flex-direction: column; gap: 24px">
<h2 class="wv-h3">Collector signals</h2>
<div style="display: flex; gap: 12px; padding-bottom: 24px">
<div class="wv-av"><span>B</span></div>
<div style="flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 16px; align-items: flex-start">
<textarea id="wv-comment-m" class="wv-compose" aria-label="Leave a comment" placeholder="Leave a comment"></textarea>
<${DS.Button} variant="dark" size="small">Comment<//>
</div>
</div>
<div>
${(v.comments || []).map((c, c_i) => html`<${Fragment} key=${c_i}>
<div class="wv-cm">
<div class="wv-av">${(c.hasImg) ? html`<img src=${c.img} alt="" />` : null}${(c.noImg) ? html`<span>${c.initials}</span>` : null}</div>
<div class="wv-cm-body">
<div style="display: flex; justify-content: space-between; align-items: baseline; gap: 16px"><p class="wv-handle">${c.who}</p><span class=${c.voteCls}>${c.voteText}</span></div>
<p class="wv-cm-text">${c.text}</p>
<button class="wv-reply" type="button">Reply</button>
${(c.hasReplies) ? html`
<div class="wv-thread">
${(c.replies || []).map((r, r_i) => html`<${Fragment} key=${r_i}>
<div><div class="wv-av wv-av-sm"><span>${r.initials}</span></div><div class="wv-cm-body"><p class="wv-handle wv-handle-sm">${r.who}</p><p class="wv-cm-text">${r.text}</p></div></div>
<//>`)}
</div>
` : null}
</div>
</div>
<//>`)}
</div>
</div>
</section>
` : null}

${(v.isLogin) ? html`
<div style="position: absolute; inset: 0; z-index: 20; background: rgba(14, 21, 42, 0.6)"></div>
<div role="dialog" aria-modal="true" aria-label="Log in or sign up" style="position: absolute; z-index: 21; top: 112px; left: 16px; right: 16px; background: var(--bg-primary); border-radius: 10px; padding: 24px; display: flex; flex-direction: column; gap: 20px">
<div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px">
<h2 class="wv-h4" style="font-size: 28px; text-wrap: balance">Log in or sign up to start voting</h2>
<button class="wv-close" type="button" aria-label="Close" onClick=${v.closeLogin}><${DS.Icon} name="IconClose" size=${24}><//></button>
</div>
<${DS.FormInput} label="Email" icon="IconEmail" placeholder="you@example.com"><//>
<${DS.FormInput} label="Password" icon="IconPassword" placeholder="Your password" type="password"><//>
<div class="wv-full"><${DS.Button} variant="dark" size="large" onClick=${v.doLogin}>LOG IN<//></div>
<p class="wv-body-sm" style="text-align: center">New to WatchVote? <a href="#" style="color: var(--text-accent); font-weight: 500">Create an account</a></p>
</div>
` : null}

${(v.specs) ? html`
<div style="position: absolute; inset: 0; z-index: 20; background: rgba(14, 21, 42, 0.6)"></div>
<div role="dialog" aria-modal="true" aria-label="Technical specifications" style="position: absolute; z-index: 21; top: 112px; left: 16px; right: 16px; background: var(--bg-primary); border-radius: 10px; padding: 48px 20px 24px; display: flex; flex-direction: column; gap: 24px">
<button class="wv-close" type="button" aria-label="Close" onClick=${v.closeSpecs} style="position: absolute; top: 8px; right: 8px"><${DS.Icon} name="IconClose" size=${24}><//></button>
<div style="display: flex; flex-direction: column; align-items: center; gap: 8px; text-align: center">
<p style="font-family: var(--font-display); font-style: italic; font-weight: 500; font-size: 22px; line-height: 1.2; color: var(--text-primary)">${v.a.brand}</p>
<h2 style="font-family: var(--font-display); font-weight: 600; font-size: 28px; line-height: 1.15; color: var(--text-primary); font-variant-numeric: lining-nums; text-wrap: pretty">${v.a.name}</h2>
<p style="padding-top: 16px; font-family: var(--font-sans); font-weight: 400; font-size: 16px; line-height: 1.4; letter-spacing: 0.02em; text-transform: uppercase; color: var(--text-primary)">Technical specifications</p>
</div>
<div>
<details class="wv-spec" open><summary>Dial</summary><ul><li>[Colour and finish]</li><li>[Indices]</li><li>[Hands]</li><li>[Complications or date]</li></ul></details>
<details class="wv-spec"><summary>Case</summary><ul><li>[Material]</li><li>[Diameter]</li><li>[Thickness]</li><li>[Water resistance]</li></ul></details>
<details class="wv-spec"><summary>Movement</summary><ul><li>[Calibre]</li><li>[Winding]</li><li>[Frequency]</li><li>[Power reserve]</li></ul></details>
</div>
</div>
` : null}

</div>`;
    }
  }

  window.WV.FlowMobile = FlowMobile;
})();
