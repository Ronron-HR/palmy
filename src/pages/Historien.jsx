import { historie } from '../content'
import Layout from '../components/Layout'
import Link from '../components/Link'
import Picture from '../components/Picture'

// Historien: titel og indledning ved siden af gryden; fortællingen i én
// læsespalte med kapitlerne; drømmen om at åbne igen som citat på grøn flade;
// køkkenet i billeder; link til menuen.
function Historien() {
  const [first, pause, reopened] = historie.chapters
  return (
    <Layout>
      <section className="story-hero">
        <div className="page-head">
          <p className="page-kicker">{historie.eyebrow}</p>
          <h1 className="page-h1">{historie.heading}</h1>
          <p className="page-lead">{historie.lead}</p>
        </div>
        <div className="story-hero-photo">
          <Picture id="karry" priority sizes="(min-width: 768px) 44vw, 100vw" className="block h-full w-full object-cover" />
        </div>
      </section>

      <section className="story" aria-labelledby="historie-h2">
        <h2 id="historie-h2" className="section-title">
          {historie.h2}
        </h2>
        <div className="story-text">
          {[first, pause].map((chapter) => (
            <div key={chapter.title}>
              <h3 className="story-chapter">{chapter.title}</h3>
              <p>{chapter.text}</p>
            </div>
          ))}
        </div>
      </section>

      <blockquote className="story-quote bleed">
        <p>{pause.quote}</p>
      </blockquote>

      <section className="story story-after" aria-label={reopened.title}>
        <div className="story-photo">
          <Picture id="koekkenWok" sizes="(min-width: 768px) 40vw, 100vw" className="block h-full w-full object-cover" />
        </div>
        <div className="story-text">
          <div>
            <h3 className="story-chapter">{reopened.title}</h3>
            <p>{reopened.text}</p>
          </div>
          <p>{historie.outro}</p>
        </div>
      </section>

      <ul className="story-photos">
        <li>
          <Picture id="nudler" sizes="(min-width: 768px) 33vw, 100vw" className="block h-full w-full object-cover" />
        </li>
        <li>
          <Picture id="foraarsruller" sizes="(min-width: 768px) 33vw, 50vw" className="block h-full w-full object-cover" />
        </li>
        <li>
          <Picture id="and" sizes="(min-width: 768px) 33vw, 50vw" className="block h-full w-full object-cover" />
        </li>
      </ul>

      <div className="closing-line">
        <p>{historie.closing}</p>
        <Link to="/menu" className="btn no-underline">
          {historie.menuLink}
        </Link>
      </div>
    </Layout>
  )
}

export default Historien
