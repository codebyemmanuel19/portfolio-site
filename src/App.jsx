import { useState } from 'react';

const WA = 'https://wa.me/2349042727249?text=' + encodeURIComponent('Hello Emmanuel, I saw your portfolio and I need help with a website.');

const VIDEO = '';

export default function App() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="hero" id="home">
        <div className="wrap">
          <nav>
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

          <div className="heroin">
            <h1>Websites and Apps That Help <span>Businesses Sell.</span></h1>
            <p className="sub">I build fast, clean websites and custom business apps that work on your customers' phones.</p>
            <p className="sub">Tell me what you need. Let's build it.</p>
            <div className="cta">
              <a className="btn b" href={WA} target="_blank" rel="noreferrer">Message me on WhatsApp</a>
              <a className="btn y" href="#work">See my work</a>
            </div>
          </div>

          <div className="teaser">
            <a href="#intro" className="playbtn" aria-label="Go to intro video"></a>
          </div>
        </div>
      </div>
      <section className="intro" id="intro">
        <div className="wrap introin">
          <div className="video">
            {VIDEO ? (
              <video src={VIDEO} controls playsInline />
            ) : (
              <div className="vph">
                <div className="play"></div>
                <span>Intro video coming soon</span>
              </div>
            )}
          </div>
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
          <div className="cards">
            <div className="card">
              <div className="ico">{'\u{1F310}'}</div>
              <h3>Business websites</h3>
              <p>Fast, clean websites that look good on phones and help customers contact you.</p>
            </div>
            <div className="card">
              <div className="ico">{'\u{1F4F1}'}</div>
              <h3>Custom apps</h3>
              <p>Apps built for how your business works, like order and payment tracking.</p>
            </div>
            <div className="card">
              <div className="ico">{'\u{1F4E3}'}</div>
              <h3>Ads setup</h3>
              <p>I set up and run your Facebook, TikTok and Snapchat ads so people can find you.</p>
            </div>
            <div className="card">
              <div className="ico">{'\u{1F4CD}'}</div>
              <h3>Google Business</h3>
              <p>I set up your Google Business Profile so people nearby can see and call you.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <div className="wrap about2">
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