import { useState, useEffect } from 'react';

const WA = 'https://wa.me/2349042727249?text=' + encodeURIComponent('Hello Emmanuel, I saw your portfolio and I need help with a website.');

const VIDEO = '/intro.mp4';

export default function App() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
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
  }, []);
  return (
    <>
      <div className="hero" id="home">
        <div className="wrap">
          <nav className={scrolled ? 'scrolled' : ''}>
            <div className="logo">CodeBy<b>Emmanuel</b></div>
            <div className={'links' + (open ? ' open' : '')} onClick={() => setOpen(false)}>
              <a href="#work">Work</a>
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
            <h1>Websites and Apps That Help <span>Businesses Sell.</span></h1>
            <p className="sub">I build fast, clean websites and custom business apps that work on your customers' phones.</p>
            <p className="sub">Tell me what you need. Let's build it.</p>
            <div className="cta">
              <a className="btn b" href={WA} target="_blank" rel="noreferrer">Message me on WhatsApp</a>
              <a className="btn y" href="#work">See my work</a>
            </div>
          </div>

          <div className="teaser reveal d2">
            {VIDEO ? <video className="herovid" src={VIDEO} controls playsInline muted loop autoPlay /> : <div className="playbtn" aria-label="Intro video coming soon"></div>}
          </div>
        </div>
      </div>
      <section className="intro" id="intro">
        <div className="wrap introin reveal">
          
          <div>
            <span className="eyebrow">Meet the developer</span>
            <h2>Hi, I am Emmanuel.</h2>
            <p className="lead">I am a web and app developer in Port Harcourt. I build websites for businesses, and apps that make daily work easier. Watch the video to know who you will be working with.</p>
            <div className="facts">
              <span>CBE QuickSite</span>
              <span>CleanDesk app</span>
              <span>Client websites</span>
            </div>
            <a className="btn b" href={WA} target="_blank" rel="noreferrer" style={{marginTop:'28px'}}>Let's talk</a>
          </div>
        </div>
      </section>
      <section className="services" id="services">
        <div className="wrap">
          <span className="eyebrow">What I do</span>
          <h2>Services</h2>
          <div className="svclist">
            <div className="svc reveal">
              <div className="si"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg></div>
              <div><h3>Website Development</h3><p>Fast, responsive websites built around your brand and business goals.</p></div>
            </div>
            <div className="svc reveal">
              <div className="si"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.7 13.4a2 2 0 0 0 2 1.6h9.7a2 2 0 0 0 2-1.6L23 6H6"/></svg></div>
              <div><h3>Ecommerce Web Design</h3><p>Online stores designed to make buying easy for your customers.</p></div>
            </div>
            <div className="svc reveal">
              <div className="si"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><path d="M12 18h.01"/></svg></div>
              <div><h3>Custom Business Apps</h3><p>Apps built for how your business works, like order and payment tracking.</p></div>
            </div>
            <div className="svc reveal">
              <div className="si"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 11v2a1 1 0 0 0 1 1h3l5 4V6L7 10H4a1 1 0 0 0-1 1z"/><path d="M16 8a5 5 0 0 1 0 8"/></svg></div>
              <div><h3>Ads Setup</h3><p>I set up and run your Facebook, TikTok and Snapchat ads so people can find you.</p></div>
            </div>
            <div className="svc reveal">
              <div className="si"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg></div>
              <div><h3>Google Business Profile</h3><p>I set up your profile so people nearby can find, see and call your business.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <div className="wrap about2 reveal">
          <div>
            <span className="eyebrow">About me</span>
            <h2>A developer you can talk to.</h2>
            <p>I am Emmanuel, a self-taught developer from Port Harcourt. I build websites and apps with React, and I run CBE Agency.</p>
            <p>I built CleanDesk, an app that helps dry cleaners manage orders and payments, and CBE QuickSite, a website product for small businesses.</p>
            <p>If you need a website or an app for your business, message me and tell me what you need.</p>
            <a className="btn b" href={WA} target="_blank" rel="noreferrer" style={{marginTop:'14px'}}>Message me on WhatsApp</a>
          </div>
          <div className="photo">
            <div className="ph"><img src="/emmanuel.jpeg" alt="Emmanuel" /></div>
          </div>
        </div>
      </section>
    </>
  );
}