'use client'
import { type FormEvent, useState, useEffect } from 'react'
export default function ContactForm({ plan }: { plan: { name: string } }) {
  const [service, setService] = useState(plan.name)
  const [busy, setBusy] = useState(false)
  const [reply, setReply] = useState('')
  const [error, setError] = useState('')
  useEffect(() => {
    setService(plan.name)
    setReply('')
  }, [plan])
  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    const form = event.currentTarget
    const data = Object.fromEntries(new FormData(form))
    const phone = form.elements.namedItem('phone') as HTMLInputElement
    const message = form.elements.namedItem('message') as HTMLTextAreaElement
    if (
      phone.value.trim() &&
      (!/^[+()0-9 .#x\-]+$/i.test(phone.value.trim()) ||
        phone.value.replace(/\D/g, '').length < 7)
    ) {
      phone.setCustomValidity(
        'Enter a phone number with area code or leave this field blank.',
      )
      form.reportValidity()
      return
    }
    if (!message.value.trim()) {
      message.setCustomValidity('Please describe what you need help with.')
      form.reportValidity()
      return
    }
    setBusy(true)
    setError('')
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(22000),
      })
      if (!response.ok || (await response.json()).success !== true)
        throw Error()
      setReply(String(data.email))
      form.reset()
      setService('')
    } catch {
      setError(
        'We couldn’t confirm delivery. Your message is still here. Please try again or call (516) 595-3637.',
      )
    } finally {
      setBusy(false)
    }
  }
  return (
    <>
      <form onSubmit={send} method="post" hidden={!!reply}>
        <div className="pair">
          <label>
            Your name
            <input
              required
              autoComplete="name"
              name="name"
              maxLength={120}
              pattern=".*\S.*"
            />
          </label>
          <label>
            Business name
            <input
              required
              autoComplete="organization"
              name="company"
              maxLength={200}
              pattern=".*\S.*"
              placeholder="Or your name if self-employed"
            />
          </label>
        </div>
        <div className="pair">
          <label>
            Email address
            <input
              required
              type="email"
              autoComplete="email"
              name="email"
              maxLength={254}
              pattern=".+@.+[.].+"
            />
          </label>
          <label>
            Phone number <span>(optional)</span>
            <input
              type="tel"
              autoComplete="tel"
              name="phone"
              onInput={(e) => e.currentTarget.setCustomValidity('')}
              maxLength={40}
              placeholder="(516) 555-0123"
            />
          </label>
        </div>
        <label hidden>
          Leave empty
          <input tabIndex={-1} name="website" autoComplete="off" />
        </label>
        <label>
          What do you need help with?
          <select
            value={service}
            onChange={(e) => setService(e.target.value)}
            required
            name="plan"
          >
            <option value="" disabled>
              Choose a service
            </option>
            <option>Monthly bookkeeping</option>
            <option>Catch-up &amp; cleanup</option>
            <option>Catch-up and ongoing bookkeeping</option>
            <option>Account reconciliation</option>
            <option>Financial reports</option>
            <option>Not sure yet</option>
            <optgroup label="Monthly plans">
              <option value="Starter">Starter plan</option>
              <option value="Growth">Growth plan</option>
              <option value="Professional">Professional plan</option>
            </optgroup>
          </select>
        </label>
        <label>
          What does your business do, and how current are your books?
          <textarea
            name="message"
            onInput={(e) => e.currentTarget.setCustomValidity('')}
            rows={3}
            required
            maxLength={2000}
            placeholder="We run a café with two bank accounts. Our books are three months behind, and we use QuickBooks."
          ></textarea>
        </label>
        <small>
          Please leave out passwords, account numbers, and financial documents.{' '}
          <a href="/privacy">Privacy policy</a>
        </small>
        <button className="btn" type="submit" disabled={busy}>
          {busy ? 'Sending…' : 'Request a quote'}
        </button>
        <div id="feedback" role="status" aria-live="polite">
          {error}
        </div>
      </form>
      <div hidden={!reply} role="status" id="thanks">
        <h3>Thanks for reaching out.</h3>
        <p>
          Your inquiry was submitted. David or Johan will follow up at{' '}
          <strong id="reply">{reply}</strong>.
        </p>
        <button type="button" onClick={() => setReply('')} className="btn">
          Send another message
        </button>
      </div>
    </>
  )
}
