import React,{useState,useEffect,useLayoutEffect,useRef} from 'react';
import {createRoot} from 'react-dom/client';
import {Router,Link,useRouter} from './router';
import {Hero,Logos,AboutSection,ServicesSection,Process,Comparison,Testimonials,FAQ} from './Sections';
import {services,projects,articles,plans} from './data';
import './styles.css';
import './scroll-projects.css';
import './navigation.css';
import './footer.css';
import './motion.css';
import {useScrollReveal} from './motion';
const asset=name=>`/assets/${name}`;
const links=[['Home','/'],['About','/about'],['Services','/services'],['Works','/works'],['Pricing','/pricing'],['Blog','/blog'],['Contact','/contact']];
const email=import.meta.env.VITE_CONTACT_EMAIL||'';
function Brand({footer=false}){return <Link to="/" className={'brand '+(footer?'footer-brand':'')} aria-label="XporateGrowth home"><img src={asset('logo-mark.svg')} alt=""/><span><b>X</b>porateGrowth</span></Link>}
function Button({to,onClick,children,variant='primary',type='button'}){const cls='btn '+variant;return to?<Link to={to} className={cls}>{children}<i aria-hidden="true">↗</i></Link>:<button type={type} onClick={onClick} className={cls}>{children}<i aria-hidden="true">↗</i></button>}
function Header({openDialog,count}){
  const [menu,setMenu]=useState(false);
  const {path}=useRouter();
  const nav=useRef(null);
  const primaryLinks=links.filter(([name])=>['About','Services','Works','Pricing','Blog'].includes(name));

  useEffect(()=>{setMenu(false)},[path]);
  useEffect(()=>{
    const close=e=>{
      if(e.key==='Escape'){
        setMenu(false);
        nav.current?.querySelector('.menu-toggle')?.focus();
      }else if(e.type==='pointerdown'&&!nav.current?.contains(e.target)){
        setMenu(false);
      }
    };
    document.addEventListener('pointerdown',close);
    document.addEventListener('keydown',close);
    return()=>{
      document.removeEventListener('pointerdown',close);
      document.removeEventListener('keydown',close);
    };
  },[]);

  return <header className="nav-shell"><nav className="nav" ref={nav} aria-label="Main navigation">
    <Brand/>
    <div className={'navlinks '+(menu?'open':'')} id="navlinks">
      {primaryLinks.map(([name,to])=><Link key={to} to={to} aria-current={path===to||path.startsWith(to+'/')?'page':undefined} onClick={()=>setMenu(false)}>{name}</Link>)}
      <Link className="mobile-nav-cta" to="/contact" onClick={()=>setMenu(false)}>Send Inquiry <span aria-hidden="true">↗</span></Link>
    </div>
    <div className="nav-end">
      <button className="cart" aria-label={`Open inquiry basket, ${count} saved items`} onClick={()=>{setMenu(false);openDialog('basket')}}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M2 3h3l3 14h11l3-10H6M9 21h.01M19 21h.01" strokeLinecap="round" strokeLinejoin="round"/></svg>
        {count>0&&<span>{count}</span>}
      </button>
      <Link className="nav-cta" to="/contact">Send Inquiry <span aria-hidden="true">↗</span></Link>
      <button className="menu-toggle" type="button" aria-label={menu?'Close menu':'Open menu'} aria-expanded={menu} aria-controls="navlinks" onClick={()=>{setMenu(!menu);if(!menu)requestAnimationFrame(()=>nav.current?.querySelector('.navlinks a')?.focus())}}><span></span><span></span></button>
    </div>
  </nav></header>;
}
function Closing({openDialog}){return <section className="closing" aria-label="Start your project"><div className="closing-inner"><h2>Ready to <em>see</em><br/><em>real</em> Results</h2><div className="actions"><Button to="/contact" variant="light">Let’s Contact</Button><button className="text-link" onClick={()=>openDialog('call')}>Book a call ↗</button></div></div></section>}
function Footer(){const [status,setStatus]=useState('');return <footer className="footer"><div className="wrap footer-grid"><div><Brand footer/><p>Digital growth agency</p><span>Web development · Marketing · CRO</span><p>Get in touch</p>{email?<a href={`mailto:${email}`}>{email}</a>:<Link to="/contact">Send a project inquiry ↗</Link>}</div><div><h4>Main</h4>{links.map(([name,to])=><Link key={to} to={to}>{name}</Link>)}</div><div><h4>Explore</h4><Link to="/services/website-development">Web development</Link><Link to="/services/shopify-development">Shopify</Link><Link to="/services/seo">SEO</Link><h4 className="utility">Utility</h4><Link to="/privacy">Privacy notice</Link><Link to="/style-guide">Style guide</Link></div><div><h3>Newsletter for updates</h3><p>Subscribe to get more updates</p><form className="newsletter" onSubmit={e=>{e.preventDefault();setStatus('Newsletter is not connected yet. No email was sent.')}}><label className="sr-only" htmlFor="newsletter-email">Email address</label><input id="newsletter-email" type="email" name="email" required placeholder="Enter your email"/><button aria-label="Subscribe">↗</button></form><p className="form-status" role="status">{status}</p></div></div><div className="footer-watermark" aria-hidden="true">XporateGrowth</div><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} XporateGrowth.</span><button onClick={()=>window.scrollTo({top:0,behavior:'smooth'})}>Back to top ↑</button></div></footer>}
function ProjectCard({p,index}){return <article className={`project ${index===0?'wide':''} ${p.art?'art '+p.art:''}`} >{p.image&&<img src={asset(p.image)} alt="Abstract project concept" loading="lazy"/>}<Link className="project-overlay" to={'/works/'+p.slug}><span>{p.title}</span><i aria-hidden="true">↗</i></Link></article>}
function WorkSection({grid=false}){
  const section=useRef(null),track=useRef(null),progress=useRef(null),previous=useRef(null),next=useRef(null),drag=useRef(null),suppress=useRef(false);
  const scrollDistance=useRef(0);

  useLayoutEffect(()=>{
    if(grid)return;
    const sectionEl=section.current,trackEl=track.current;
    const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame;
    const updateControls=left=>{
      const max=scrollDistance.current;
      if(progress.current){
        const value=max?Math.round(left/max*100):0;
        progress.current.value=value;
        progress.current.style.setProperty('--gallery-progress',`${value}%`);
      }
      if(previous.current)previous.current.disabled=left<=1;
      if(next.current)next.current.disabled=left>=max-1;
    };
    const sync=()=>{
      if(reducedMotion.matches){
        updateControls(trackEl.scrollLeft);
        return;
      }
      const start=sectionEl.getBoundingClientRect().top+window.scrollY;
      const left=Math.max(0,Math.min(scrollDistance.current,window.scrollY-start));
      trackEl.scrollLeft=left;
      updateControls(left);
    };
    const requestSync=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(sync)};
    const measure=()=>{
      scrollDistance.current=Math.max(0,trackEl.scrollWidth-trackEl.clientWidth);
      sectionEl.style.setProperty('--scroll-distance',reducedMotion.matches?'0px':`${scrollDistance.current}px`);
      requestSync();
    };
    const observer=new ResizeObserver(measure);
    observer.observe(trackEl);
    window.addEventListener('scroll',requestSync,{passive:true});
    trackEl.addEventListener('scroll',requestSync,{passive:true});
    window.addEventListener('resize',measure);
    reducedMotion.addEventListener('change',measure);
    measure();
    return()=>{
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll',requestSync);
      trackEl.removeEventListener('scroll',requestSync);
      window.removeEventListener('resize',measure);
      reducedMotion.removeEventListener('change',measure);
    };
  },[grid]);

  const scrollToCard=(left,behavior='smooth')=>{
    const trackEl=track.current;
    if(!trackEl)return;
    const clamped=Math.max(0,Math.min(scrollDistance.current,left));
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches){
      trackEl.scrollTo({left:clamped,behavior:'instant'});
    }else{
      const start=section.current.getBoundingClientRect().top+window.scrollY;
      window.scrollTo({top:start+clamped,behavior});
    }
  };
  const move=direction=>{
    const card=track.current?.querySelector('.project');
    if(card){
      const gap=parseFloat(getComputedStyle(track.current).columnGap)||0;
      scrollToCard(track.current.scrollLeft+direction*(card.offsetWidth+gap));
    }
  };
  if(grid)return <section className="section projects all-works wrap" id="works"><div className="work-grid" aria-label="Selected project concepts">{projects.map((p,i)=><ProjectCard key={p.slug} p={p} index={i}/>)}</div></section>;
  return <section ref={section} className="section projects scroll-projects" id="works"><div className="projects-sticky">
    <div className="center"><h2>We have <em>built</em></h2><p>We go beyond traditional marketing. Explore our creative growth concepts.</p></div>
    <div ref={track} className="project-track" tabIndex={0} aria-label="Selected project concepts" onPointerDown={e=>{if(e.pointerType==='mouse'&&e.button===0){drag.current={x:e.clientX,left:track.current.scrollLeft,moved:false};suppress.current=false;}}} onPointerMove={e=>{if(!drag.current)return;if(e.buttons!==1){drag.current=null;track.current.classList.remove('dragging');return;}const dx=e.clientX-drag.current.x;if(Math.abs(dx)>8||drag.current.moved){drag.current.moved=true;track.current.classList.add('dragging');scrollToCard(drag.current.left-dx,'instant');}}} onPointerUp={()=>{if(drag.current?.moved)suppress.current=true;drag.current=null;track.current?.classList.remove('dragging');}} onPointerLeave={()=>{drag.current=null;track.current?.classList.remove('dragging');}} onDragStart={e=>e.preventDefault()} onClickCapture={e=>{if(suppress.current){e.preventDefault();e.stopPropagation();suppress.current=false;}}} onKeyDown={e=>{if(e.target===track.current&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}}}>{projects.map((p,i)=><ProjectCard key={p.slug} p={p} index={i}/>)}</div>
    <div className="wrap gallery-scrubber"><span>Scroll to explore</span><input ref={progress} type="range" min="0" max="100" defaultValue="0" aria-label="Project gallery position" onChange={e=>{e.target.style.setProperty('--gallery-progress',`${e.target.value}%`);scrollToCard(scrollDistance.current*Number(e.target.value)/100,'instant')}}/></div>
    <div className="wrap carousel-controls"><Link to="/works">Explore all work ↗</Link><div><button ref={previous} className="round" aria-label="Previous projects" onClick={()=>move(-1)}>←</button><button ref={next} className="round" aria-label="Next projects" onClick={()=>move(1)}>→</button></div></div>
  </div></section>;
}
function ArticleArt({a}){return <div className={'blog-art '+a.art}><span>↗</span><strong>{a.symbol}</strong></div>}
function BlogSection({full=false}){return <section className="wrap section blog" id="blog">{!full&&<div className="section-head"><div><h2>Read <em>articles</em></h2><p>Expert insights to help your brand grow.</p></div><Button to="/blog">All Articles</Button></div>}<div className="blog-grid">{articles.map(a=><article key={a.slug}><Link to={'/blog/'+a.slug} aria-label={a.title}><ArticleArt a={a}/></Link><small>{a.tag}</small><h3><Link to={'/blog/'+a.slug}>{a.title} ↗</Link></h3></article>)}</div></section>}
function PageHero({eyebrow,title,italic,description}){return <section className="page-hero"><div className="wrap"><p className="eyebrow">{eyebrow}</p><h1>{title} <em>{italic}</em></h1><p>{description}</p></div></section>}
function ServiceGrid(){return <section className="wrap section"><div className="services-grid extended">{services.map(s=><article className="service" key={s.slug}><img src={asset(s.icon)} alt=""/><h3>{s.title}</h3><p>{s.desc}</p><Link className="service-detail-link" to={'/services/'+s.slug}>Explore service ↗</Link></article>)}</div></section>}
function PlanGrid(){return <section className="wrap section pricing-grid">{plans.map((p,i)=><article key={p.slug} className={'plan-card '+(i===1?'featured':'')}><p className="eyebrow">{i===1?'GROWTH FOCUS':'CUSTOM PACKAGE'}</p><h2>{p.title}</h2><p>{p.desc}</p><h3>Custom quote</h3><ul>{p.items.map(x=><li key={x}><b>✓</b>{x}</li>)}</ul><Button to={'/pricing/'+p.slug} variant={i===1?'light':'primary'}>Explore plan</Button></article>)}</section>}
function Detail({kind,item,openDialog,basket,save}){const isWork=kind==='works';return <><PageHero eyebrow={item.tag||'CUSTOM PACKAGE'} title={item.title} description={item.desc}/><section className="wrap section detail-grid"><div className={'detail-art '+(item.art||'')} >{item.image?<img src={asset(item.image)} alt="Project concept"/>:item.icon?<img className="detail-icon" src={asset(item.icon)} alt=""/>:<span className="detail-symbol">↗</span>}</div><div><p className="eyebrow">{isWork?'ILLUSTRATIVE PROJECT CONCEPT':'WHAT IS INCLUDED'}</p><h2>Designed for <em>impact.</em></h2><p>{item.desc}</p><ul className="detail-list">{item.items.map(x=><li key={x}><span>✓</span>{x}</li>)}</ul><div className="actions detail-actions">{isWork&&<Button onClick={()=>save(item.slug)}>{basket.includes(item.slug)?'Saved interest':'Save interest'}</Button>}<Button to="/contact" variant={isWork?'soft primary':'primary'}>Request a quote</Button></div></div></section></>}
function ContactForm({call=false,basket=[]}){const [status,setStatus]=useState('');function submit(e){e.preventDefault();const data=new FormData(e.currentTarget);const message=[...data].map(([k,v])=>`${k}: ${v}`).join('\n')+(basket.length?'\n\nSaved interests:\n'+basket.map(slug=>projects.find(p=>p.slug===slug)?.title).filter(Boolean).join('\n'):'');if(!email){setStatus('The contact email is not configured. Set VITE_CONTACT_EMAIL in .env.local to enable email drafts. No data has been sent.');return}window.location.href=`mailto:${email}?subject=${encodeURIComponent(call?'Strategy call request':'Project inquiry')}&body=${encodeURIComponent(message)}`;setStatus('Email draft requested. Send the draft from your email app to complete your inquiry.');}return <form className="inquiry-form" onSubmit={submit}><label>Your name<input name="Name" autoComplete="name" required placeholder="Full name"/></label><label>Email address<input name="Email" type="email" autoComplete="email" required placeholder="you@company.com"/></label><label>Service<select name="Service">{services.map(s=><option key={s.slug}>{s.title}</option>)}<option>Other / not sure yet</option></select></label>{call&&<label>Preferred date<input type="date" name="Preferred date" required min={new Date().toLocaleDateString('en-CA')}/></label>}<label>Project details<textarea name="Project details" required rows="5" placeholder="Tell us about your business and goals"/></label><Button type="submit">Prepare email</Button><p className="form-status" role="status">{status}</p><small>Email draft only; no automatic submission or confirmed booking.</small></form>}
function Modal({kind,close,openDialog,basket,remove}){const ref=useRef(null);useEffect(()=>{const d=ref.current;if(kind&&!d.open)d.showModal();if(!kind&&d.open)d.close()},[kind]);return <dialog ref={ref} aria-labelledby="dialog-heading" onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===ref.current){const r=ref.current.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)close()}}}><div className="modal-head"><h2 id="dialog-heading">{kind==='basket'?'Your inquiry basket':kind==='call'?'Book a strategy call':'Send an inquiry'}</h2><button className="round" onClick={close} aria-label="Close dialog">×</button></div>{kind==='basket'?<>{basket.length?basket.map(slug=><div key={slug} className="basket-row"><span>{projects.find(p=>p.slug===slug)?.title}</span><button onClick={()=>remove(slug)}>Remove</button></div>):<p>No saved interests yet. Browse our work to start.</p>}<div className="modal-actions">{basket.length?<Button onClick={()=>openDialog('inquiry')}>Send inquiry</Button>:<Link to="/works" className="btn primary" onClick={close}>Explore work <i>↗</i></Link>}</div></>:kind&&<ContactForm key={kind} call={kind==='call'} basket={basket}/>}</dialog>}
function App(){const {path}=useRouter();useScrollReveal(path);const [dialog,setDialog]=useState(null);const [basket,setBasket]=useState(()=>{try{const value=JSON.parse(localStorage.getItem('xporategrowth-basket')||'[]');return Array.isArray(value)?value.filter(slug=>projects.some(p=>p.slug===slug)):[]}catch{return []}});useEffect(()=>{try{localStorage.setItem('xporategrowth-basket',JSON.stringify(basket))}catch{}},[basket]);useEffect(()=>{setDialog(null)},[path]);const props={openDialog:setDialog};let page, title='Digital growth agency',closing=true;const [group,slug]=path.split('/').filter(Boolean);const detail=slug&&path.split('/').filter(Boolean).length===2?({services,works:projects,blog:articles,pricing:plans}[group]||[]).find(x=>x.slug===slug):null;
if(path==='/'){page=<><Hero {...props}/><Logos/><AboutSection {...props}/><ServicesSection {...props}/><Process/><WorkSection/><Comparison/><Testimonials/><FAQ/><BlogSection/></>}
else if(path==='/about'){title='About us';page=<><PageHero eyebrow="WHO WE ARE" title="A partner for" italic="real growth." description="Strategy, creative design and technology working together."/><Logos/><AboutSection {...props}/><Comparison/><Process/><Testimonials/></>}
else if(path==='/services'){title='Services';page=<><PageHero eyebrow="WHAT WE DO" title="Smart services." italic="Real impact." description="Digital strategy, modern websites and performance marketing, built around your goals."/><ServiceGrid/><Process/><FAQ/></>}
else if(path==='/works'){title='Selected work';page=<><PageHero eyebrow="SELECTED WORK" title="Ideas into" italic="impact." description="Explore illustrative project concepts and the thinking behind them."/><WorkSection grid/><Comparison/></>}
else if(path==='/pricing'){title='Pricing';page=<><PageHero eyebrow="FLEXIBLE PACKAGES" title="Invest in" italic="your growth." description="Choose a starting point. Every proposal is tailored to the scope and your goals."/><PlanGrid/><Comparison/><FAQ/></>}
else if(path==='/blog'){title='Insights';page=<><PageHero eyebrow="GROWTH JOURNAL" title="Ideas worth" italic="sharing." description="Practical insights about marketing, conversion and digital experiences."/><BlogSection full/></>}
else if(path==='/contact'){title='Contact';closing=false;page=<><PageHero eyebrow="LET’S BUILD TOGETHER" title="Ready for" italic="real results?" description="Tell us what you're building and where you want to go."/><section className="wrap section contact-grid"><div><h2>Start a <em>conversation.</em></h2><p>Whether you need a new website, a better storefront, or a stronger acquisition strategy, we can help define the next step.</p><Button onClick={()=>setDialog('call')}>Request a strategy call</Button></div><div className="contact-card"><ContactForm basket={basket}/></div></section></>}
else if(detail&&group==='blog'){title=detail.title;page=<><PageHero eyebrow={detail.tag} title={detail.title} description={detail.intro}/><article className="wrap section article-body"><ArticleArt a={detail}/>{detail.body.map(([h,p])=><section key={h}><h2>{h}</h2><p>{p}</p></section>)}<Link to="/blog">← All articles</Link></article><BlogSection/></>}
else if(detail){title=detail.title;page=<Detail kind={group} item={detail} basket={basket} save={slug=>setBasket(b=>b.includes(slug)?b:[...b,slug])} {...props}/>}
else if(path==='/privacy'){title='Privacy notice';closing=false;page=<><PageHero eyebrow="UTILITY" title="Privacy" italic="notice."/><article className="wrap section article-body"><p>This frontend stores saved project interests in your browser. Inquiry forms prepare an email in your email app when a recipient is configured. Newsletter submissions are not transmitted. Google Fonts may load from an external service. This notice describes the demo implementation; review and update it before production.</p></article></>}
else if(path==='/style-guide'){title='Style guide';page=<><PageHero eyebrow="DESIGN SYSTEM" title="Our visual" italic="language."/><section className="wrap section"><div className="swatches">{['#202342','#4648ff','#eaf0ff','#b8caf9','#fdfdfd'].map(c=><div key={c}><span style={{background:c}}/>{c}</div>)}</div><h2>Inter meets <em>Instrument Serif.</em></h2><p>Bold clarity, soft gradients and purposeful interactions.</p><Button to="/contact">Get in touch</Button></section></>}
else{title='Page not found';closing=false;page=<><PageHero eyebrow="404" title="Lost in" italic="space?" description="This page does not exist."/><div className="wrap section center"><Button to="/">Back to home</Button></div></>}
useEffect(()=>{document.title=`${title} | XporateGrowth`;const meta=document.querySelector('meta[name="description"]');meta?.setAttribute('content',`${title} — XporateGrowth, conversion-focused web development and digital marketing.`)},[title]);return <><a className="skip" href="#main">Skip to content</a><Header {...props} count={basket.length}/><main id="main" key={path}>{page}{closing&&<Closing {...props}/>}</main><Footer/><Modal kind={dialog} close={()=>setDialog(null)} {...props} basket={basket} remove={slug=>setBasket(b=>b.filter(x=>x!==slug))}/></>}
createRoot(document.getElementById('root')).render(<Router><App/></Router>);
