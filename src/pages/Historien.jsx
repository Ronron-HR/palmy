import { historie } from '../content'
import Layout from '../components/Layout'
import Pil from '../components/Pil'
import Link from '../components/Link'
import PalmLeaf from '../components/PalmLeaf'
import Picture from '../components/Picture'

// Om Palmy (/historien): "Familien bag Palmy." over facaden, familien i to
// linjer ved nr. 3, og derunder hele fortællingen (ordret) med citatet.
function Historien() {
  const [first, pause, reopened] = historie.chapters
  return (
    <Layout>
      <header className="page-head">
        <h1 className="title-xl">{historie.heading}</h1>
      </header>

      <div className="wide-photo">
        <Picture id="facade" priority sizes="(min-width: 1360px) 1300px, 100vw" className="block h-full w-full object-cover object-(--pos-facade)" />
      </div>

      <section className="about-row" aria-label={historie.eyebrow}>
        <div className="about-photo">
          <Picture id="nudler" sizes="(min-width: 768px) 46vw, 100vw" className="block h-full w-full object-cover" />
        </div>
        <div className="about-text">
          <div className="about-short">
            <p>{historie.short}</p>
            <PalmLeaf className="about-leaf" />
          </div>
          <p className="tagline">{historie.tagline}</p>
        </div>
      </section>

      <section className="story section" aria-labelledby="historie-h2">
        <h2 id="historie-h2" className="title-md">
          {historie.h2}
        </h2>
        <div className="story-text">
          {[first, pause, reopened].map((chapter) => (
            <div key={chapter.title}>
              <h3 className="story-chapter">{chapter.title}</h3>
              <p>{chapter.text}</p>
              {chapter.quote && <blockquote className="story-quote">{chapter.quote}</blockquote>}
            </div>
          ))}
          <p>{historie.outro}</p>
          <Link to="/menu" className="btn-line self-start no-underline">
            {historie.menuLink} <Pil />
          </Link>
        </div>
      </section>

      <ul className="photo-trio">
        <li>
          <Picture id="koekkenWok" sizes="(min-width: 768px) 33vw, 100vw" className="block h-full w-full object-cover" />
        </li>
        <li>
          <Picture id="karry" sizes="(min-width: 768px) 33vw, 50vw" className="block h-full w-full object-cover" />
        </li>
        <li>
          <Picture id="spisesal" sizes="(min-width: 768px) 33vw, 50vw" className="block h-full w-full object-cover" />
        </li>
      </ul>
    </Layout>
  )
}

export default Historien
