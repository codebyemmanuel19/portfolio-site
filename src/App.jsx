import { useState, useEffect } from 'react';
import Projects, { ProjectPage, getProject } from './Projects.jsx';
import './projects.css';

const NUM = '2349042727249';
const wa = (t) => 'https://wa.me/' + NUM + '?text=' + encodeURIComponent(t);
const WA = wa('Hello Emmanuel, I saw your portfolio and I need help with a website.');

const VIDEO = '/intro.mp4';
const TIKTOK = '';
const INSTAGRAM = '';
const FACEBOOK = '';

const SVCS = [
  { slug: 'websites', title: 'Websites', text: 'Fast, clean websites that work on your customers\' phones.',
    icon: <><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></> },
  { slug: 'whatsapp', title: 'WhatsApp Bots', text: 'Bots that take orders, answer questions and follow up for you.',
    icon: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/> },
  { slug: 'telegram', title: 'Telegram Bots', text: 'Bots for your shop, group or channel on Telegram.',
    icon: <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/> },
  { slug: 'chat', title: 'Website Support Chat', text: 'A chat on your website that answers customers day and night.',
    icon: <><path d="M4 4h16v12H8l-4 4z"/><path d="M8 9h8M8 12h5"/></> },
  { slug: 'google', title: 'Put Your Business on Google', text: 'Get found on Google Maps by people near you.',
    icon: <><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></> },
];

const WORK = {
  websites: { title: 'Websites', intro: 'Websites I built. Open them live and see how they work.', items: [
    { name: 'Amara Atelier fashion store', desc: 'An online fashion store with photo galleries, cart and orders sent to WhatsApp. My own project.', img: '/work/amara-shot.jpg', video: '/work/amara-store.mp4', poster: '/work/amara-poster.jpg', url: 'https://amara-atelier-fashion-store.vercel.app' },
    { name: 'CBE QuickSite', desc: 'Ready-made websites for small businesses. The owner edits text and photos from a simple dashboard.', img: '/quicksite-pc.png' },
  ] },
  whatsapp: { title: 'WhatsApp Bots', intro: 'Bots that sell and reply for your business on WhatsApp.', items: [
    { name: 'Perfume shop bot', desc: 'Customers browse perfumes and order inside WhatsApp.', video: '/work/perfume-bot.mp4' },
  ] },
  telegram: { title: 'Telegram Bots', intro: 'Bots that work for your business on Telegram.', items: [] },
  chat: { title: 'Website Support Chat', intro: 'A chat on your website that answers your customers.', items: [] },
  google: { title: 'Put Your Business on Google', intro: 'How I help businesses show up on Google Maps.', items: [
    { name: 'Google Maps for your business', desc: 'See how customers near you can find your business on Google.', video: '/work/google.mp4', poster: '/work/google-poster.jpg' },
  ] },
};

const getRoute = () => {
  const pm = window.location.hash.match(/^#\/project\/([\w-]+)/);
  if (pm && getProject(pm[1])) return 'p:' + pm[1];
  const m = window.location.hash.match(/^#\/work\/(\w+)/);
  return m && WORK[m[1]] ? m[1] : null;
};

function Media({ item }) {
  const [badImg, setBadImg] = useState(false);
  const [badVid, setBadVid] = useState(false);
  const showImg = item.img && !badImg;
  const showVid = item.video && !badVid;
  if (!showImg && !showVid) return <div className="wsoon">Video coming soon</div>;
  return (
    <>
      {showImg && <img className="wimg" src={item.img} alt={item.name} loading="lazy" onError={() => setBadImg(true)} />}
      {showVid && <video className="wvid" poster={item.poster} src={item.video + '#t=0.1'} controls playsInline preload="metadata" onError={() => setBadVid(true)} />}
    </>
  );
}

function WorkPage({ slug }) {
  const w = WORK[slug];
  const ask = wa('Hello Emmanuel, I saw your ' + w.title + ' work and I want one for my business.');
  return (
    <div className="wpage">
      <div className="wrap">
        <div className="wtop">
          <a className="back" href="#services">&larr; Back</a>
          <div className="logo">CodeBy<b>Emmanuel</b></div>
        </div>
        <span className="eyebrow">My work</span>
        <h1 className="wtitle">{w.title}</h1>
        <p className="wintro">{w.intro}</p>
        {w.items.length === 0 ? (
          <div className="wcard"><div className="wsoon big">Demo coming soon</div></div>
        ) : (
          <div className="wgrid">
            {w.items.map((it) => (
              <div className="wcard" key={it.name}>
                <div className="wmedia"><Media item={it} /></div>
                <div className="wbody">
                  <h3>{it.name}</h3>
                  <p>{it.desc}</p>
                  {it.url && <a className="btn b sm" href={it.url} target="_blank" rel="noreferrer">Visit live site</a>}
                </div>
              </div>
            ))}
          </div>
        )}
        <div className="wcta">
          <a className="btn b" href={ask} target="_blank" rel="noreferrer">DM me for yours</a>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [route, setRoute] = useState(getRoute);

  useEffect(() => {
    const onHash = () => setRoute(getRoute());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    if (route) { window.scrollTo(0, 0); return; }
    const id = window.location.hash.replace('#', '');
    if (id && !id.startsWith('/')) {
      setTimeout(() => { const el = document.getElementById(id); if (el) el.scrollIntoView(); }, 30);
    }
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => { io.disconnect(); window.removeEventListener('scroll', onScroll); };
  }, [route]);

  if (route && route.startsWith('p:')) return <ProjectPage slug={route.slice(2)} />;
  if (route) return <WorkPage slug={route} />;

  return (
    <>
      <div className="hero" id="home">
        <div className="wrap">
          <nav className={scrolled ? 'scrolled' : ''}>
            <div className="logo">CodeBy<b>Emmanuel</b></div>
            <div className={'links' + (open ? ' open' : '')} onClick={() => setOpen(false)}>
              <a href="#projects">Work</a>
              <a href="#services">Services</a>
              <a href="#about">About</a>
              <a href="#contact">Contact</a>
              <a className="btn b sm" href={WA} target="_blank" rel="noreferrer">Hire me</a>
            </div>
            <button className="burger" aria-label="Menu" onClick={() => setOpen(!open)}>
              <i></i><i></i><i></i>
            </button>
          </nav>

          <div className="heroin reveal">
            <h1>Websites and Bots That Help <span>Businesses Sell.</span></h1>
            <p className="sub">I build fast, clean websites and WhatsApp and Telegram bots that work for your business.</p>
            <p className="sub">Tell me what you need. Let's build it.</p>
            <div className="cta">
              <a className="btn b" href={WA} target="_blank" rel="noreferrer">Message me on WhatsApp</a>
              <a className="btn y" href="#services">See my work</a>
            </div>
          </div>

          <div className="teaser reveal d2">
            {VIDEO ? <video className="herovid" src={VIDEO} controls playsInline muted loop autoPlay /> : <div className="playbtn" aria-label="Intro video coming soon"></div>}
          </div>
        </div>
      </div>

      <section className="services" id="services">
        <div className="wrap">
          <span className="eyebrow">What I do</span>
          <h2>Services</h2>
          <div className="svclist">
            {SVCS.map((s) => (
              <div className="svc reveal" key={s.slug}>
                <div className="si"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{s.icon}</svg></div>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <a className="svbtn" href={'#/work/' + s.slug}>View my work</a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Projects />

      <section className="about" id="about">
        <div className="wrap about2 reveal">
          <div>
            <span className="eyebrow">About me</span>
            <h2>A developer you can talk to.</h2>
            <p>I am Emmanuel, a self-taught developer from Port Harcourt. I build websites and bots for businesses, and I run CodeByEmmanuel.</p>
            <p>I built Amara Atelier, an online fashion store, and CBE QuickSite, a website product for small businesses.</p>
            <p>If you need a website or a bot for your business, message me and tell me what you need.</p>
            <a className="btn b" href={WA} target="_blank" rel="noreferrer" style={{marginTop:'14px'}}>Message me on WhatsApp</a>
          </div>
          <div className="photo">
            <div className="ph"><img src="/emmanuel.jpeg" alt="Emmanuel" /></div>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="wrap reveal">
          <h2>Need a website or bot for your business?<br />Stay in touch</h2>
          <p>Have a project in mind? Message me on WhatsApp and tell me what you need. I will reply and we can start the conversation.</p>
          <a className="btn b" href={WA} target="_blank" rel="noreferrer">Contact me</a>
        </div>
      </section>

      <footer className="foot">
        <div className="social">
          {TIKTOK && (
            <a href={TIKTOK} target="_blank" rel="noreferrer" aria-label="TikTok">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.6 6.7a4.8 4.8 0 0 1-3.8-4.2V2h-3.4v13.4a2.9 2.9 0 1 1-2-2.8V9.2a6.3 6.3 0 1 0 5.4 6.2V8.9a8.2 8.2 0 0 0 4.8 1.5V7a4.8 4.8 0 0 1-1-.3z"/></svg>
            </a>
          )}
          {INSTAGRAM && (
            <a href={INSTAGRAM} target="_blank" rel="noreferrer" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></svg>
            </a>
          )}
          {FACEBOOK && (
            <a href={FACEBOOK} target="_blank" rel="noreferrer" aria-label="Facebook">
              <svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.88v2.26h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z"/></svg>
            </a>
          )}
        </div>
        <div className="copy">Copyright &copy; 2026 CodeByEmmanuel</div>
      </footer>
    </>
  );
}