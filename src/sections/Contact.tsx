import { useState, type FormEvent } from 'react'
import { teamEmails } from './Team'

type Field = 'fullName' | 'email' | 'mobile' | 'subject' | 'message'
type Errors = Partial<Record<Field, string>>

// Sri Lankan numbers: 0771234567, 771234567, +94771234567 or 0094771234567 (spaces and dashes allowed)
const LK_PHONE = /^(?:\+94|0094|0)?\d{9}$/

function validate(v: Record<Field, string>): Errors {
  const e: Errors = {}
  if (!v.fullName.trim()) e.fullName = 'Enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = 'Enter an email address like name@company.lk.'
  if (!LK_PHONE.test(v.mobile.replace(/[\s-]/g, ''))) e.mobile = 'Enter a phone number like 077 123 4567 or +94 77 123 4567.'
  if (!v.subject.trim()) e.subject = 'Enter a subject.'
  if (v.message.trim().length < 10) e.message = 'Tell us a little more, at least 10 characters.'
  return e
}

const input =
  'mt-2 block w-full rounded-lg border-0 bg-white px-4 py-3 text-kiln ring-1 ring-black/10 placeholder:text-slate/60 focus:ring-2 focus:ring-steel focus:outline-none aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-[#B91C1C]'

export function Contact() {
  const [values, setValues] = useState<Record<Field, string>>({ fullName: '', email: '', mobile: '', subject: 'Factory demo request', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [sent, setSent] = useState(false)

  const set = (f: Field) => (ev: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [f]: ev.target.value }))
    if (errors[f]) setErrors((e) => ({ ...e, [f]: undefined }))
  }

  function submit(ev: FormEvent) {
    ev.preventDefault()
    const e = validate(values)
    setErrors(e)
    const first = Object.keys(e)[0]
    if (first) {
      document.getElementById(first)?.focus()
      return
    }
    const body = `Name: ${values.fullName}\nEmail: ${values.email}\nMobile: ${values.mobile}\n\n${values.message}`
    window.location.href = `mailto:${teamEmails.join(',')}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const field = (f: Field, label: string, type = 'text', extra: Record<string, string> = {}) => (
    <div>
      <label htmlFor={f} className="text-sm font-medium text-kiln">
        {label}
      </label>
      <input id={f} type={type} value={values[f]} onChange={set(f)} aria-invalid={!!errors[f]} aria-describedby={errors[f] ? `${f}-err` : undefined} className={input} {...extra} />
      {errors[f] && (
        <p id={`${f}-err`} className="mt-1.5 text-sm text-[#991B1B]">
          {errors[f]}
        </p>
      )}
    </div>
  )

  return (
    <section id="contact" className="bg-porcelain-2 py-24 text-kiln lg:py-32" aria-labelledby="contact-title">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:px-8">
        <div>
          <h2 id="contact-title" className="display-mid text-3xl sm:text-5xl">
            Book a factory demo
          </h2>
          <p className="measure mt-5 text-lg leading-relaxed text-slate">
            Tell us about your plant: how many lines you run, the tile sizes, and which defects cost you most. We'll set up a demo on footage from a line like yours.
          </p>
        </div>
        <form onSubmit={submit} noValidate className="grid gap-5 rounded-2xl bg-porcelain p-6 ring-1 ring-black/5 sm:grid-cols-2 sm:p-8">
          {field('fullName', 'Full name', 'text', { autoComplete: 'name' })}
          {field('email', 'Work email', 'email', { autoComplete: 'email' })}
          {field('mobile', 'Mobile number', 'tel', { autoComplete: 'tel', inputMode: 'tel', placeholder: '077 123 4567' })}
          {field('subject', 'Subject')}
          <div className="sm:col-span-2">
            <label htmlFor="message" className="text-sm font-medium">
              Message
            </label>
            <textarea id="message" rows={5} value={values.message} onChange={set('message')} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-err' : undefined} className={input} placeholder="We run 4 glazing lines of 60x60 floor tiles..." />
            {errors.message && (
              <p id="message-err" className="mt-1.5 text-sm text-[#991B1B]">
                {errors.message}
              </p>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
            <button type="submit" className="rounded-full bg-kiln px-6 py-3.5 font-semibold text-white hover:bg-steel">
              Send message
            </button>
            <p className="text-sm text-slate" role="status">
              {sent ? 'Your email app should now be open with the message filled in. Send it from there.' : 'This opens your email app with the message filled in.'}
            </p>
          </div>
        </form>
      </div>
    </section>
  )
}
