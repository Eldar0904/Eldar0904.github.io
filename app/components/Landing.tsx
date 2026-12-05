'use client';
import {useRef, useState, type FormEvent, type ReactNode} from 'react';

const APP_URL = 'https://eldar0904.github.io/chronicle-history/';

/* ───────────────────────── Content ───────────────────────── */

/** Sample decision. Titles must match `choiceTitles` in app/api/waitlist/route.ts. */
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

const journeys = [
  {
    year: '762',
    city: 'Baghdad',
    era: 'Iraq · The Abbasid era',
    title: 'The Round City',
    body: 'Advise the caliph al-Manṣūr on a new capital, built to show that a dynasty had come to stay. Walls or room to grow?',
    status: 'Draft episode',
  },
  {
    year: '969',
    city: 'Cairo',
    era: 'Egypt · The Fatimid era',
    title: 'The founding',
    body: 'Weigh a new seat of power against the busy city of Fustat beside it. Divide a budget and give your counsel.',
    status: 'Playable',
  },
];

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

/** Values must match `interests` in app/api/waitlist/route.ts. */
const interests = [
  {value: 'Cairo and the medieval Islamic world', label: 'Cairo & the medieval Islamic world'},
  {value: 'Baghdad and the Abbasid world', label: 'Baghdad & the Abbasid world'},
  {value: 'Ancient Egypt', label: 'Ancient Egypt'},
  {value: 'Ancient Rome', label: 'Ancient Rome'},
  {value: 'Medieval Europe', label: 'Medieval Europe'},
  {value: 'Other world histories', label: 'Other world histories'},
  {value: 'Here for the choices', label: 'I’m here for the choices'},
];

const faqs: {q: string; a: ReactNode}[] = [
  {q: 'Is this a game or a history lesson?', a: 'A story you take part in. You make decisions inside a real historical moment, then compare your thinking with the record. The learning comes from the comparison.'},
  {q: 'Do I need to know history already?', a: 'No. Each episode gives you the context you need. Curiosity is enough.'},
  {q: 'Can I play it now?', a: <>Yes. The <a href={APP_URL} target="_blank" rel="noopener noreferrer">browser preview</a> has two episodes: Cairo · 969 and a draft Baghdad · 762. On iPhone, open it in Safari and add it to your Home Screen. Character animation and the full app are still in development.</>},
  {q: 'Which places come next?', a: 'Not decided yet. Tell us in the signup form which history you would like to explore. It shapes what we research next.'},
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

function PlayLink({children = 'Play the first episode', className = 'button gold'}: {children?: ReactNode; className?: string}) {
  return <a href={APP_URL} target="_blank" rel="noopener noreferrer" className={className}><Icon name="play" />{children}</a>;
}

/* ───────────────────────── Page ───────────────────────── */

export default function Landing() {
  const [choice, setChoice] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [menu, setMenu] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [joined, setJoined] = useState(false);
  const [removal, setRemoval] = useState('');
  const resultRef = useRef<HTMLDivElement>(null);
  const revealRef = useRef<HTMLDivElement>(null);
  const signupRef = useRef<HTMLElement>(null);
  const errorRef = useRef<HTMLDivElement>(null);

  function choose(i: number) {
    setChoice(i);
    setRevealed(false);
    requestAnimationFrame(() => resultRef.current?.focus());
  }

  function reveal() {
    setRevealed(true);
    requestAnimationFrame(() => revealRef.current?.focus());
  }

  async function signup(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;
    const form = e.currentTarget;
    const data = new FormData(form);
    const params = new URLSearchParams(window.location.search);
    setError('');
    setSubmitting(true);
    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          email: data.get('email'),
          interest: data.get('interest'),
          consent: data.get('consent') === 'on',
          website: data.get('website'),
          choice: choice === null ? null : choices[choice].title,
          source: params.get('utm_source') || 'direct',
          medium: params.get('utm_medium'),
          campaign: params.get('utm_campaign'),
        }),
      });
      const result = (await response.json()) as {error?: string; removalUrl?: string};
      if (!response.ok) throw new Error(result.error || 'We couldn’t save your place. Please try again.');
      setRemoval(result.removalUrl || '');
      setJoined(true);
      form.reset();
      requestAnimationFrame(() => signupRef.current?.focus());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      requestAnimationFrame(() => errorRef.current?.focus());
    } finally {
      setSubmitting(false);
    }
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
        <a href="#journeys" onClick={close}>Journeys</a>
        <a href="#approach" onClick={close}>Our approach</a>
        <a href="#early-access" onClick={close}>Playtest list</a>
        <PlayLink className="nav-cta">Play now</PlayLink>
      </nav>
    </header>

    <main id="main">
      {/* Hero */}
      <section className="hero" aria-labelledby="hero-title">
        <img className="hero-art" src="/assets/cairo.webp" alt="" fetchPriority="high" />
        <div className="hero-shade" aria-hidden="true" />
        <div className="hero-inner">
          <div className="hero-copy">
            <span className="eyebrow">An interactive history adventure</span>
            <h1 id="hero-title">Step into history.<br />Face the choices.<br /><em>Discover what really happened.</em></h1>
            <p className="lead">Stand inside a real turning point. Weigh the advice, make the call, then see how your thinking compares with the historical record.</p>
            <div className="hero-actions">
              <PlayLink />
              <a href="#early-access" className="button ghost">Join the playtest list</a>
            </div>
            <p className="hero-note">Free · Plays in your browser · No account needed</p>
          </div>
          <figure className="phone">
            <div className="phone-frame">
              <img src="/assets/app-home.webp" alt="The Chronicle app’s Journey screen, showing the Cairo episode and a Begin your story button" width={750} height={1560} />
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
                  {!revealed ? <button type="button" className="button gold" onClick={reveal}>What really happened? <Icon name="arrow" /></button> : null}
                </div>
                {revealed ? <div className="result-card reveal" ref={revealRef} tabIndex={-1} aria-live="polite">
                  <Label kind="documented">What really happened</Label>
                  <h3>Two cities, side by side.</h3>
                  <p>The Fatimids founded Cairo in 969, north of the existing city of Fustat. The caliph al-Muʿizz moved his court there in 973. The new court city and the established commercial centre lived alongside one another.</p>
                  <p className="fine">Your three options are teaching devices, not recorded decisions. Source: <a href="https://islamicceramics.ashmolean.org/Fatimids/history.htm" target="_blank" rel="noopener noreferrer">Ashmolean Museum</a>.</p>
                  <div className="reveal-actions">
                    <PlayLink>Play the full episode</PlayLink>
                    <a href="#early-access" className="text-link">Get invited to new journeys <Icon name="arrow" /></a>
                  </div>
                </div> : null}
              </>}
          </div>
        </div>
      </section>

      {/* Journeys timeline */}
      <section id="journeys" className="section journeys" aria-labelledby="journeys-title">
        <div className="section-head">
          <span className="eyebrow">Journeys</span>
          <h2 id="journeys-title">Two cities.<br /><em>Two beginnings.</em></h2>
          <p>Each journey is a short episode built around one founding moment and the people living through it.</p>
        </div>
        <ol className="timeline">
          {journeys.map(j => <li key={j.year} className="journey">
            <span className="year" aria-hidden="true">{j.year}</span>
            <div className="journey-body">
              <span className="journey-meta">{j.era} · <span className={`status${j.status === 'Playable' ? ' live' : ''}`}>{j.status}</span></span>
              <h3>{j.city} · {j.year} CE<span>{j.title}</span></h3>
              <p>{j.body}</p>
              <PlayLink className="text-link">Play in your browser</PlayLink>
            </div>
          </li>)}
          <li className="journey next">
            <span className="year" aria-hidden="true">?</span>
            <div className="journey-body">
              <span className="journey-meta">Next journey · Not yet chosen</span>
              <h3>Where should we go next?</h3>
              <p>Tell us which history you would like to explore when you join the playtest list.</p>
              <a href="#early-access" className="text-link">Vote with your signup <Icon name="arrow" /></a>
            </div>
          </li>
        </ol>
      </section>

      {/* How it works */}
      <section className="section how" aria-labelledby="how-title">
        <div className="section-head center">
          <span className="eyebrow">How an episode works</span>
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
            <p className="fine">These are introductory sources. Arabic primary-source research and specialist review are still to come. The artwork is an artistic interpretation, not a reconstruction.</p>
          </details>
        </div>
      </section>

      {/* Waitlist */}
      <section id="early-access" className="waitlist" ref={signupRef} tabIndex={-1} aria-labelledby="waitlist-title">
        <div className="waitlist-copy">
          <span className="eyebrow">Playtest list</span>
          <h2 id="waitlist-title">Help shape<br /><em>the next chapter.</em></h2>
          <p>Get invitations to playtest new episodes, and occasional updates as Chronicle develops.</p>
          <p className="fine">Free · No account or payment details · No release date announced yet</p>
        </div>
        <div className="signup-card">
          {joined
            ? <div className="success-state" role="status">
              <span className="success-icon"><Icon name="check" /></span>
              <h3>You’re on the list.</h3>
              <p>Thank you for joining at the beginning. We’ll only use your email for playtest invitations and occasional development updates.</p>
              <p className="fine">No confirmation email is sent automatically.</p>
              {removal ? <a href={removal} className="text-link">Save your private list-removal link</a> : <p className="fine">If you joined before, your original entry is kept.</p>}
              <PlayLink>Play the preview while you wait</PlayLink>
              <button type="button" className="text-button" onClick={() => { setJoined(false); setRemoval(''); }}>Add another email</button>
            </div>
            : <form onSubmit={signup} aria-busy={submitting}>
              <h3>Join the playtest list</h3>
              {error ? <div className="form-error" role="alert" ref={errorRef} tabIndex={-1}><strong>We couldn’t save your place.</strong><p>{error}</p><a href="#email">Return to your email address</a></div> : null}
              <label htmlFor="email">Email address</label>
              <input id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" inputMode="email" aria-invalid={Boolean(error && error.toLowerCase().includes('email'))} maxLength={254} required />
              <label htmlFor="interest">Which history would you like to explore? <span className="optional">Optional</span></label>
              <select id="interest" name="interest" defaultValue="">
                <option value="">Choose a setting</option>
                {interests.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
              <div className="hp" aria-hidden="true"><label htmlFor="website">Leave this empty</label><input name="website" id="website" tabIndex={-1} autoComplete="off" /></div>
              <label className="consent"><input name="consent" type="checkbox" required /><span>Email me playtest invitations and occasional Chronicle updates. <a href="/privacy">How we use your information</a>.</span></label>
              <button className="button gold wide" type="submit" disabled={submitting}>{submitting ? 'Saving your place…' : 'Join the playtest list'}</button>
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
        <a href="/privacy">Privacy</a>
        <a href={APP_URL} target="_blank" rel="noopener noreferrer">Play preview</a>
        <a href="#early-access">Playtest list</a>
        <span>© {new Date().getUTCFullYear()} Chronicle</span>
      </div>
    </footer>

    <div className="mobile-bar">
      <PlayLink>Play now</PlayLink>
      <a href="#early-access" className="button ghost">Join list</a>
    </div>
  </>;
}
