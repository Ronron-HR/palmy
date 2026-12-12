import { sms } from '../content'
import { useBestil } from '../hooks/useBestil'

// Et sms-link, der virker uden JavaScript: href er den udfyldte skabelon
// (med pakke, hvis angivet). Med JavaScript åbner et tryk i stedet
// bestil-arket, hvor gæsten skriver navn og hentetid. Modifier-klik og
// midterklik går uændret til sms:-linket.
function SmsLink({ pakke = null, className = '', children, ...rest }) {
  const bestil = useBestil()
  const href = sms.href(pakke ? sms.pakkeBody(pakke) : sms.body)

  const onClick = (event) => {
    if (!bestil || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return
    }
    event.preventDefault()
    bestil.aabn(pakke, event.currentTarget)
  }

  return (
    <a href={href} onClick={onClick} className={className} {...rest}>
      {children}
    </a>
  )
}

export default SmsLink
