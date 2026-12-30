import { Envelope, Phone, WhatsappLogo } from '@phosphor-icons/react'
import { usePageMeta } from '../lib/usePageMeta'
import { PageHero } from '../components/PageHero'
import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { interestOptions } from '../config/contact'
import { Faq } from '../components/Faq'
import { site } from '../config/site'

export function KontaktPage() {
  usePageMeta(
    'Kontakt · GLE',
    'Beratung anfragen: Beschreiben Sie kurz Ihr Vorhaben zu Photovoltaik, Betrieb & Pflege, Gebäudetechnik oder Schulungen. Wir melden uns bei Ihnen.',
  )
  const [params] = useSearchParams()
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const topic = ready && interestOptions.find(item => item.value === params.get('interesse'))
  const subject = topic && topic.value !== 'allgemein' ? 'Anfrage – ' + topic.label : 'Beratungsanfrage'
  const { email, phone } = site.contact
  const whatsapp = (site.contact.whatsapp || phone)?.replace(/[^0-9]/g, '').replace(/^00/, '')
  const message = 'Guten Tag, ich möchte mich beraten lassen.' + (topic && topic.value !== 'allgemein' ? ' Mein Anliegen: ' + topic.label + '.' : '')

  return (
    <>
      <PageHero eyebrow="Kontakt" title="Sprechen wir über Ihr Vorhaben."
        lead="Rufen Sie uns an oder schreiben Sie uns per E-Mail oder WhatsApp." size="compact" />
      <div className="container page-body contact__grid">
        <section className="direct-contact">
          <h2>Direkt Kontakt aufnehmen</h2>
          <p>Beschreiben Sie kurz Ihr Vorhaben und nennen Sie uns bei Bedarf eine Nummer für den Rückruf.</p>
          {email && <a href={`mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`}>
            <Envelope size={24} aria-hidden="true" /><span>E-Mail vorbereiten<br />{email}</span>
          </a>}
          {phone && <a href={'tel:' + phone.replace(/[^+0-9]/g, '')}>
            <Phone size={24} aria-hidden="true" /><span>Anrufen<br />{phone}</span>
          </a>}
          {whatsapp && <a className="btn btn--primary" href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer">
            <WhatsappLogo size={24} aria-hidden="true" />WhatsApp öffnen
          </a>}
          <p>Die Nachricht öffnet sich als Entwurf. Sie können sie vor dem Senden bearbeiten.</p>
        </section>
        <aside className="contact__aside" aria-label="Häufige Fragen"><Faq /></aside>
      </div>
    </>
  )
}
