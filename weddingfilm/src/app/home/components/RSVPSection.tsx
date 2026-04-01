'use client';

import React, { useState, useRef, useEffect } from 'react';

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  attendance: 'yes' | 'no' | '';
  plusOne: 'yes' | 'no' | '';
  plusOneName: string;
  arrivalDate: string;
  arrivalCity: string;
  needTransfer: 'yes' | 'no' | '';
  dietary: string;
  message: string;
}

export default function RSVPSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    attendance: '',
    plusOne: '',
    plusOneName: '',
    arrivalDate: '',
    arrivalCity: '',
    needTransfer: '',
    dietary: '',
    message: '',
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('revealed');
        });
      },
      { threshold: 0.1 }
    );
    const elements = sectionRef.current?.querySelectorAll('.reveal-on-scroll');
    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleAttendance = (val: 'yes' | 'no') => {
    setForm((prev) => ({ ...prev, attendance: val }));
  };

  const handlePlusOne = (val: 'yes' | 'no') => {
    setForm((prev) => ({ ...prev, plusOne: val }));
  };

  const handleNeedTransfer = (val: 'yes' | 'no') => {
    setForm((prev) => ({ ...prev, needTransfer: val }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Backend connection point — connect to your preferred form handler here
    console.log('RSVP submitted:', form);
    setSubmitted(true);
  };

  return (
    <section
      id="rsvp"
      ref={sectionRef}
      className="relative py-28 md:py-40 overflow-hidden film-grain"
      style={{ background: 'linear-gradient(180deg, #FAF9F6 0%, #F0EDE6 40%, #2C2C2C 100%)' }}
    >
      {/* Atmospheric elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-sage/8 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-screen-xl mx-auto px-6 md:px-12">
        <div className="max-w-3xl mx-auto">

          {/* Section label */}
          <div className="reveal-on-scroll flex items-center gap-4 mb-12">
            <div className="w-12 h-px bg-sage" />
            <span className="text-sage text-[10px] font-bold tracking-widest-2 uppercase font-inter">
              RSVP — CONFIRM YOUR PLACE
            </span>
          </div>

          {/* Headline */}
          <div className="reveal-on-scroll mb-4">
            <h2 className="font-playfair text-[clamp(2.5rem,6vw,4rem)] font-bold leading-tight tracking-tight text-charcoal">
              Confirm your place<br />
              <span className="italic text-sage">on the journey.</span>
            </h2>
          </div>

          <p className="reveal-on-scroll reveal-delay-1 text-stone text-base md:text-lg leading-relaxed font-inter mb-12 max-w-xl">
            Please respond by <strong className="text-charcoal font-semibold">May 15, 2026</strong>. We need to know you&rsquo;re coming so we can save you a seat in the heart of Tuscany.
          </p>

          {submitted ? (
            <div className="reveal-on-scroll text-center py-20">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-sage/10 rounded-full mb-6">
                <svg className="w-8 h-8 text-sage" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="font-playfair text-3xl font-bold text-charcoal mb-3">You&rsquo;re on the list.</h3>
              <p className="text-stone text-base font-inter">
                We&rsquo;ll be in touch with final details closer to the date. Start packing light — and bring good walking shoes.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="reveal-on-scroll reveal-delay-2 space-y-8"
            >
              {/* Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-charcoal/60 mb-2 font-inter">First Name *</label>
                  <input
                    type="text"
                    name="firstName"
                    value={form.firstName}
                    onChange={handleChange}
                    placeholder="Sophia"
                    required
                    className="rsvp-input"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-charcoal/60 mb-2 font-inter">Last Name *</label>
                  <input
                    type="text"
                    name="lastName"
                    value={form.lastName}
                    onChange={handleChange}
                    placeholder="Romano"
                    required
                    className="rsvp-input"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-charcoal/60 mb-2 font-inter">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  className="rsvp-input"
                />
              </div>

              {/* Attendance */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-charcoal/60 mb-3 font-inter">Will you be joining us? *</label>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => handleAttendance('yes')}
                    className={`attendance-option ${form.attendance === 'yes' ? 'selected' : ''}`}
                  >
                    Joyfully Accept
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAttendance('no')}
                    className={`attendance-option ${form.attendance === 'no' ? 'selected' : ''}`}
                  >
                    Regretfully Decline
                  </button>
                </div>
              </div>

              {form.attendance === 'yes' && (
                <>
                  {/* Plus One */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-charcoal/60 mb-3 font-inter">Bringing a guest?</label>
                    <div className="flex gap-3 mb-4">
                      <button
                        type="button"
                        onClick={() => handlePlusOne('yes')}
                        className={`attendance-option ${form.plusOne === 'yes' ? 'selected' : ''}`}
                      >
                        Yes, +1
                      </button>
                      <button
                        type="button"
                        onClick={() => handlePlusOne('no')}
                        className={`attendance-option ${form.plusOne === 'no' ? 'selected' : ''}`}
                      >
                        Just Me
                      </button>
                    </div>
                    {form.plusOne === 'yes' && (
                      <input
                        type="text"
                        name="plusOneName"
                        value={form.plusOneName}
                        onChange={handleChange}
                        placeholder="Guest's full name"
                        className="rsvp-input"
                      />
                    )}
                  </div>

                  {/* Travel Arrival */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest text-espresso/60 mb-2 font-sans">Arrival Date</label>
                      <input
                        type="date"
                        name="arrivalDate"
                        value={form.arrivalDate}
                        onChange={handleChange}
                        className="rsvp-input"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-widest text-espresso/60 mb-2 font-sans">Flying From</label>
                      <input
                        type="text"
                        name="arrivalCity"
                        value={form.arrivalCity}
                        onChange={handleChange}
                        placeholder="e.g. New York, London"
                        className="rsvp-input"
                      />
                    </div>
                  </div>

                  {/* Transfer */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-espresso/60 mb-3 font-sans">Need airport transfer from Naples?</label>
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => handleNeedTransfer('yes')}
                        className={`attendance-option ${form.needTransfer === 'yes' ? 'selected' : ''}`}
                      >
                        Yes Please
                      </button>
                      <button
                        type="button"
                        onClick={() => handleNeedTransfer('no')}
                        className={`attendance-option ${form.needTransfer === 'no' ? 'selected' : ''}`}
                      >
                        I&rsquo;m Sorted
                      </button>
                    </div>
                  </div>

                  {/* Dietary */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-widest text-espresso/60 mb-2 font-sans">Dietary Requirements</label>
                    <input
                      type="text"
                      name="dietary"
                      value={form.dietary}
                      onChange={handleChange}
                      placeholder="Vegetarian, gluten-free, allergies, etc. (leave blank if none)"
                      className="rsvp-input"
                    />
                  </div>
                </>
              )}

              {/* Message */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-charcoal/60 mb-2 font-inter">A note for the couple (optional)</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Say anything you like..."
                  rows={4}
                  className="rsvp-input resize-none"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={!form.attendance || !form.firstName || !form.email}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-4 bg-sage text-white text-sm font-bold uppercase tracking-widest hover:bg-sage-dark transition-all duration-300 hover:scale-105 disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:scale-100 group"
              >
                Confirm My Place
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>

              <p className="text-stone-light text-xs font-inter mt-3">
                By submitting, you&rsquo;ll receive a confirmation email with the full travel guide attached.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}