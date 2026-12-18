import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Button } from '@astryxdesign/core/Button';
import { Theme } from '@astryxdesign/core/theme';
import '@astryxdesign/core/astryx.css';
import '@fontsource/dm-sans/latin-400.css';
import '@fontsource/dm-sans/latin-700.css';
import '@fontsource/barlow/latin-700.css';
import { themes, defaultThemeSlug } from '../astryx-themes';
import './site.css';

const services = [
  { name: 'Roof repair & replacement', image: 'roof', alt: 'Roofer fitting standing seam metal panels', text: 'Track down leaks, replace damaged shingles, or plan a new roof. Compare what a repair can solve with what a replacement would cover.' },
  { name: 'Heating & cooling', image: 'heat', alt: 'Technician working on an outdoor heat pump', text: 'Troubleshoot uneven temperatures, a noisy system, or an AC that struggles to keep up. Explore repair, replacement, and heat pump options.' },
  { name: 'Seasonal maintenance', image: 'living', alt: 'Living room with a wall-mounted mini-split', text: 'Get the roof and HVAC ready for the next season. Check drainage, filters, airflow, and other wear points before the weather turns.' },
];

const steps = [
  ['Tell us what changed', 'Describe the leak, noise, or room that never quite gets comfortable.'],
  ['Inspect the problem', 'Check the roof or HVAC equipment and document what is causing the issue.'],
  ['Review your options', 'Compare the work, materials, and timing for each option.'],
  ['Schedule the work', 'Choose a date and see how to prepare your home for the visit.'],
  ['Walk through the result', 'Review the completed work and take home a maintenance checklist.'],
];

const questions = [
  ['Can a roof leak be repaired?', 'A localized leak may be repairable. An inspection can distinguish damaged flashing or shingles from broader deterioration.'],
  ['When should I replace my HVAC system?', 'Consider recurring failures, repair costs, uneven temperatures, and the condition of the equipment. A technician can compare a repair with replacement options.'],
  ['What should I have ready for an estimate?', 'Note when the issue started, take photos from a safe spot if possible, and have the model number for any HVAC equipment involved.'],
];

function Cta({ label = 'Plan your project' }) {
  return <Button className="cta" variant="primary" size="lg" href="#estimate" label={label} />;
}

function Brand() {
  return <a className="brand" href="#top" aria-label="Ironclad home"><i aria-hidden="true" />Ironclad</a>;
}

function App() {
  const [service, setService] = useState(0);
  const [step, setStep] = useState(0);
  const [request, setRequest] = useState(null);
  const active = services[service];

  return <>
    <a className="skip" href="#content">Skip to content</a>
    <header className="nav" id="top">
      <nav className="wrap nav-inner" aria-label="Main navigation">
        <Brand />
        <section className="nav-links" aria-label="Page sections">
          <a href="#services">Services</a><a href="#process">Our process</a><a href="#faq">FAQ</a>
        </section>
        <Cta label="Get an estimate" />
      </nav>
    </header>
    <article id="content">
      <section className="hero" aria-labelledby="hero-title">
        <img className="hero-photo" src="/assets/home.webp" alt="" fetchPriority="high" width="768" height="512" />
        <section className="wrap hero-copy">
          <h1 id="hero-title">Roofing &amp; HVAC<br />for your home</h1>
          <p>Find a fix for a leaking roof, a cold room, or an AC that can’t keep up.</p>
          <Cta label="Get an estimate" />
        </section>
        <a href="#services" className="hero-link">Explore services <span aria-hidden="true">↓</span></a>
      </section>
      <section className="wrap section services" id="services" aria-labelledby="services-title">
        <figure className="service-photo">
          <img key={active.image} src={`/assets/${active.image}.webp`} alt={active.alt} width="768" height="512" loading="lazy" />
        </figure>
        <section className="service-content">
          <h2 id="services-title">What we handle</h2>
          <p>Find the right starting point for your roof, heating, or cooling.</p>
          <ul className="service-list">
            {services.map((item, index) => <li key={item.name}>
              <button type="button" aria-expanded={service === index} aria-controls={`service-${index}`} onClick={() => setService(index)}>
                {item.name}<span aria-hidden="true">{service === index ? '−' : '+'}</span>
              </button>
              <p id={`service-${index}`} hidden={service !== index}>{item.text}</p>
            </li>)}
          </ul>
        </section>
      </section>
      <section className="process" id="process" aria-labelledby="process-title">
        <section className="wrap section">
          <h2 id="process-title">From first call<br />to final walkthrough</h2>
          <p>See what happens at each stage.</p>
          <ol className="steps" aria-label="Project stages">
            {steps.map(([name], index) => <li key={name}>
              <button type="button" aria-pressed={step === index} aria-controls="step-description" onClick={() => setStep(index)}>{name}</button>
            </li>)}
          </ol>
          <p id="step-description" className="step-description" aria-live="polite">{steps[step][1]}</p>
        </section>
      </section>
      <section className="wrap section faq" id="faq" aria-labelledby="faq-title">
        <h2 id="faq-title">Before you book</h2>
        <section aria-label="Frequently asked questions">
          {questions.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
        </section>
      </section>
      <section className="closing" aria-labelledby="closing-title">
        <img src="/assets/living.webp" alt="" width="768" height="512" loading="lazy" />
        <section className="wrap">
          <h2 id="closing-title">Comfort in<br />every room</h2>
          <Cta />
        </section>
      </section>
      <section className="wrap section estimate" id="estimate" aria-labelledby="estimate-title">
        <header>
          <h2 id="estimate-title">Get an estimate</h2>
          <p>Put together a project brief you can save and share with a contractor.</p>
        </header>
        <form onChange={() => setRequest(null)} onSubmit={event => {
          event.preventDefault();
          const fields = new FormData(event.currentTarget);
          setRequest({ work: fields.get('work'), timing: fields.get('timing'), description: fields.get('description').trim() });
        }}>
          <label>Service<select name="work">{services.map(item => <option key={item.name}>{item.name}</option>)}</select></label>
          <label>Timing<select name="timing"><option>As soon as possible</option><option>Within a month</option><option>Planning ahead</option></select></label>
          <label>What needs attention?<textarea name="description" rows="3" maxLength="900" placeholder="For example, the upstairs AC stops cooling in the afternoon." /></label>
          <Button className="cta" variant="primary" size="lg" type="submit" label="Create project brief" />
          {request && <output className="estimate-result" aria-live="polite">
            <strong>Your project brief</strong>
            <p>{request.work} · {request.timing}</p>
            {request.description && <p>{request.description}</p>}
            <a download="ironclad-project-brief.txt" href={`data:text/plain;charset=utf-8,${encodeURIComponent(`Project brief\nService: ${request.work}\nTiming: ${request.timing}\n${request.description}`)}`}>Download brief</a>
          </output>}
        </form>
      </section>
    </article>
    <footer><section className="wrap footer-inner"><Brand /><p>Portfolio project by <a href="https://wajdan.is-a.dev/">Wajdan Ali</a></p></section></footer>
  </>;
}

createRoot(document.getElementById('root')).render(<Theme theme={themes[defaultThemeSlug]}><App /></Theme>);
