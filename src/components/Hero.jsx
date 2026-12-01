import Planet from './Planet.jsx';
import { useStudio } from '../StudioContext.jsx';
import { Button, Eyebrow, RichText } from './UI.jsx';
export default function Hero(){
 const {t,language}=useStudio();
 const caption={ru:'Разрабатываем. Создаём. Решаем.',en:'Develop. Create. Solve.',ky:'Иштеп чыгабыз. Түзөбүз. Чечебиз.'};
 return <section className="hero forge-hero"><div className="wrap">
  <div className="hero-top"><Eyebrow>{t.studio}</Eyebrow><div className="availability"><i/>{t.available}</div></div>
  <div className="forge-hero-grid"><div className="hero-copy"><h1><RichText text={t.hero}/></h1><p>{t.heroDesc}</p><div className="actions"><Button href="contact.html" primary>{t.start}</Button><Button href="#projects">{t.explore}</Button></div><div className="micro"><b>{t.micro[0]}</b><span>·</span><span>{t.micro[1]}</span></div></div>
  <figure className="forge-brand-art"><Planet/><figcaption><span>FORGE KG · GLOBAL TECH COMMUNITY</span><span>{caption[language]}</span></figcaption></figure></div>
  <div className="stat-strip">{t.stats.map(([value,label])=><div className="stat" key={label}><strong>{value}</strong><p>{label}</p></div>)}</div>
 </div></section>;
}
