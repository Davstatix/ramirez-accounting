import Image from 'next/image'
import Link from 'next/link'
export default function LegalPage({
  title,
  intro,
  sections,
}: {
  title: string
  intro: string
  sections: { title: string; text: string }[]
}) {
  return (
    <div className="legal-page">
      <header>
        <div className="bar wrap">
          <Link className="brand" href="/">
            <Image src="/gemelo/logo.svg" alt="" width={48} height={42} />
            <span>
              Gemelo<small>Accounting</small>
            </span>
          </Link>
          <Link href="/">Back to home</Link>
        </div>
      </header>
      <main className="legal-main">
        <h1>{title}</h1>
        <p className="legal-date">Last updated: December 16, 2026</p>
        <p className="legal-intro">{intro}</p>
        <div className="legal" aria-label="Policy navigation">
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of Service</Link>
          <Link href="/disclaimer">Disclaimer</Link>
        </div>
        {sections.map((section, index) => (
          <section key={section.title}>
            <h2>
              {index + 1}. {section.title}
            </h2>
            <p>{section.text}</p>
          </section>
        ))}
        <section>
          <h2>Contact us</h2>
          <p>
            Questions about this page or our bookkeeping services? Contact
            Gemelo Accounting.
          </p>
          <a href="mailto:david@ramirezaccountingny.com">
            david@ramirezaccountingny.com
          </a>
          <br />
          <a href="tel:+15165953637">(516) 595-3637</a>
        </section>
      </main>
      <footer>
        <div className="wrap">
          <Link href="/">Gemelo Accounting</Link>
          <div className="legal">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/disclaimer">Disclaimer</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
