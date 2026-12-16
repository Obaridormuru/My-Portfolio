"use client"

import { useState, type FormEvent } from "react"
import { z } from "zod"
import emailjs from "emailjs-com"
import { Send } from "lucide-react"
import { Button } from "@/components/ui/button"

const formSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name."),
  email: z.string().trim().email("Enter a valid email address."),
  message: z.string().trim().min(10, "Please write at least 10 characters.").max(3000, "Please keep your message under 3,000 characters."),
})

type ContactValues = z.infer<typeof formSchema>
type ContactErrors = Partial<Record<keyof ContactValues, string>>

export function ContactForm() {
  const [status, setStatus] = useState("")
  const [errors, setErrors] = useState<ContactErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setStatus("")
    const form = event.currentTarget
    const result = formSchema.safeParse(Object.fromEntries(new FormData(form).entries()))
    if (!result.success) {
      setErrors(Object.fromEntries(result.error.issues.map((issue) => [issue.path[0], issue.message])) as ContactErrors)
      return
    }

    setErrors({})
    setIsSubmitting(true)
    const values: ContactValues = result.data
    try {
      await emailjs.send("service_rh5nph5", "template_2j88yhn", {
        to_name: values.name,
        to_email: values.email,
        from_name: values.name,
        from_email: values.email,
        message: values.message,
      }, "waAo2hZgFIJ8ZeusI")
      setStatus("Your message has been sent. Thank you for reaching out.")
      form.reset()
      try {
        await emailjs.send("service_rh5nph5", "template_kabdb4q", {
          from_name: values.name,
          from_email: values.email,
          message: values.message,
        }, "waAo2hZgFIJ8ZeusI")
      } catch {
        // The primary message has already been delivered; confirmation is best-effort.
      }
    } catch {
      setStatus("Your message could not be sent right now. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="contact-form" noValidate>
      <div className="contact-field">
        <label htmlFor="contact-name">Name</label>
        <input id="contact-name" name="name" autoComplete="name" placeholder="Your name" required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "contact-name-error" : undefined} />
        {errors.name ? <p id="contact-name-error" className="contact-field-error">{errors.name}</p> : null}
      </div>
      <div className="contact-field">
        <label htmlFor="contact-email">Email</label>
        <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "contact-email-error" : undefined} />
        {errors.email ? <p id="contact-email-error" className="contact-field-error">{errors.email}</p> : null}
      </div>
      <div className="contact-field">
        <label htmlFor="contact-message">Message</label>
        <textarea id="contact-message" name="message" className="contact-textarea" rows={5} minLength={10} maxLength={3000} placeholder="Tell me a little about what you have in mind…" required aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? "contact-message-error" : undefined} />
        {errors.message ? <p id="contact-message-error" className="contact-field-error">{errors.message}</p> : null}
      </div>
      <div className="contact-submit-row">
        <p className="contact-privacy">Your details are only used to reply to your message.</p>
        <Button type="submit" className="contact-submit" disabled={isSubmitting}>
          {isSubmitting ? "Sending…" : "Send message"}<Send aria-hidden="true" />
        </Button>
      </div>
      <p aria-live="polite" role="status" className="contact-status">{status}</p>
    </form>
  )
}

export function ContactSection() {
  return (
    <section id="contact" className="portfolio-section contact-section scroll-mt-20">
      <div className="section-inner contact-layout">
        <div className="contact-aside">
          <p className="section-kicker">LET&apos;S TALK</p>
          <h2>Have a good idea?<br /><span>Let&apos;s make it clear.</span></h2>
          <p className="contact-lede">Tell me what you&apos;re working on. I&apos;ll get back to you as soon as I can.</p>
          <p className="contact-email-link">A thoughtful note is a good place to start.</p>
          <div className="contact-mark" aria-hidden="true"><span>O.</span><i>DESIGN<br />MEETS<br />LANGUAGE</i></div>
        </div>
        <div className="contact-form-panel"><ContactForm /></div>
      </div>
    </section>
  )
}
