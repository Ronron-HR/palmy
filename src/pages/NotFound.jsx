import { notFound } from '../content'
import Layout from '../components/Layout'
import Link from '../components/Link'
import SideTitel from '../components/SideTitel'

// 404 (TEKST.md): kort besked og to veje videre. Menukortet og nummeret er de samme.
function NotFound() {
  return (
    <Layout>
      <SideTitel lead={notFound.text}>{notFound.heading}</SideTitel>
      <div className="mt-8 flex flex-col items-start gap-2">
        {notFound.links.map((link) => (
          <Link key={link.href} to={link.href} className="link-arrow">
            {link.label}
          </Link>
        ))}
      </div>
    </Layout>
  )
}

export default NotFound
