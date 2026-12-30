import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Minus, Plus, Send } from 'lucide-react'
import { WEDDING_DATA } from '../../data/weddingData'

export function RsvpCard() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [attendance, setAttendance] = useState('accept')
  const [guests, setGuests] = useState(1)
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!name.trim()) {
      setError('Please enter your name so we can reserve your spot.')
      return
    }
    setError('')
    setSubmitted(true)
  }

  return (
    <section id="rsvp" className="relative px-5 py-14">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="text-center"
      >
        <p className="font-label text-[10px] font-medium tracking-[0.26em] text-mauve">
          KINDLY REPLY BY {WEDDING_DATA.weddingDate.rsvpDeadline}
        </p>
        <h2 className="mt-1 font-script text-[56px] leading-tight text-plum">
          Will You Join Us?
        </h2>

        {/* Soft Blush Arched Form Container */}
        <div className="relative mx-auto mt-6 rounded-b-[32px] rounded-t-[130px] border border-rosegold/65 bg-gradient-to-b from-[#FFF9FA]/95 via-[#FBEBEF]/95 to-[#F6DCE2]/90 px-6 pb-8 pt-12 text-left shadow-arch">
          <p className="mx-auto max-w-[230px] text-center font-serif text-[16px] italic leading-snug text-mauve">
            Your presence would make our day complete
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            {/* Your Name */}
            <div>
              <label
                htmlFor="rsvp-name"
                className="mb-1.5 block pl-2 font-label text-[9.5px] font-medium tracking-[0.22em] text-mauve"
              >
                YOUR NAME
              </label>
              <input
                id="rsvp-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value)
                  if (error) setError('')
                }}
                placeholder="Full name"
                className="w-full rounded-full border border-rosegold/55 bg-white/85 px-5 py-3 font-serif text-[16px] text-plum placeholder:text-mauve/55 focus:border-sage focus:outline-none focus:ring-2 focus:ring-sage/20"
              />
            </div>

            {/* Phone Number */}
            <div>
              <label
                htmlFor="rsvp-phone"
                className="mb-1.5 block pl-2 font-label text-[9.5px] font-medium tracking-[0.22em] text-mauve"
              >
                PHONE NUMBER
              </label>
              <input
                id="rsvp-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full rounded-full border border-rosegold/55 bg-white/85 px-5 py-3 font-serif text-[16px] text-plum placeholder:text-mauve/55 focus:border-sage focus:outline-none focus:ring-2 focus:ring-sage/20"
              />
            </div>

            {/* Will you be there? Toggle Pills */}
            <div>
              <span className="mb-2 block pl-2 font-label text-[9.5px] font-medium tracking-[0.22em] text-mauve">
                WILL YOU BE THERE?
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setAttendance('accept')}
                  className={`rounded-full px-3 py-2.5 font-serif text-[14.5px] font-medium transition-all ${
                    attendance === 'accept'
                      ? 'bg-sage text-white shadow-pill'
                      : 'border border-rosegold/65 bg-white/75 text-plum hover:border-sage'
                  }`}
                >
                  Joyfully accept
                </button>
                <button
                  type="button"
                  onClick={() => setAttendance('decline')}
                  className={`rounded-full px-3 py-2.5 font-serif text-[14.5px] font-medium transition-all ${
                    attendance === 'decline'
                      ? 'bg-plum text-white shadow-soft'
                      : 'border border-rosegold/65 bg-white/75 text-plum hover:border-plum/60'
                  }`}
                >
                  Regretfully decline
                </button>
              </div>
            </div>

            {/* Number of Guests Stepper */}
            <div>
              <span className="mb-2 block pl-2 font-label text-[9.5px] font-medium tracking-[0.22em] text-mauve">
                NUMBER OF GUESTS
              </span>
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.max(1, g - 1))}
                  aria-label="Decrease guests"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-rosegold/65 bg-white/85 text-plum shadow-sm transition-all hover:border-sage hover:text-sage-dark active:scale-95"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <div className="flex-1 rounded-full border border-rosegold/55 bg-white/85 py-2 text-center font-serif text-[19px] font-semibold text-plum">
                  {guests}
                </div>
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.min(10, g + 1))}
                  aria-label="Increase guests"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-rosegold/65 bg-white/85 text-plum shadow-sm transition-all hover:border-sage hover:text-sage-dark active:scale-95"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Optional Message */}
            <div>
              <label
                htmlFor="rsvp-message"
                className="mb-1.5 block pl-2 font-label text-[9.5px] font-medium tracking-[0.22em] text-mauve"
              >
                A MESSAGE FOR US <span className="font-serif italic normal-case tracking-normal">(optional)</span>
              </label>
              <textarea
                id="rsvp-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Your blessings & wishes…"
                className="w-full resize-none rounded-2xl border border-rosegold/55 bg-white/85 px-4 py-3 font-serif text-[16px] text-plum placeholder:text-mauve/55 focus:border-sage focus:outline-none focus:ring-2 focus:ring-sage/20"
              />
            </div>

            {error && (
              <p className="text-center font-serif text-[14px] italic text-rose-700">
                {error}
              </p>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-sage py-3.5 font-label text-[11px] font-medium tracking-[0.22em] text-white shadow-pill transition-all hover:bg-sage-dark active:scale-[0.98]"
            >
              {submitted ? (
                <>
                  <Check className="h-4 w-4" />
                  RSVP RECEIVED
                </>
              ) : (
                <>
                  <Send className="h-3.5 w-3.5" />
                  SEND RSVP
                </>
              )}
            </button>
          </form>

          {/* Animated Success Toast Inside Card */}
          <AnimatePresence>
            {submitted && (
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -8 }}
                className="mt-4 rounded-2xl border border-sage/35 bg-white/90 px-4 py-3 text-center shadow-soft"
              >
                <p className="font-script text-[26px] leading-tight text-sage-dark">
                  Thank you, {name.trim().split(' ')[0]}!
                </p>
                <p className="mt-0.5 font-serif text-[14.5px] italic text-mauve">
                  {attendance === 'accept'
                    ? `We cannot wait to welcome ${guests} ${guests === 1 ? 'guest' : 'guests'} in Udaipur.`
                    : 'We will miss you dearly and appreciate your warm wishes.'}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 font-sans text-[10px] tracking-[0.14em] text-rosegold-dark underline underline-offset-4"
                >
                  Edit response
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  )
}
