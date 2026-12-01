import { teamMembers } from '../team.js';
import { useStudio } from '../StudioContext.jsx';
import { Button, RichText, SectionHeading } from './UI.jsx';

export function Niches() {
  const { t } = useStudio();
  return <section id="industries"><div className="wrap">
    <SectionHeading label={t.servicesLabel} title={t.nicheTitle} description={t.nicheIntro} />
    <article className="custom-project"><div className="custom-symbol" aria-hidden="true">✳</div><div><h3>{t.customTitle}</h3><p>{t.customDescription}</p><div className="chips">{t.customTags.map(tag=><span className="chip" key={tag}>{tag}</span>)}</div></div><Button href="contact.html" primary>{t.quote}</Button></article>
    <div className="cards">{t.nicheCards.map(([title, description, chips], index) => (
      <article className="card" key={index}>
        <div className="card-icon" aria-hidden="true">{['▤', '▦', '◇'][index]}</div>
        <h3>{title}</h3><p>{description}</p>
        <div className="chips">{chips.map(chip => <span className="chip" key={chip}>{chip}</span>)}</div>
        <a className="text-link" href={`contact.html?niche=${index}`}>{t.quote}</a>
      </article>
    ))}</div>
  </div></section>;
}

export function Formats() {
  const { t } = useStudio();
  return <section id="formats" className="formats"><div className="wrap">
    <SectionHeading label={t.formatsLabel} title={t.formatsTitle} description={t.formatsIntro} />
    <div className="format-grid">{t.formatCards.map(([title, description, items, action], index) => (
      <article className={`format-card ${index ? 'featured' : ''}`} key={index}>
        <div className="format-label"><span>{t.formatNames[index]}</span><span>{index ? 'MULTI-PAGE' : 'SINGLE-PAGE'}</span></div>
        <h3>{title}</h3><p>{description}</p><ul className="checks">{items.map(item => <li key={item}>{item}</li>)}</ul>
        <Button href={`contact.html?format=${index}`} primary={index === 1}>{action}</Button>
      </article>
    ))}</div>
  </div></section>;
}

export function Projects({ all = false }) {
  const { t, setDemo } = useStudio();
  return <section><div className="wrap">
    {all ? null : <SectionHeading label={t.workLabel} title={t.workTitle} description={t.workIntro} />}
    <div className="work-grid">{t.workNames.slice(0, all ? 3 : 2).map((title, index) => (
      <article className="project" key={index}>
        <div className={`project-visual ${['', 'mall', 'business'][index]}`}>
          <div className="mini-title"><RichText text={['FORM.<br>FEEL HOME.', 'ATRIUM.<br>YOUR PLACE.', 'NORTH.<br>THINK AHEAD.'][index]} /></div>
          <div className="visual-orbit" aria-hidden="true" /><small>{t.demo.toUpperCase()} / {['RETAIL', 'SHOPPING CENTER', 'BUSINESS'][index]}</small>
        </div>
        <div className="project-info"><div><h3>{title}</h3><p>{t.workTypes[index]}</p></div>
          <button className="round-btn" type="button" data-demo={index} aria-label={`${t.openDemo}: ${title}`} onClick={() => setDemo(index)}>+</button>
        </div>
      </article>
    ))}</div>
    {all ? null : <a href="work.html" className="text-link">{t.allDemos}</a>}
  </div></section>;
}

export function Team() {
  const { t, language } = useStudio();
  return <section><div className="wrap">
    <SectionHeading label={t.teamLabel} title={t.teamTitle} description={t.teamIntro} />
    <div className="team-directory"><div className="team-directory-heading"><h3>{t.teamPeople}</h3><p>{t.teamPeopleIntro}</p></div><div className="people-grid">{teamMembers.map(member=><article className="person-card" key={member.id}><div className={'person-avatar '+member.id} aria-hidden="true"><span>{member.initials}</span><i/></div><div className="person-info"><span className="person-role">{member.role[language]}</span><h3>{member.name[language]}</h3><p>{member.education[language]}</p><div className="person-skills">{member.skills[language].map(skill=><span key={skill}>{skill}</span>)}</div></div></article>)}</div></div><div className="team-band"><div>
      <div className="team-number">10<span>{t.teamCaption}</span></div>
      <p className="fine" style={{ marginTop: 35, maxWidth: 400 }}>{t.workflowNote}</p>
      <a className="text-link" href="contact.html">{t.quote}</a>
    </div><div className="workflow">{t.workflow.map(([title, description], index) => (
      <article className="flow" key={index}><b>{[2, 3, 2, 1, 2][index]}×</b><div><h3>{title}</h3><p>{description}</p></div></article>
    ))}</div></div>
  </div></section>;
}

export function Process() {
  const { t } = useStudio();
  return <section><div className="wrap">
    <SectionHeading label={t.processLabel} title={t.processTitle} />
    <div className="format-grid">{t.process.map(([title, description], index) => <article className="card" key={index}><h3>{title}</h3><p>{description}</p></article>)}</div>
  </div></section>;
}

export function FAQ() {
  const { t } = useStudio();
  return <section><div className="wrap faq">
    <SectionHeading label={t.direct} title={t.faqTitle} />
    {t.faq.map(([question, answer], index) => <details key={index}><summary>{question}</summary><p>{answer}</p></details>)}
  </div></section>;
}

export function CallToAction() {
  const { t } = useStudio();
  return <section><div className="wrap"><div className="cta-band">
    <div><h2><RichText text={t.ctaTitle} /></h2><p>{t.ctaDesc}</p></div>
    <Button href="contact.html">{t.ctaButton}</Button>
  </div></div></section>;
}
