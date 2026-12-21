import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Mail, Phone } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const projectTypes = [
  'Architecture',
  'Interior Design',
  'Residential Design',
  'Commercial Design',
  'Event Design',
  'Renovation',
  'Other',
]

const budgetRanges = [
  'Below ₹5 Lakhs',
  '₹5 – ₹10 Lakhs',
  '₹10 – ₹25 Lakhs',
  '₹25 – ₹50 Lakhs',
  '₹50 Lakhs – ₹1 Crore',
  'Above ₹1 Crore',
  'To Be Discussed',
]

const contactDetails = [
  { label: 'Email', value: 'roopashree.ark@gmail.com', Icon: Mail, link: 'mailto:roopashree.ark@gmail.com' },
  { label: 'Phone', value: '+91 7625 091 045', Icon: Phone, link: 'tel:+917625091045' },
]


const inputClassName =
  'w-full border-0 border-b border-[#211F1C]/25 bg-transparent px-0 py-3 text-base text-[#211F1C] outline-none transition-colors duration-300 placeholder:text-[#777570] focus:border-[#211F1C]'

function ContactField({
  label,
  name,
  value,
  onChange,
  error,
  required = false,
  type = 'text',
  options,
  placeholder,
}) {
  const fieldId = `contact-${name}`
  const errorId = `${fieldId}-error`
  const describedBy = error ? errorId : undefined

  return (
    <div className="contact-field">
      <label
        htmlFor={fieldId}
        className="mb-1 block text-sm font-medium text-[#211F1C]"
      >
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {options ? (
        <select
          id={fieldId}
          name={name}
          value={value}
          onChange={onChange}
          className={`${inputClassName} cursor-pointer`}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
        >
          <option value="" disabled>
            Select an option
          </option>
          {options.map((option) => (
            <option key={option} value={option} className="bg-[#F8F5F0]">
              {option}
            </option>
          ))}
        </select>
      ) : type === 'textarea' ? (
        <textarea
          id={fieldId}
          name={name}
          value={value}
          onChange={onChange}
          rows={4}
          placeholder={placeholder}
          className={`${inputClassName} resize-y`}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
        />
      ) : (
        <input
          id={fieldId}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          className={inputClassName}
          required={required}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
        />
      )}
      {error && (
        <p id={errorId} role="alert" className="mt-2 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  )
}

function validateForm(form) {
  const errors = {}
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  const phoneDigits = form.phone.replace(/\D/g, '')
  const phonePattern = /^\+?[\d\s().-]+$/

  if (!form.name.trim()) errors.name = 'Enter your name.'
  if (!form.email.trim()) {
    errors.email = 'Enter your email address.'
  } else if (!emailPattern.test(form.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }
  if (!form.phone.trim()) {
    errors.phone = 'Enter your phone number.'
  } else if (
    !phonePattern.test(form.phone.trim()) ||
    phoneDigits.length < 7 ||
    phoneDigits.length > 15
  ) {
    errors.phone = 'Enter a valid phone number with 7 to 15 digits.'
  }
  if (!form.projectType) errors.projectType = 'Select a project type.'
  if (!form.projectLocation.trim()) errors.projectLocation = 'Enter the project location.'
  if (!form.projectDetails.trim()) errors.projectDetails = 'Tell us a little about your project.'

  return errors
}

const initialForm = {
  name: '',
  email: '',
  phone: '',
  projectType: '',
  projectLocation: '',
  estimatedBudget: '',
  startDate: '',
  preferredContact: '',
  projectDetails: '',
}

export default function Contact() {
  const pageRef = useRef(null)
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submissionMessage, setSubmissionMessage] = useState('')
  const [submissionStatus, setSubmissionStatus] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    const context = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

      gsap
        .timeline({
          scrollTrigger: {
            trigger: '.contact-enquiry',
            start: 'top 82%',
            once: true,
          },
        })
        .fromTo(
          '.contact-enquiry-heading',
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
        )
        .fromTo(
          '.contact-info-item',
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.07,
            ease: 'power3.out',
          },
          '-=0.2',
        )
        .fromTo(
          '.contact-field',
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            stagger: 0.04,
            ease: 'power3.out',
          },
          '-=0.25',
        )
        .fromTo(
          '.contact-submit',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out' },
          '-=0.1',
        )

    }, pageRef)

    return () => context.revert()
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
    setErrors((currentErrors) => ({ ...currentErrors, [name]: '' }))
    setSubmissionMessage('')
    setSubmissionStatus('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (isSubmitting) return

    const nextErrors = validateForm(form)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setSubmissionMessage('')
      setSubmissionStatus('')
      return
    }

    setIsSubmitting(true)
    setSubmissionMessage('')
    setSubmissionStatus('')

    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const result = await response.json().catch(() => ({}))

      if (response.ok && result.ok) {
        setSubmissionStatus('success')
        setSubmissionMessage(
          'Thank you — your enquiry has been sent. We will be in touch soon.',
        )
        setForm(initialForm)
        setErrors({})
      } else {
        setSubmissionStatus('error')
        setSubmissionMessage(
          result.error ||
            'We could not send your enquiry. Please try again or contact us directly.',
        )
      }
    } catch {
      setSubmissionStatus('error')
      setSubmissionMessage(
        'We could not send your enquiry. Please check your connection and try again.',
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div ref={pageRef} className="bg-[#F8F5F0] text-[#211F1C]">
      <section className="contact-enquiry">
        <div className="mx-auto grid max-w-[1500px] gap-14 px-[5%] pb-16 pt-[130px] sm:pb-20 lg:grid-cols-[0.4fr_0.6fr] lg:gap-16 lg:pb-24">
          <div>
            <div className="contact-enquiry-heading">
              <h2 className="max-w-md text-4xl font-light leading-[1.1] tracking-[-0.04em] sm:text-5xl">
                Let’s Start a Conversation.
              </h2>
              <p className="mt-6 max-w-md text-base leading-7 text-[#777570]">
                Have a project in mind? Connect with our team to discuss your
                vision, explore possibilities and take the first step towards
                bringing your ideas to life.
              </p>
            </div>

            <div className="mt-10 space-y-6">
              {contactDetails.map(({ label, value, Icon, link }) => (
                <div
                  key={label}
                  className="contact-info-item flex items-start gap-4"
                >
                  <Icon
                    className="mt-1 h-[18px] w-[18px] shrink-0 text-[#55534F]"
                    strokeWidth={1.4}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-medium text-[#211F1C]">{label}</p>
                    <a
                      href={link}
                      className="mt-1 text-sm leading-6 text-[#777570] hover:text-[#211F1C] transition-colors duration-300"
                    >
                      {value}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="contact-enquiry-heading mb-8">
              <p className="mb-5 text-xs font-medium tracking-[0.22em] text-[#55534F] sm:text-sm">
                PROJECT ENQUIRY
              </p>
              <h2 className="text-4xl font-light leading-[1.1] tracking-[-0.04em] sm:text-5xl">
                Tell Us About Your Project.
              </h2>
            </div>

            <form noValidate onSubmit={handleSubmit} className="space-y-7">
              <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
                <ContactField
                  label="Your Name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  error={errors.name}
                  required
                />
                <ContactField
                  label="Email Address"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  error={errors.email}
                  required
                />
                <ContactField
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  error={errors.phone}
                  required
                />
                <ContactField
                  label="Project Type"
                  name="projectType"
                  value={form.projectType}
                  onChange={handleChange}
                  error={errors.projectType}
                  options={projectTypes}
                  required
                />
                <ContactField
                  label="Project Location"
                  name="projectLocation"
                  value={form.projectLocation}
                  onChange={handleChange}
                  error={errors.projectLocation}
                  required
                />
                <ContactField
                  label="Estimated Budget"
                  name="estimatedBudget"
                  value={form.estimatedBudget}
                  onChange={handleChange}
                  options={budgetRanges}
                />
                <ContactField
                  label="Expected Start Date"
                  name="startDate"
                  type="date"
                  value={form.startDate}
                  onChange={handleChange}
                />
                <ContactField
                  label="Preferred Contact Method"
                  name="preferredContact"
                  value={form.preferredContact}
                  onChange={handleChange}
                  options={['Phone Call', 'WhatsApp', 'Email']}
                />
              </div>

              <ContactField
                label="Project Details"
                name="projectDetails"
                type="textarea"
                value={form.projectDetails}
                onChange={handleChange}
                error={errors.projectDetails}
                placeholder="Tell us about your ideas, requirements, preferred style and vision for your project…"
                required
              />

              <div className="contact-submit pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group inline-flex min-h-14 items-center gap-4 bg-[#211F1C] px-7 text-sm font-medium tracking-[0.08em] text-white transition-colors duration-300 hover:bg-[#403D38] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#211F1C] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isSubmitting ? 'SENDING…' : 'SEND ENQUIRY'}
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </button>
                {submissionMessage && (
                  <p
                    role={submissionStatus === 'success' ? 'status' : 'alert'}
                    className={`mt-4 max-w-xl text-sm leading-6 ${
                      submissionStatus === 'success'
                        ? 'text-[#2F6B4F]'
                        : 'text-[#9A3D2D]'
                    }`}
                  >
                    {submissionMessage}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

    </div>
  )
}
