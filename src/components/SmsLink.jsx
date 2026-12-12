import { bestilling, sms } from '../content'
import { useBestil } from '../hooks/useBestil'

// Et sms-link, der virker uden JavaScript: href er den udfyldte skabelon
// (med pakke, hvis angivet). Med JavaScript åbner et tryk i stedet
// bestil-arket, hvor gæsten skriver navn og hentetid. Modifier-klik og
// midterklik går uændret til sms:-linket.
// Når 81 75 42 99 ikke kan modtage sms (bestilling.smsModtages false), er det et
// opkald: href er tel:, og en pakke åbner arket som huskeseddel. `kunSms`
// udelader linket helt i den tilstand (når et opkaldslink står ved siden af).
function SmsLink({ pakke = null, kunSms = false, className = '', children, ...rest }) {
  const bestil = useBestil()
  const smsMulig = bestilling.smsModtages
  if (!smsMulig && kunSms) return null

  const href = smsMulig ? sms.href(pakke ? sms.pakkeBody(pakke) : sms.body) : sms.telHref
  // Uden sms er arket kun en huskeseddel til en bestemt pakke; ellers ringer man bare.
  const brugerArk = smsMulig || pakke != null

  const onClick = (event) => {
    if (!brugerArk || !bestil || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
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
