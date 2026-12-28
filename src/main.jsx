import React from 'react';
import { createRoot } from 'react-dom/client';
import { Analytics } from '@vercel/analytics/react';
import { ArrowDown, ArrowUpRight, ChevronDown, MapPin } from 'lucide-react';
import { credentials, email, experience, github, linkedin, projects, resume } from './content';
import './styles.css';

const nav = [['Projects','projects'],['Experience','experience'],['Research','publications'],['Contact','contact']];
function Link({href,children,download=false}) {
  return <a className="text-link" href={href} download={download || undefined}>{children}{download?<ArrowDown/>:<ArrowUpRight/>}</a>;
}
function Section({id,title,children}) {
  return <section id={id} className="section-grid" aria-labelledby={id+'-title'}>
    <h2 id={id+'-title'}>{title}</h2><div>{children}</div>
  </section>;
}
function Intro(){
  return <section id="about" className="intro" aria-labelledby="name">
    <div className="intro-copy"><p className="eyebrow">Applied AI &amp; automation</p>
      <h1 id="name">Srishti Jaiswal<span>.</span></h1>
      <p className="lead">I like figuring out what software can automate and where a person should make the call.</p>
      <div className="bio">
        <p>At Cognizant, I built an Azure pipeline that brought retail data from several sources together for analysis. At Friday Technologies, I worked with clients to turn the steps in their business processes into automated workflows and voice applications.</p>
        <p>That same interest shapes my projects. I co-developed Nova so someone preparing for a meeting could ask one question and get a briefing with their agenda and relevant papers. With ReviewLens, I used computer vision to compare customer photos with catalog images and give reviewers evidence they could use to make the final decision.</p>
      </div>
      <div className="links"><Link href={resume} download>Download résumé</Link><Link href={github}>GitHub</Link><Link href={linkedin}>LinkedIn</Link></div>
    </div>
    <figure className="portrait"><img src="/assets/srishti-jaiswal-profile.jpeg" width="253" height="358" alt="Srishti Jaiswal"/><figcaption><MapPin size={14}/> Chennai, India</figcaption></figure>
  </section>;
}
function Projects(){
  return <section id="projects" className="projects" aria-labelledby="work-heading">
    <h2 id="work-heading">Selected projects</h2><div className="project-grid">
    {projects.map(p=><article className="project" key={p.name}>
      <a className="preview" href={p.repo} aria-label={'View '+p.name+' repository'}><img src={p.image} alt={p.alt} width="1440" height="960"/></a>
      <div className="project-meta"><span>{p.type}</span><time>{p.year}</time></div>
      <h3>{p.name}</h3><p>{p.description}</p>
      <details><summary>Project details <ChevronDown/></summary><p>{p.detail}</p><p className="stack">{p.stack}</p></details>
      <div className="links"><Link href={p.repo}>Code</Link><Link href={p.paper}>{p.paperLabel}</Link></div>
    </article>)}</div>
  </section>;
}
function Research(){
  return <Section id="publications" title="Research & presentations">
    <article className="record"><div className="meta">ICCET · 22–23 March 2026</div>
      <h3>Personalized AI Voice Assistant for Desktop Automation</h3>
      <p>Presented our paper on Nova’s speech interface and intent routing at the 14th International Conference on Contemporary Engineering and Technology in Chennai.</p>
      <div className="links"><Link href={projects[0].paper}>Read paper</Link><Link href="/certificates/achievements/iccet-paper-presentation-personalized-ai-voice-assistant-2026.jpeg">Presentation certificate</Link></div></article>
    <article className="record"><div className="meta">NCAIBIA · 10 March 2025</div>
      <h3>AI-Driven Real Time Quality Control for Edible Products Through Image Analysis</h3>
      <p>Presented at the 2nd National Conference on Artificial Intelligence and Data Science: Bridging Innovation and Application at Velammal Engineering College.</p></article>
  </Section>;
}
function Background(){
  return <><Section id="experience" title="Experience">{experience.map(e=><article className="record" key={e.company}>
      <div className="row-head"><h3>{e.company}</h3><small>{e.location}</small></div>
      {e.roles.map(([role,date,body])=><div className="role" key={role}><p className="role-name">{role} <span>· {date}</span></p><p>{body}</p></div>)}</article>)}</Section>
    <Section id="education" title="Education"><article className="record"><div className="row-head"><h3>Great Lakes Institute of Management</h3><small>Starts Feb 2027</small></div><p>Post Graduate Diploma in Management (PGDM)</p></article>
    <article className="record"><div className="row-head"><h3>Velammal Engineering College, Anna University</h3><small>Nov 2022 – May 2026</small></div>
      <p>B.Tech. (Honours) in Artificial Intelligence and Data Science · Honours in Full Stack Development</p>
      <p>First Class with Distinction · CGPA 8.56/10</p>
      <p><strong>Relevant coursework</strong> · Machine learning and deep learning, neural networks and natural language processing, information retrieval, data structures and algorithms, database management, cloud computing, and software testing.</p>
      <p><strong>Activities</strong> · Coders Club member and organizing team member for the Cognebula Symposium.</p>
    </article></Section>
    <Section id="skills" title="Technical skills"><dl className="skills">
      <dt>Applied AI & vision</dt><dd>LangChain, retrieval-augmented generation, DINOv2, OpenCV, ONNX Runtime, perceptual hashing</dd>
      <dt>Data engineering</dt><dd>Azure Data Factory, Azure Synapse Analytics, SQL, ETL and medallion architecture</dd>
      <dt>Applications & automation</dt><dd>Python, FastAPI, React, SQLite, n8n, Vapi and Retell</dd></dl></Section>
    <Research/>
    <Section id="credentials" title="Selected credentials">{credentials.map(([title,issuer,date,href])=><article className="credential" key={title}><div><h3>{href?<Link href={href}>{title}</Link>:title}</h3><p>{issuer}</p></div><small>{date}</small></article>)}</Section>
    <Section id="achievements" title="Recognition"><p><strong>ALTRUIXX 2K25</strong> · Certificate of Merit, SRM Valliammai Engineering College, 2025.</p><p><strong>National Level Hackathon</strong> · Semifinalist, Saveetha Engineering College, 2024.</p></Section></>;
}
function App(){
  return <><a className="skip" href="#main">Skip to content</a><header><div className="wrap mast"><a className="wordmark" href="#about">Srishti Jaiswal</a><nav aria-label="Primary">{nav.map(([label,id])=><a key={id} href={'#'+id}>{label}</a>)}</nav></div></header>
    <main className="wrap" id="main"><Intro/><Projects/><Background/>
    <Section id="contact" title="Get in touch"><a className="contact-email" href={'mailto:'+email}>{email}</a><div className="links"><Link href={linkedin}>LinkedIn</Link><Link href={github}>GitHub</Link><Link href={resume} download>Résumé</Link></div></Section></main>
    <footer><div className="wrap"><span>Srishti Jaiswal · Chennai, India</span><a href="#about">Back to top ↑</a></div></footer><Analytics/></>;
}
createRoot(document.getElementById('root')).render(<App/>);
