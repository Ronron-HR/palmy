import { billeder, social } from '../content'
import Layout from '../components/Layout'
import Pil from '../components/Pil'
import Galleri from '../components/Galleri'

// /billeder: alle fotos og loops én gang, i spalter med deres eget format.
function Billeder() {
  return (
    <Layout>
      <header className="page-head">
        <div className="title-pair">
          <h1 className="title-xl">{billeder.heading}</h1>
          <p className="title-pair-label">{billeder.eyebrow}</p>
        </div>
        <p className="page-lead">{billeder.intro}</p>
      </header>
      <Galleri />
      <p className="mt-12">
        <a href={social.instagram} className="btn-line no-underline">
          {billeder.follow} <Pil retning="op" />
        </a>
      </p>
    </Layout>
  )
}

export default Billeder
