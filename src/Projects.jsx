import { useState, useRef, useEffect } from 'react';
const NUM = '2349042727249';
const wa = (t) => 'https://wa.me/' + NUM + '?text=' + encodeURIComponent(t);

export const PROJECTS = [
  { slug: 'church', service: 'websites', name: 'Cornerstone Grace Chapel', kind: 'Church website', tall: '/work/desk-church.jpg', end: '-89.8%',
    domain: 'cornerstone-brown-kappa.vercel.app', url: 'https://cornerstone-brown-kappa.vercel.app',
    type: 'Church website (my own project)', location: 'Port Harcourt, Nigeria', built: 'React + Vite',
    goal: 'Help people feel welcome, watch sermons and plan a visit before they walk in.',
    does: ['Latest sermon player and message library', 'Service times with a live countdown', 'Events with register and add to calendar', 'Giving page and prayer requests sent to WhatsApp'] },
  { slug: 'amara', service: 'websites', name: 'Amara Atelier', kind: 'Fashion store', tall: '/work/desk-amara.jpg', end: '-69.5%',
    domain: 'amara-atelier-fashion-store.vercel.app', url: 'https://amara-atelier-fashion-store.vercel.app',
    type: 'Online store (my own project)', location: 'Port Harcourt, Nigeria', built: 'React + Vite',
    goal: 'Let customers pick a piece, choose a size and order in minutes on WhatsApp.',
    does: ['Photo galleries for every product', 'Size picker and shopping cart', 'Delivery details form', 'Order sent straight to WhatsApp'] },
];

export const getProject = (s) => PROJECTS.find((p) => p.slug === s);

function Frame({ p }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle('run', e.isIntersecting), { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div className="pj-frame" ref={ref} style={{ '--end': p.end }}>
      <div className="pj-bar"><i></i><i></i><i></i><span>{p.domain}</span></div>
      <div className="pj-shot"><img src={p.tall} alt={p.name} /></div>
    </div>
  );
}

export default function Projects() {
  return (
    <section className="pj" id="projects">
      <div className="wrap">
        <div className="pj-head">
          <h2>My Projects</h2>
          <a className="pj-all" href="#/work/websites">See all projects</a>
        </div>
        <div className="pj-grid">
          {PROJECTS.map((p, i) => (
            <a className="pj-card" href={'#/project/' + p.slug} key={p.slug}>
              <Frame p={p} delay={(i * -3) + 's'} />
              <div className="pj-row">
                <div><h3>{p.name}</h3><span>{p.kind}</span></div>
                <b className="pj-go">&#8599;</b>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProjectPage({ slug }) {
  const p = getProject(slug);
  const next = PROJECTS[(PROJECTS.indexOf(p) + 1) % PROJECTS.length];
  const ask = wa('Hello Emmanuel, I saw your ' + p.name + ' project and I want something like it for my business.');
  return (
    <div className="wpage pjp">
      <div className="wrap">
        <div className="wtop">
          <a className="back" href="#projects">&larr; Back</a>
          <div className="logo">CodeBy<b>Emmanuel</b></div>
        </div>
        <span className="eyebrow">{p.kind}</span>
        <h1 className="wtitle">{p.name}</h1>
        <Frame p={p} delay="0s" />
        <a className="btn b pj-visit" href={p.url} target="_blank" rel="noreferrer">Visit live site</a>
        <div className="pj-info">
          <div><span>Type</span><b>{p.type}</b></div>
          <div><span>Location</span><b>{p.location}</b></div>
          <div><span>Built with</span><b>{p.built}</b></div>
        </div>
        <span className="pj-label">The goal</span>
        <p className="pj-goal">{p.goal}</p>
        <div className="pj-does"><h3>What the site does</h3><ul>{p.does.map((d) => <li key={d}>{d}</li>)}</ul></div>
        <a className="pj-next" href={'#/project/' + next.slug}><span>Next project</span><b>{next.name} &rarr;</b></a>
        <div className="wcta"><a className="btn b" href={ask} target="_blank" rel="noreferrer">DM me for yours</a></div>
      </div>
    </div>
  );
}
const TABS = [['all', 'All'], ['websites', 'Websites'], ['whatsapp', 'WhatsApp Bots'], ['telegram', 'Telegram Bots'], ['chat', 'Support Chat'], ['google', 'Google']];
const OTHER = [{ slug: 'google', service: 'google', name: 'Google Maps listing', kind: 'Put your business on Google', video: '/work/google.mp4', poster: '/work/google-poster.jpg', domain: 'google.com/maps' }];

export function ProjectsPage({ filter }) {
  const [f, setF] = useState(TABS.some((t) => t[0] === filter) ? filter : 'all');
  const list = [...PROJECTS, ...OTHER].filter((p) => f === 'all' || p.service === f);
  return (
    <div className="wpage pjp">
      <div className="wrap">
        <div className="wtop">
          <a className="back" href="#projects">&larr; Back</a>
          <div className="logo">CodeBy<b>Emmanuel</b></div>
        </div>
        <h1 className="wtitle">My Projects</h1>
        <div className="pj-tabs">
          {TABS.map((t) => <button key={t[0]} className={f === t[0] ? 'on' : ''} onClick={() => setF(t[0])}>{t[1]}</button>)}
        </div>
        {list.length === 0 ? <div className="pj-soon">Coming soon</div> : (
          <div className="pj-grid">
            {list.map((p) => p.video ? (
              <div className="pj-card" key={p.slug}>
                <div className="pj-frame">
                  <div className="pj-bar"><i></i><i></i><i></i><span>{p.domain}</span></div>
                  <div className="pj-shot vid"><video src={p.video} poster={p.poster} controls playsInline preload="metadata" /></div>
                </div>
                <div className="pj-row"><div><h3>{p.name}</h3><span>{p.kind}</span></div></div>
              </div>
            ) : (
              <a className="pj-card" href={'#/project/' + p.slug} key={p.slug}>
                <Frame p={p} />
                <div className="pj-row"><div><h3>{p.name}</h3><span>{p.kind}</span></div><b className="pj-go">&#8599;</b></div>
              </a>
            ))}
          </div>
        )}
        <div className="wcta"><a className="btn b" href={wa('Hello Emmanuel, I saw your projects and I need help with my business.')} target="_blank" rel="noreferrer">DM me for yours</a></div>
      </div>
    </div>
  );
}