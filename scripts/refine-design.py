from pathlib import Path
p=Path('app/components/Landing.tsx')
s=p.read_text(encoding='utf-8')
s=s.replace("const signupRef=useRef<HTMLElement>(null);","const signupRef=useRef<HTMLElement>(null);const errorRef=useRef<HTMLDivElement>(null);")
s=s.replace("setError(err instanceof Error?err.message:'Something went wrong. Please try again.')","setError(err instanceof Error?err.message:'Something went wrong. Please try again.');requestAnimationFrame(()=>errorRef.current?.focus())")
s=s.replace('<header className="site-header">','<header className="site-header" onKeyDown={e=>{if(e.key===\'Escape\')setMenu(false)}}>')
s=s.replace('<span>✧</span>chronicle','<span aria-hidden="true"><Symbol name="compass"/></span>chronicle')
s=s.replace('<nav className={menu?', '<nav id="main-navigation" className={menu?')
s=s.replace('aria-expanded={menu} onClick','aria-expanded={menu} aria-controls="main-navigation" onClick')
s=s.replace('A NEW WAY TO EXPERIENCE THE PAST','HISTORY YOU TAKE PART IN')
s=s.replace('Watch a world come to life. Make the difficult decisions.<br className="desktop-break"/> Discover the people and stories behind history.','An animated historical adventure. Explore a living world, make meaningful decisions, and meet the history behind them.')
s=s.replace('For curious minds. No history degree required.','Free to join · No account needed · In development')
marker='</span></div><div className="hero-bottom">'
replacement='''</span></div><aside className="hero-preview" aria-label="Playable Chronicle preview"><div className="preview-top"><span className="preview-emblem"><Symbol name="compass"/></span><span>YOUR FIRST JOURNEY<strong>Cairo, 969 CE</strong></span><span className="preview-tag">Playable preview</span></div><div className="preview-art"><img src="/assets/cairo.webp" alt="Painted Cairo rooftops at sunset"/><div className="preview-art-copy"><span>THE FOUNDING</span><h2>A city.<br/>A beginning.<br/><em>Your decision.</em></h2></div></div><div className="preview-bottom"><p>Listen to the perspectives.<br/>Decide what deserves attention first.</p><a href="https://eldar0904.github.io/chronicle-history/" target="_blank" rel="noopener noreferrer" className="button gold"><Symbol name="play"/>Play the browser preview</a><span>Concept artwork · Interactive prototype</span></div></aside><div className="hero-bottom">'''
assert marker in s
s=s.replace(marker,replacement,1)
s=s.replace('<span className="history-orbit">THE RECORD · THE PERSPECTIVE · THE POSSIBILITY</span>','<span className="history-orbit">THE RECORD · THE PERSPECTIVE · THE POSSIBILITY</span>')
old='<div className="history-symbol" aria-hidden="true"><span>✧</span><i/><span className="history-orbit">THE RECORD · THE PERSPECTIVE · THE POSSIBILITY</span></div>'
new='''<aside className="evidence-note"><Symbol name="book"/><span className="eyebrow">A CLEAR LINE BETWEEN</span><h3>What happened.<br/>What we interpret.<br/><em>What you imagine.</em></h3><p>The story invites you in.<br/>The evidence gives you context.</p><a href="#research-sources">Explore our starting sources</a></aside>'''
assert old in s
s=s.replace(old,new)
s=s.replace('<details className="source-details">','<details id="research-sources" className="source-details">')
s=s.replace('Join the list for an invitation to the first playable episode. Help shape a different way to experience history.','Try the early browser preview today. Join the list for future playtest invitations and help shape what comes next.')
s=s.replace('<form onSubmit={signup}><h3>Your invitation to the past.</h3>','<form onSubmit={signup} aria-busy={submitting}><span className="eyebrow">JOIN THE EARLY EXPLORERS</span><h3>Your invitation to the past.</h3>{error?<div className="form-error-summary" role="alert" ref={errorRef} tabIndex={-1}><strong>We couldn’t save your place.</strong><p>{error}</p><a href="#email">Return to your email address</a></div>:null}')
s=s.replace('autoComplete="email" maxLength={254} required','autoComplete="email" inputMode="email" aria-invalid={Boolean(error&&error.toLowerCase().includes(\'email\'))} aria-describedby="email-help" maxLength={254} required')
s=s.replace('<label htmlFor="interest">','<p id="email-help" className="email-help">For playtest invitations and occasional development updates.</p><details className="optional-preferences"><summary>Tell us which history you’d like to explore <span>Optional</span></summary><label htmlFor="interest">')
s=s.replace('</select><div className="hp"','</select></details><div className="hp"')
s=s.replace('{error?<p className="form-error" role="alert">{error}</p>:null}','')
s=s.replace('The app is in development. A first prototype exists; the visuals and interactions here show its direction. Join the list to be considered for a future playtest. Full character animation and production video are not finished.','The app is in development, and you can <a href="https://eldar0904.github.io/chronicle-history/" target="_blank" rel="noopener noreferrer">play the early browser preview now</a>. The full experience, character animation and production video are still being developed. Join the list for future playtest invitations.')
s=s.replace('<a href="/privacy">Privacy</a><a href="#early-access">Early access</a>','<a href="/privacy">Privacy</a><a href="https://eldar0904.github.io/chronicle-history/" target="_blank" rel="noopener noreferrer">Play preview</a><a href="#early-access">Early access</a>')
s=s.replace('</footer></>','</footer><div className="mobile-join"><span>Your next chapter<br/><strong>starts here.</strong></span><a className="button gold" href="#early-access">Get early access</a></div></>')
s=s.replace('/assets/cairo.png','/assets/cairo.webp')
p.write_text(s,encoding='utf-8')
p=Path('app/layout.tsx');s=p.read_text();s=s.replace("import './globals.css';","import './globals.css';\nimport './refined.css';");p.write_text(s)
