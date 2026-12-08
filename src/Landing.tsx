import {useRef, useState, type ReactNode} from 'react';
import {APP_URL, BUTTONDOWN_USERNAME, buttondownAction} from './config';

/** Campaign labels from the visit's address, passed to Buttondown as subscriber metadata. */
const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign'] as const;
function readUtm(): Partial<Record<(typeof UTM_KEYS)[number], string>> {
  const params = new URLSearchParams(window.location.search);
  const out: Partial<Record<(typeof UTM_KEYS)[number], string>> = {};
  for (const key of UTM_KEYS) {
    const value = params.get(key);
    if (value) out[key] = value.slice(0, 120);
  }
  return out;
}

/* ───────────────────────── Content ───────────────────────── */

/** Sample decision. The chosen title is sent to Buttondown as `sample_choice` metadata. */
const choices = [
  {
    title: 'Build a visible new capital',
    detail: 'Give the new centre of power a strong beginning.',
    result: 'You put the new capital first.',
    consequence: 'Construction gains a clear focus. But how will people outside the court benefit?',
  },
  {
    title: 'Strengthen the connections',
    detail: 'Prioritise movement and exchange with Fustat.',
    result: 'You put everyday connections first.',
    consequence: 'The links people depend on stay strong. But how will you win over those who want a grand new capital?',
  },
  {
    title: 'Hear more voices first',
    detail: 'Consult those affected, accepting a slower start.',
    result: 'You put listening first.',
    consequence: 'More perspectives shape the plan. But when does careful consultation become a costly delay?',
  },
];

/**
 * A period's look, matching the app (content/index.ts in chronicle-history).
 * The colours are inspired by each period's art: a design choice, not a historical claim.
 */
type Palette = {tile: string; ink: string; accent: string; pattern: 'star' | 'diamond' | 'ring'};

/** A decorative lattice as a repeating SVG background. Not a historical design. */
function patternUrl(kind: Palette['pattern'], color: string, strength = .35) {
  const shapes = {
    star: '<rect x="11.5" y="11.5" width="21" height="21"/><rect x="11.5" y="11.5" width="21" height="21" transform="rotate(45 22 22)"/>',
    diamond: '<path d="M22 0 44 22 22 44 0 22Z"/>',
    ring: '<circle cx="22" cy="22" r="19"/><circle cx="0" cy="0" r="19"/><circle cx="44" cy="0" r="19"/><circle cx="0" cy="44" r="19"/><circle cx="44" cy="44" r="19"/>',
  };
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="44" height="44"><g fill="none" stroke="${color}" stroke-width="1.5" opacity="${strength}">${shapes[kind]}</g></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}
const tileStyle = (p: Palette, strength?: number) => ({backgroundColor: p.tile, backgroundImage: patternUrl(p.pattern, p.accent, strength), color: p.ink});

type Case = {city: string; year: string; title: string; body: string; draft: boolean};
type Power = {id: string; name: string; years: string; era: string; palette: Palette; cases: Case[]};

/**
 * Mirrors the app's Journey tab (content/index.ts in chronicle-history):
 * world → era → power → case. Keep it in step with the app.
 * Era boundaries are a way to browse, not a historical claim.
 */
/** The Islamic world's eras, with the powers the app lists in each (a power appears in every era it overlaps by 20 years or more). */
const eras = [
  {id: 'first-caliphates', name: 'The first caliphates', years: '610–750', powers: ['Rashidun', 'Umayyad']},
  {id: 'abbasid-age', name: 'The Abbasid age and its rivals', years: '750–1050', powers: ['Abbasid', 'Umayyads of Córdoba', 'Samanid', 'Fatimid', 'Buyid']},
  {id: 'turks-crusaders', name: 'Turks, Crusaders and Berber empires', years: '1050–1250', powers: ['Abbasid', 'Fatimid', 'Seljuk', 'Almoravid', 'Almohad', 'Ghurid', 'Ayyubid', 'Delhi Sultanate']},
  {id: 'after-mongols', name: 'After the Mongols', years: '1250–1500', powers: ['Delhi Sultanate', 'Nasrid Granada', 'Mali', 'Mamluk', 'Ilkhanate', 'Ottoman', 'Timurid', 'Songhay']},
  {id: 'gunpowder', name: 'The gunpowder empires', years: '1500–1800', powers: ['Delhi Sultanate', 'Mali', 'Ottoman', 'Songhay', 'Safavid', 'Mughal']},
  {id: 'reform', name: 'Reform and the end of empire', years: '1800–1924', powers: ['Ottoman', 'Mughal', 'Qajar', 'Egypt under Muhammad Ali’s dynasty']},
];

/** The powers that have playable cases, in historical order. */
const powers: Power[] = [
  {id: 'umayyad', name: 'Umayyad Caliphate', years: '661–750', era: 'first-caliphates', palette: {tile: '#1d5c4a', ink: '#f6ecd2', accent: '#d9b45a', pattern: 'star'}, cases: [
    {city: 'Jerusalem', year: '691', title: 'The Dome of the Rock', body: 'A caliph builds in a city of churches. What should the building say, and to whom?', draft: true},
    {city: 'Damascus', year: '696–699', title: 'Coins without pictures', body: 'Should money carry a ruler’s figure, familiar old designs, or only words?', draft: true},
    {city: 'Damascus', year: 'c. 700', title: 'The language of the records', body: 'Switch government records to Arabic, and decide what happens to the clerks.', draft: true},
    {city: 'Damascus', year: '706', title: 'The Great Mosque', body: 'A capital’s great mosque, on a site Christians still use.', draft: true},
  ]},
  {id: 'abbasid', name: 'Abbasid Caliphate', years: '750–1258', era: 'abbasid-age', palette: {tile: '#262422', ink: '#efe2bf', accent: '#c9a45c', pattern: 'diamond'}, cases: [
    {city: 'Baghdad', year: '762', title: 'The Round City', body: 'Advise al-Manṣūr on a new capital, built to show that a dynasty had come to stay. Walls or room to grow?', draft: true},
  ]},
  {id: 'fatimid', name: 'Fatimid Caliphate', years: '909–1171', era: 'abbasid-age', palette: {tile: '#eef3ec', ink: '#174a3c', accent: '#2f7a62', pattern: 'ring'}, cases: [
    {city: 'Cairo', year: '969', title: 'The founding', body: 'Weigh a new seat of power against the busy city of Fustat beside it.', draft: false},
  ]},
];

/** Worlds listed in the app as coming soon. */
const otherWorlds = ['Byzantium', 'Imperial China', 'Medieval Europe', 'African kingdoms', 'The Americas'];
/** The app's neutral look for things that are not open yet. */
const SOON: Palette = {tile: '#e7dfcf', ink: '#3d3a33', accent: '#a8916a', pattern: 'star'};

const UMAYYAD = powers[0].palette;
const ABBASID = powers[1].palette;
const casesInEra = (id: string) => powers.filter(m => m.era === id).reduce((n, m) => n + m.cases.length, 0);
const caseCount = powers.reduce((n, m) => n + m.cases.length, 0);
const openEras = eras.filter(e => casesInEra(e.id)).length;
const WORDS = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'];
/** Small counts spelled out, as at the start of a sentence. */
const say = (n: number) => WORDS[n] ?? String(n);

const steps = [
  {title: 'Enter the moment', body: 'An illustrated scene sets out the place, the people and what is at stake.'},
  {title: 'Hear the perspectives', body: 'Advisers disagree. Weigh what each priority would cost.'},
  {title: 'Make your choice', body: 'Divide a budget, give your counsel and follow an imagined outcome.'},
  {title: 'Meet the history', body: 'Compare your reasoning with what the record shows, and what it leaves open.'},
];

const labels = [
  {kind: 'documented', name: 'Documented', body: 'Dates, places and events taken from sources you can read yourself.'},
  {kind: 'interpreted', name: 'Interpreted', body: 'How historians explain those events. We say when views differ.'},
  {kind: 'imagined', name: 'Imagined', body: 'Your role, the advisers, budgets and outcomes. Always marked as fiction.'},
] as const;

const sources = [
  {group: 'Umayyad cases · 691–706', items: [
    {name: 'Encyclopaedia Britannica: Dome of the Rock', url: 'https://www.britannica.com/topic/Dome-of-the-Rock'},
    {name: 'Encyclopaedia Britannica: Coin, Islamic coins', url: 'https://www.britannica.com/money/coin/Coins-of-Asia'},
    {name: 'Encyclopaedia Britannica: ʿAbd al-Malik', url: 'https://www.britannica.com/biography/Abd-al-Malik-Umayyad-caliph'},
    {name: 'Encyclopaedia Britannica: Great Mosque of Damascus', url: 'https://www.britannica.com/topic/Great-Mosque-of-Damascus'},
    {name: 'Encyclopaedia Britannica: Umayyad dynasty', url: 'https://www.britannica.com/topic/Umayyad-dynasty-Islamic-history'},
  ]},
  {group: 'Cairo · 969', items: [
    {name: 'Egypt’s Ministry of Tourism and Antiquities', url: 'https://egymonuments.gov.eg/en/historical-periods/fatimids-dynasty/'},
    {name: 'Ashmolean Museum', url: 'https://islamicceramics.ashmolean.org/Fatimids/history.htm'},
    {name: 'The Metropolitan Museum of Art', url: 'https://www.metmuseum.org/essays/the-art-of-the-fatimid-period-909-1171'},
  ]},
  {group: 'Baghdad · 762', items: [
    {name: 'Encyclopaedia Britannica: History of Baghdad', url: 'https://www.britannica.com/place/Baghdad/History'},
    {name: 'Encyclopaedia Britannica: al-Manṣūr', url: 'https://www.britannica.com/biography/al-Mansur-Abbasid-caliph'},
    {name: 'Encyclopaedia Iranica: Baghdad before the Mongol invasion', url: 'https://www.iranicaonline.org/articles/baghdad/baghdad-iranian-connection-i-pr-mongol/'},
  ]},
];

/** Sent to Buttondown as a tag. Buttondown creates a tag the first time it sees one. */
const interests = [
  {group: 'The Islamic world', options: [
    {value: 'The Umayyads', label: 'The Umayyads: Damascus and Jerusalem'},
    {value: 'Baghdad and the Abbasid world', label: 'Baghdad and the Abbasid world'},
    {value: 'Cairo and the medieval Islamic world', label: 'Cairo and the Fatimids'},
    {value: 'Seljuks, Ayyubids and Mamluks', label: 'Seljuks, Ayyubids and Mamluks'},
    {value: 'al-Andalus and North Africa', label: 'al-Andalus and North Africa'},
    {value: 'The Ottoman Empire', label: 'The Ottoman Empire'},
    {value: 'Safavids and Mughals', label: 'Safavids and Mughals'},
  ]},
  {group: 'Other worlds', options: [
    {value: 'Byzantium', label: 'Byzantium'},
    {value: 'Imperial China', label: 'Imperial China'},
    {value: 'Medieval Europe', label: 'Medieval Europe'},
    {value: 'African kingdoms', label: 'African kingdoms'},
    {value: 'The Americas', label: 'The Americas'},
    {value: 'Ancient Egypt', label: 'Ancient Egypt'},
    {value: 'Ancient Rome', label: 'Ancient Rome'},
    {value: 'Other world histories', label: 'Other world histories'},
  ]},
  {group: 'Anything', options: [
    {value: 'Here for the choices', label: 'I’m here for the choices'},
  ]},
];

const faqs: {q: string; a: ReactNode}[] = [
  {q: 'Is this a game or a history lesson?', a: 'A story you take part in. You make decisions inside a real historical moment, then compare your thinking with the record. The learning comes from the comparison.'},
  {q: 'Do I need to know history already?', a: 'No. Each case gives you the context you need. Curiosity is enough.'},
  {q: 'Can I play it now?', a: <>Yes. The <a href={APP_URL} target="_blank" rel="noopener noreferrer">browser preview</a> has six cases in the Islamic world: four draft Umayyad cases, a draft Baghdad case and Cairo. Pick an era, then a power and a case, and play them in any order. On iPhone, open it in Safari and add it to your Home Screen. Character animation, artwork for most cases and the full app are still in development.</>},
  {q: 'What comes next?', a: 'More powers across all six eras of the Islamic world, from the Rashidun to the Ottomans, and new worlds: Byzantium, Imperial China, Medieval Europe, African kingdoms and the Americas are listed as coming soon, in no fixed order. Tell us in the signup form which one you would like to explore. It shapes what we research next.'},
  {q: 'When will it launch, and what will it cost?', a: 'No release date, platforms or pricing have been announced. Joining the list is free and commits you to nothing.'},
];

/* ───────────────────────── Small pieces ───────────────────────── */

function Icon({name}: {name: 'compass' | 'play' | 'check' | 'arrow'}) {
  const paths = {
    compass: <><circle cx="12" cy="12" r="9" /><path d="m16 8-3 5-5 3 3-5z" /></>,
    play: <path d="m9 5 11 7-11 7z" />,
    check: <path d="m5 12 4 4L19 6" />,
    arrow: <path d="M5 12h14m-6-6 6 6-6 6" />,
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function Label({kind, children}: {kind: 'documented' | 'interpreted' | 'imagined'; children?: ReactNode}) {
  return <span className={`label label-${kind}`}>{children ?? kind}</span>;
}

function Wordmark() {
  return <a href="#" className="wordmark" aria-label="Chronicle home"><span aria-hidden="true"><Icon name="compass" /></span>chronicle<span className="brand-period">.</span></a>;
}

function PlayLink({children = 'Play the preview', className = 'button primary'}: {children?: ReactNode; className?: string}) {
  return <a href={APP_URL} target="_blank" rel="noopener noreferrer" className={className}><Icon name="play" />{children}</a>;
}

/* ───────────────────────── Page ───────────────────────── */

export default function Landing() {
  const [choice, setChoice] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [menu, setMenu] = useState(false);
  const [interest, setInterest] = useState('');
  const [joined, setJoined] = useState(false);
  const [utm] = useState(readUtm);
  const resultRef = useRef<HTMLDivElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  const signupRef = useRef<HTMLElement>(null);

  function choose(i: number) {
    setChoice(i);
    setRevealed(false);
    requestAnimationFrame(() => resultRef.current?.focus());
  }

  function reveal() {
    setRevealed(true);
    requestAnimationFrame(() => revealRef.current?.focus());
  }

  /**
   * The browser posts the form to Buttondown in a new tab. Swapping the form
   * for the thank-you message waits a tick, because removing the form during
   * its own submit event would cancel the submission.
   */
  function submitted() {
    setTimeout(() => {
      setJoined(true);
      signupRef.current?.focus();
    }, 0);
  }

  const close = () => setMenu(false);

  return <>
    <a href="#main" className="skip-link">Skip to content</a>

    {/* Header */}
    <header className="site-header" onKeyDown={e => { if (e.key === 'Escape') close(); }}>
      <Wordmark />
      <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menu} aria-controls="main-navigation" onClick={() => setMenu(!menu)}>{menu ? 'Close' : 'Menu'}</button>
      <nav id="main-navigation" className={menu ? 'open' : ''} aria-label="Main navigation">
        <a href="#try" onClick={close}>Try a choice</a>
        <a href="#journeys" onClick={close}>Eras</a>
        <a href="#approach" onClick={close}>Our approach</a>
        <a href="#early-access" onClick={close}>Playtest list</a>
        <PlayLink className="nav-cta">Play now</PlayLink>
      </nav>
    </header>

    <main id="main">
      {/* Hero */}
      <section className="hero" aria-labelledby="hero-title" style={tileStyle(UMAYYAD, .28)}>
        <div className="hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">An interactive history adventure</span>
            <h1 id="hero-title">Step into history.<br />Face the choices.<br /><em>Discover what really happened.</em></h1>
            <p className="lead">Choose an era of the Islamic world, from the Umayyads to the Ottomans, and stand inside one of its turning points. Weigh the advice, make the call, then see how your thinking compares with the historical record.</p>
            <div className="hero-actions">
              <PlayLink className="button light" />
              <a href="#early-access" className="button outline-light">Join the playtest list</a>
            </div>
            <p className="hero-note">Free · Plays in your browser · No account needed</p>
          </div>
          <figure className="phone">
            <div className="phone-frame">
              <img src="/assets/app-home.webp" alt="The Chronicle app’s Journey screen, showing the Dome of the Rock case on a green patterned tile with a Begin your story button, and below it a choice of worlds, starting with the Islamic world" width={750} height={1560} />
            </div>
            <figcaption>The browser preview as it runs today</figcaption>
          </figure>
        </div>
      </section>

      {/* Sample decision */}
      <section id="try" className="section try" aria-labelledby="try-title">
        <div className="section-head">
          <span className="eyebrow">Try one choice · Cairo, 969</span>
          <h2 id="try-title">A new capital.<br /><em>What comes first?</em></h2>
          <p>You advise on the founding of a new city beside an established one. Every option has a cost.</p>
        </div>
        <div className="decision">
          <div className="decision-options" role="group" aria-label="Your recommendation">
            {choices.map((c, i) => <button key={c.title} type="button" onClick={() => choose(i)} aria-pressed={choice === i} className={`choice${choice === i ? ' selected' : ''}`}>
              <span className="choice-letter">{choice === i ? <Icon name="check" /> : String.fromCharCode(65 + i)}</span>
              <span><strong>{c.title}</strong><small>{c.detail}</small></span>
            </button>)}
          </div>
          <div className="decision-result">
            {choice === null
              ? <div className="result-empty"><Icon name="compass" /><p>Choose a recommendation to see where it leads.</p></div>
              : <>
                <div className="result-card" ref={resultRef} tabIndex={-1} aria-live="polite">
                  <Label kind="imagined">Imagined outcome</Label>
                  <h3>{choices[choice].result}</h3>
                  <p>{choices[choice].consequence}</p>
                  {!revealed ? <button type="button" className="button primary" onClick={reveal}>What really happened? <Icon name="arrow" /></button> : null}
                </div>
                {revealed ? <div className="result-card reveal" ref={revealRef} tabIndex={-1} aria-live="polite">
                  <Label kind="documented">What really happened</Label>
                  <h3>Two cities, side by side.</h3>
                  <p>The Fatimids founded Cairo in 969, north of the existing city of Fustat. The caliph al-Muʿizz moved his court there in 973. The new court city and the established commercial centre lived alongside one another.</p>
                  <p className="fine">Your three options are teaching devices, not recorded decisions. Source: <a href="https://islamicceramics.ashmolean.org/Fatimids/history.htm" target="_blank" rel="noopener noreferrer">Ashmolean Museum</a>.</p>
                  <div className="reveal-actions">
                    <PlayLink>Play the full case</PlayLink>
                    <a href="#early-access" className="text-link">Get invited to new cases <Icon name="arrow" /></a>
                  </div>
                </div> : null}
              </>}
          </div>
        </div>
      </section>

      {/* Worlds, eras and cases */}
      <section id="journeys" className="section journeys" aria-labelledby="journeys-title">
        <div className="section-head">
          <span className="eyebrow">Worlds and eras</span>
          <h2 id="journeys-title">Starting in the Islamic world.<br /><em>More worlds to come.</em></h2>
          <p>Choose a world, then an era, then a power and one of its cases. Each case is a short episode built around one decision and the people living through it. {say(caseCount)} cases are playable now, in {say(openEras).toLowerCase()} of the Islamic world’s six eras.</p>
        </div>
        <ol className="eras" aria-label="Eras of the Islamic world">
          {eras.map(e => {const n = casesInEra(e.id); return <li key={e.id} className={n ? 'open' : undefined}>
            <span className="era-years">{e.years}</span>
            <strong>{e.name}</strong>
            <span className="era-count">{n ? `${n} ${n === 1 ? 'case' : 'cases'}` : 'Coming soon'}</span>
            <span className="era-powers">{e.powers.join(' · ')}</span>
          </li>})}
        </ol>
        <h3 className="subhead">Playable now</h3>
        <div className="periods">
          {powers.map(p => <article key={p.id} className={`period${p.cases.length > 2 ? ' wide' : ''}`} aria-labelledby={`period-${p.id}`}>
            <div className="period-tile" style={tileStyle(p.palette)}>
              <span className="period-years">{eras.find(e => e.id === p.era)!.name} · {p.years}</span>
              <h3 id={`period-${p.id}`}>{p.name}</h3>
              <span className="period-count">{p.cases.length} {p.cases.length === 1 ? 'case' : 'cases'}</span>
            </div>
            <ol className="cases">
              {p.cases.map((c, i) => <li key={c.title}>
                <span className="case-meta">Case {i + 1} · {c.city} · {c.year}{c.draft ? ' · Draft' : ''}</span>
                <strong>{c.title}</strong>
                <p>{c.body}</p>
              </li>)}
            </ol>
          </article>)}
        </div>
        <div className="soon">
          <h3 className="subhead">Other worlds, coming soon</h3>
          <ul className="soon-tiles">
            {otherWorlds.map(w => <li key={w} style={tileStyle(SOON, .22)}><strong>{w}</strong><span>Coming soon</span></li>)}
          </ul>
        </div>
        <div className="periods-actions">
          <PlayLink>Play in your browser</PlayLink>
          <a href="#early-access" className="text-link">Tell us which history to open next <Icon name="arrow" /></a>
        </div>
        <p className="fine">Eras are a way to browse, not a historical verdict; historians draw these lines differently. Draft cases are sourced but still need specialist review. Only Cairo has artwork so far; the patterns are decorative, not historical designs.</p>
      </section>

      {/* How it works */}
      <section className="section how" aria-labelledby="how-title">
        <div className="section-head center">
          <span className="eyebrow">How a case works</span>
          <h2 id="how-title">A few minutes inside<br /><em>a turning point.</em></h2>
        </div>
        <ol className="steps">
          {steps.map((s, i) => <li key={s.title}><span className="step-num">{String(i + 1).padStart(2, '0')}</span><h3>{s.title}</h3><p>{s.body}</p></li>)}
        </ol>
      </section>

      {/* Approach — light section */}
      <section id="approach" className="approach" aria-labelledby="approach-title">
        <div className="section">
          <div className="section-head">
            <span className="eyebrow">Our approach</span>
            <h2 id="approach-title">Real history.<br /><em>Clearly labelled.</em></h2>
            <p>A good story should make you more curious about the evidence, not less. Everything in Chronicle carries one of three labels.</p>
          </div>
          <ul className="labels">
            {labels.map(l => <li key={l.kind}><Label kind={l.kind}>{l.name}</Label><p>{l.body}</p></li>)}
          </ul>
          <details className="sources">
            <summary>Where our research starts</summary>
            <div className="source-groups">
              {sources.map(g => <div key={g.group}><h3>{g.group}</h3><ul>{g.items.map(s => <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.name}</a></li>)}</ul></div>)}
            </div>
            <p className="fine">These are introductory sources; each case lists its own, including Wikipedia articles for finer details. Arabic primary-source research and specialist review are still to come. The Cairo artwork is an artistic interpretation, not a reconstruction.</p>
          </details>
        </div>
      </section>

      {/* Waitlist */}
      <section id="early-access" className="waitlist" ref={signupRef} tabIndex={-1} aria-labelledby="waitlist-title" style={tileStyle(ABBASID, .22)}>
        <div className="waitlist-copy">
          <span className="eyebrow">Playtest list</span>
          <h2 id="waitlist-title">Help shape<br /><em>the next chapter.</em></h2>
          <p>Get invitations to playtest new cases, eras and worlds, and occasional updates as Chronicle develops.</p>
          <p className="fine">Free · No account or payment details · No release date announced yet</p>
        </div>
        <div className="signup-card">
          {!BUTTONDOWN_USERNAME
            ? <div className="success-state">
              <h3>Signups open soon</h3>
              <p>The playtest list isn’t taking signups just yet. In the meantime, the browser preview is ready to play.</p>
              <PlayLink>Play the preview</PlayLink>
            </div>
            : joined
            ? <div className="success-state" role="status">
              <span className="success-icon"><Icon name="check" /></span>
              <h3>Almost there.</h3>
              <p>Buttondown, our email service, opened in a new tab to finish your signup. If it asks you to confirm, check your inbox for its email.</p>
              <p className="fine">Every email will include a link to leave the list.</p>
              <PlayLink>Play the preview while you wait</PlayLink>
              <button type="button" className="text-button" onClick={() => { setJoined(false); setInterest(''); }}>Add another email</button>
            </div>
            : <form action={buttondownAction(BUTTONDOWN_USERNAME)} method="post" target="_blank" onSubmit={submitted}>
              <h3>Join the playtest list</h3>
              <label htmlFor="email">Email address</label>
              <input id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" inputMode="email" maxLength={254} required />
              <label htmlFor="interest">Which history would you like to explore? <span className="optional">Optional</span></label>
              {/* Only sent as a tag when a setting is chosen. */}
              <select id="interest" name={interest ? 'tag' : undefined} value={interest} onChange={e => setInterest(e.target.value)}>
                <option value="">Choose a setting</option>
                {interests.map(g => <optgroup key={g.group} label={g.group}>{g.options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}</optgroup>)}
              </select>
              {Object.entries(utm).map(([key, value]) => <input key={key} type="hidden" name={`metadata__${key}`} value={value} />)}
              {choice !== null ? <input type="hidden" name="metadata__sample_choice" value={choices[choice].title} /> : null}
              <label className="consent"><input type="checkbox" required /><span>Email me playtest invitations and occasional Chronicle updates. <a href="/privacy/">How we use your information</a>.</span></label>
              <button className="button primary wide" type="submit">Join the playtest list</button>
              <p className="fine form-note">Signups are handled by Buttondown and open in a new tab.</p>
            </form>}
        </div>
      </section>

      {/* FAQ */}
      <section className="section faq" aria-labelledby="faq-title">
        <div className="section-head">
          <span className="eyebrow">Questions</span>
          <h2 id="faq-title">Before you<br /><em>step inside.</em></h2>
        </div>
        <div className="faq-list">
          {faqs.map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}
        </div>
      </section>
    </main>

    <footer className="site-footer">
      <Wordmark />
      <p>The past has more to tell.</p>
      <div>
        <a href="/privacy/">Privacy</a>
        <a href={APP_URL} target="_blank" rel="noopener noreferrer">Play preview</a>
        <a href="#early-access">Playtest list</a>
        <span>© {new Date().getUTCFullYear()} Chronicle</span>
      </div>
    </footer>

    <div className="mobile-bar">
      <PlayLink>Play now</PlayLink>
      <a href="#early-access" className="button outline">Join list</a>
    </div>
  </>;
}
