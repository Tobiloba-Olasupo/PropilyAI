'use client';

import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { useState, type FormEvent } from 'react';

interface ContactPageProps {
  onOpenDemo: () => void;
}

export default function ContactPage({ onOpenDemo }: ContactPageProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section className="relative overflow-hidden bg-white py-14 sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/assets/aistudio/hero_background_fe5777f7.png')",
        }}
      />

      <div className="relative mx-auto max-w-[1340px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Heading, Copy & Bottom Contact Details */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <h1 className="text-[clamp(2.4rem,4.2vw,3.6rem)] leading-[1.07] font-medium tracking-tight text-black">
                Talk to our <span className="text-[#009760]">agency team</span>
              </h1>
              <p className="mt-5 max-w-md text-base leading-relaxed text-black sm:text-lg">
                Have questions about multi-branch setup, AI Receptionist routing, or migrating
                from your current CRM? Reach out and our UK team will respond directly.
              </p>

              <div className="mt-7">
                <button
                  type="button"
                  onClick={onOpenDemo}
                  className="inline-flex h-[46px] items-center justify-center gap-2 rounded-[3px] border-2 border-[#005B3A] bg-transparent px-5 text-sm font-semibold text-[#005B3A] transition-colors duration-150 hover:bg-[#005B3A] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005B3A]"
                >
                  <span>Book a Live Demo Instead</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-12 space-y-4 border-t border-[#E6EDE9] pt-8 lg:mt-16">
              <a
                href="mailto:hello@propilyai.com"
                className="group flex items-center gap-3.5 text-sm font-medium text-black transition-colors hover:text-[#009760] sm:text-[15px]"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[3px] border border-[#DDE5E0] bg-[#F3F6F4] text-[#009760] transition-colors group-hover:border-[#009760] group-hover:bg-[#EAF5EF]">
                  <Mail className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <span>hello@propilyai.com</span>
              </a>

              <div className="flex items-center gap-3.5 text-sm font-medium text-black sm:text-[15px]">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[3px] border border-[#DDE5E0] bg-[#F3F6F4] text-[#009760]">
                  <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <span>121a Chase Side, London, EN2 6NN, United Kingdom</span>
              </div>

              <a
                href="tel:+442080504120"
                className="group flex items-center gap-3.5 text-sm font-medium text-black transition-colors hover:text-[#009760] sm:text-[15px]"
              >
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[3px] border border-[#DDE5E0] bg-[#F3F6F4] text-[#009760] transition-colors group-hover:border-[#009760] group-hover:bg-[#EAF5EF]">
                  <Phone className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <span>+44 (0) 20 8050 4120</span>
              </a>
            </div>
          </div>

          {/* Right Column: Framed Contact Form Card */}
          <div className="lg:col-span-7">
            <div className="rounded-[3px] bg-gradient-to-br from-[#009760]/45 via-[#D2E6DC] to-[#16C784]/60 p-[1px] shadow-[12px_16px_36px_rgba(0,40,25,0.08)]">
              <div className="rounded-[2px] bg-[#F3F6F4] p-6 sm:p-9 lg:p-10">
                {submitted ? (
                  <div className="flex min-h-[380px] flex-col items-center justify-center text-center">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-[3px] bg-[#EAF5EF] text-[#009760]">
                      <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h2 className="mt-5 text-2xl font-medium tracking-tight text-black">
                      Message received
                    </h2>
                    <p className="mt-2.5 max-w-md text-sm leading-relaxed text-black sm:text-base">
                      Thank you, {fullName}. Our London specialists have logged your enquiry and
                      will reply to <span className="font-semibold">{email}</span> within 2
                      business hours.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFullName('');
                        setEmail('');
                        setPhone('');
                        setMessage('');
                      }}
                      className="mt-7 inline-flex h-[44px] items-center justify-center rounded-[3px] bg-[#009760] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#005B3A]"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label
                        htmlFor="contact-full-name"
                        className="block text-sm font-medium text-black"
                      >
                        Full Name
                      </label>
                      <input
                        id="contact-full-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Enter your full name"
                        className="mt-2 h-11 w-full rounded-[3px] border border-[#DDE5E0] bg-white px-4 text-sm text-black placeholder:text-black/45 focus:border-[#009760] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-black"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@youragency.co.uk"
                        className="mt-2 h-11 w-full rounded-[3px] border border-[#DDE5E0] bg-white px-4 text-sm text-black placeholder:text-black/45 focus:border-[#009760] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-medium text-black"
                      >
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Enter your UK phone number"
                        className="mt-2 h-11 w-full rounded-[3px] border border-[#DDE5E0] bg-white px-4 text-sm text-black placeholder:text-black/45 focus:border-[#009760] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-sm font-medium text-black"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us about your branches, portfolio size, or what you want to automate..."
                        className="mt-2 w-full rounded-[3px] border border-[#DDE5E0] bg-white p-4 text-sm text-black placeholder:text-black/45 focus:border-[#009760] focus:outline-none"
                      />
                    </div>

                    <div className="pt-1">
                      <button
                        type="submit"
                        className="inline-flex h-[46px] items-center justify-center gap-2 rounded-[3px] bg-[#009760] px-6 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#005B3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009760]"
                      >
                        <span>Send Message</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Border Matching Hero Style */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-[#009760]/55 via-[#D2E6DC] to-[#16C784]/70"
      />
    </section>
  );
}
