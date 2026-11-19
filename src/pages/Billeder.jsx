import { billeder, social } from '../content'
import Layout from '../components/Layout'
import Galleri from '../components/Galleri'
import SideTitel from '../components/SideTitel'

// /billeder: alle fotos og loops én gang, i spalter med deres eget format.
// (Billedrullen bor på forsiden; her ville den vise de samme billeder to gange.)
function Billeder() {
  return (
    <Layout>
      <SideTitel kicker={billeder.eyebrow} lead={billeder.intro}>
        {billeder.heading}
      </SideTitel>
      <Galleri />
      <p className="mt-12">
        <a href={social.instagram} className="link-arrow link-out">
          {billeder.follow}
        </a>
      </p>
    </Layout>
  )
}

export default Billeder
