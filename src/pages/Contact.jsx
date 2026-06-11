import PageTransition from '../components/PageTransition'
import ContactHero from '../components/sections/ContactHero'
import ContactBody from '../components/sections/ContactBody'

export default function Contact() {
  return (
    <PageTransition>
      <ContactHero />
      <ContactBody />
    </PageTransition>
  )
}
