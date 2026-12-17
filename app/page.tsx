'use client'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import ContactForm from '@/components/ContactForm'
const plans = [
  [
    'Starter',
    175,
    50,
    '1 bank account',
    'Profit and loss statement',
    'Email support',
  ],
  [
    'Growth',
    325,
    150,
    'Up to 3 bank or credit card accounts',
    'Profit and loss statement and balance sheet',
    'Quarterly financial review',
  ],
  [
    'Professional',
    550,
    300,
    'Up to 5 bank or credit card accounts',
    'Monthly reports and financial review',
    'Year-end bookkeeping close',
  ],
] as const
export default function Page() {
  const [plan, setPlan] = useState({ name: '' })
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (!(e.target instanceof Element && e.target.closest('#menu')))
        setOpen(false)
    }
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('click', close)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('click', close)
      document.removeEventListener('keydown', escape)
    }
  }, [])
  return (
    <>
      <header>
        <div className="wrap bar">
          <a className="brand" href="#top">
            <Image
              unoptimized
              width={48}
              height={42}
              src="/gemelo/logo.svg"
              alt=""
            />
            <span>
              Gemelo<small>Accounting</small>
            </span>
          </a>
          <nav id="links" className={open ? 'open' : ''}>
            <a href="#services">Services</a>
            <a href="#about">About us</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQs</a>
          </nav>
          <a className="btn" href="#contact">
            Get a quote
          </a>
          <button
            id="menu"
            aria-controls="links"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          ></button>
        </div>
      </header>
      <main>
        <div className="hero">
          <div className="wrap">
            <div className="label">New York · Small business bookkeeping</div>
            <h1>
              Your books,
              <br />
              <i>in good hands.</i>
            </h1>
            <p>
              Know what you earned, where the money went, and what’s left. David
              and Johan handle your books each month and answer your questions
              directly.
            </p>
            <div className="row">
              <a className="btn" href="#contact">
                Get a quote
              </a>
              <a href="#pricing">Plans from $175/month</a>
            </div>
          </div>
        </div>
        <section id="services">
          <div className="wrap">
            <div className="label">Our services</div>
            <h2>What we take off your plate</h2>
            <div className="grid">
              <article>
                <svg viewBox="0 0 32 32">
                  <path d="M7 3h20v26H7a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3Zm-3 23q0-3 3-3h20M10 3v20m5-14h7m-7 5h5" />
                </svg>
                <h3>Monthly bookkeeping</h3>
                <p>
                  We sort each sale, purchase, and payment into the right
                  category so you can see where your money goes.
                </p>
              </article>
              <article>
                <svg viewBox="0 0 32 32">
                  <path d="M2 11 16 3l14 8H2Zm5 4v9m6-9v9m6-9v3m6-3v2M3 28h13" />
                  <circle cx="24" cy="24" r="6.5" />
                  <path d="m21 24 2 2 4-4" />
                </svg>
                <h3>Account reconciliation</h3>
                <p>
                  We match your books to bank and credit card statements and
                  track down missing or duplicate entries.
                </p>
              </article>
              <article>
                <svg viewBox="0 0 32 32">
                  <path d="M5 2h15l7 7v21H5zM20 2v8h7M11 24v-5m5 5V14m5 10v-8" />
                </svg>
                <h3>Financial reporting</h3>
                <p>
                  See what you earned, what you spent, and what you kept. We’ll
                  walk you through questions about your reports.
                </p>
              </article>
              <article>
                <svg viewBox="0 0 32 32">
                  <path d="M3 8h10l3 4h13v16H3zM8 8V4h19v8m-16 8 4 4 7-8" />
                </svg>
                <h3>Catch-up & cleanup</h3>
                <p>
                  Behind by a few months or more? We review past statements,
                  correct errors, and bring your records up to date.
                </p>
              </article>
            </div>
          </div>
        </section>
        <section id="example">
          <div className="wrap split">
            <div>
              <div className="label">A sample month</div>
              <h2>Did a busier month actually pay off?</h2>
              <p>
                Imagine your shop sold $4,000 more in October. Your profit rose
                by $1,500. Where did the rest go?
              </p>
              <p>
                In this example, supplies cost $2,000 more and other expenses
                rose by $500. You can see what changed before you set next
                month’s prices.
              </p>
              <a className="inline" href="#pricing">
                Compare monthly plans
              </a>
            </div>
            <div className="report">
              <table>
                <caption>Sample profit and loss statement</caption>
                <thead>
                  <tr>
                    <th scope="col">Shop example</th>
                    <th scope="col">Sept</th>
                    <th scope="col">Oct</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Sales</th>
                    <td>$20,000</td>
                    <td>$24,000</td>
                  </tr>
                  <tr>
                    <th scope="row">Supplies</th>
                    <td>$7,000</td>
                    <td>$9,000</td>
                  </tr>
                  <tr>
                    <th scope="row">Rent</th>
                    <td>$3,000</td>
                    <td>$3,000</td>
                  </tr>
                  <tr>
                    <th scope="row">Other expenses</th>
                    <td>$5,000</td>
                    <td>$5,500</td>
                  </tr>
                  <tr>
                    <th scope="row">Net profit</th>
                    <td>$5,000</td>
                    <td>$6,500</td>
                  </tr>
                </tbody>
              </table>
              <small>Illustrative figures only. No client data.</small>
            </div>
          </div>
        </section>
        <section id="about">
          <div className="wrap split">
            <div>
              <div className="label">About Gemelo</div>
              <h2>Meet the brothers behind your books.</h2>
              <p>
                Gemelo means twin in Spanish. We’re David and Johan Ramirez,
                twin brothers based in New York. When you reach out with a
                question, you’ll talk to the people working on your books.
              </p>
              <a className="inline" href="#contact">
                Ask David and Johan a question
              </a>
            </div>
            <div className="team">
              <div className="bio">
                <Image
                  unoptimized
                  width={450}
                  height={450}
                  src="/gemelo/david.jpg"
                  alt="David Ramirez"
                  loading="lazy"
                />
                <h3>David Ramirez</h3>
                <strong>Co-founder &amp; Bookkeeper</strong>
                <p>
                  David draws on his software engineering background to simplify
                  how you share records and keep transactions organized.
                </p>
              </div>
              <div className="bio">
                <Image
                  unoptimized
                  width={450}
                  height={450}
                  src="/gemelo/johan.jpg"
                  alt="Johan Ramirez"
                  loading="lazy"
                />
                <h3>Johan Ramirez</h3>
                <strong>Co-founder &amp; Accountant</strong>
                <p>
                  Johan holds a bachelor’s degree in accounting. He draws on his
                  bookkeeping and financial management experience to explain
                  changes in your income and expenses.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section id="pricing">
          <div className="wrap">
            <div className="label">Pricing</div>
            <h2>Monthly bookkeeping plans</h2>
            <p className="intro">
              Start with the number of transactions across your accounts each
              month. Unsure of the count?{' '}
              <a href="#contact">We’ll help you choose.</a>
            </p>
            <div className="plans">
              {plans.map(([name, price, count, ...features]) => (
                <div className="plan" key={name}>
                  <h3>{name}</h3>
                  <div className="price">
                    ${price} <span>/ month</span>
                  </div>
                  <ul>
                    <li>Up to {count} transactions per month</li>
                    {features.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <a
                    className="btn"
                    href="#contact"
                    onClick={() => setPlan({ name })}
                  >
                    Ask about {name}
                  </a>
                </div>
              ))}
            </div>
            <p className="note">
              We confirm your fee before work begins. Cleanup, extra accounts,
              and higher transaction volumes are priced separately.
            </p>
          </div>
        </section>
        <section id="faq">
          <div className="wrap split">
            <div>
              <div className="label">FAQs</div>
              <h2>Common questions</h2>
            </div>
            <div>
              <details>
                <summary>Which plan fits my business?</summary>
                <p>
                  Count the transactions on a typical month’s bank and credit
                  card statements. For example, if you have 90 transactions
                  across two accounts, Growth covers both. If you’re unsure,
                  tell us roughly how busy a typical month is.
                </p>
              </details>
              <details>
                <summary>Can I start if my books are behind?</summary>
                <p>
                  Yes. Tell us the last month your accounts were reconciled.
                  We’ll assess the work and quote the cleanup separately before
                  starting monthly bookkeeping.
                </p>
              </details>
              <details>
                <summary>Do plans include payroll or tax filings?</summary>
                <p>
                  No. Monthly plans cover bookkeeping and reporting. Payroll
                  processing, tax returns, and other regulatory filings are
                  outside the plans.
                </p>
              </details>
              <details>
                <summary>What do you need to get started?</summary>
                <p>
                  Tell us what your business does, how many accounts you use,
                  and where you need help. Keep passwords, account numbers, and
                  financial documents out of your first message.
                </p>
              </details>
            </div>
          </div>
        </section>

        <section id="contact">
          <div className="wrap split">
            <div>
              <div className="label">Get in touch</div>
              <h2>Get a bookkeeping quote.</h2>
              <p>
                A sentence or two is enough. David or Johan will reply by email
                with any questions and help you choose a plan. You’ll know the
                scope and price before you commit.
              </p>
              <a href="tel:+15165953637">(516) 595-3637</a>
              <a href="mailto:david@ramirezaccountingny.com">
                david@ramirezaccountingny.com
              </a>
            </div>
            <ContactForm plan={plan} />
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap">
          <small>© 2026 Gemelo Accounting</small>
          <div className="legal">
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Use</a>
            <a href="/disclaimer">Disclaimer</a>
          </div>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  )
}
