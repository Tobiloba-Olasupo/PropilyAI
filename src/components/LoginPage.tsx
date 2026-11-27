'use client';

import { ArrowLeft, CheckCircle2, Eye, EyeOff, Lock } from 'lucide-react';
import { FormEvent, useState } from 'react';

interface LoginPageProps {
  onNavigateHome?: () => void;
}

export default function LoginPage({ onNavigateHome }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberDevice, setRememberDevice] = useState(true);
  const [showForgotHelp, setShowForgotHelp] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter your agency work email address.');
      return;
    }
    if (!password.trim()) {
      setError('Please enter your password.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-[#F6F9F7] px-4 py-12 text-black sm:px-6">
      <div className="w-full max-w-[440px]">
        {/* Brand Wordmark Linking Back Home */}
        <div className="mb-8 flex justify-center">
          <a
            href="/"
            onClick={(e) => {
              if (onNavigateHome) {
                e.preventDefault();
                onNavigateHome();
              }
            }}
            aria-label="Return to Propily home"
            className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#009760]"
          >
            <img
              src="/assets/aistudio/propily-logo-primary_97bfd4c4.svg"
              alt="Propily"
              className="h-8 w-auto"
            />
          </a>
        </div>

        {/* Clean Gradient-Framed Login Card */}
        <div className="rounded-[3px] bg-gradient-to-br from-[#009760]/45 via-[#D2E6DC] to-[#16C784]/60 p-[1px] shadow-[0_18px_46px_rgba(0,40,25,0.06)]">
          <div className="rounded-[2px] bg-white p-7 sm:p-9">
            {submitted ? (
              <div className="text-center">
                <CheckCircle2
                  className="mx-auto h-10 w-10 text-[#009760]"
                  aria-hidden="true"
                />
                <h1 className="mt-4 text-2xl font-medium tracking-tight text-black">
                  Check your workspace link
                </h1>
                <p className="mt-2.5 text-sm leading-relaxed text-black/80">
                  We have verified your agency sign-in request for{' '}
                  <span className="font-semibold text-black">{email}</span>. Open your branch
                  workspace email or SSO prompt to continue.
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setPassword('');
                  }}
                  className="mt-6 flex h-[44px] w-full items-center justify-center rounded-[3px] bg-[#009760] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#005B3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009760]"
                >
                  Sign in with another account
                </button>
              </div>
            ) : (
              <>
                <div>
                  <h1 className="text-2xl font-medium tracking-tight text-black sm:text-[26px]">
                    Sign in to Propily
                  </h1>
                  <p className="mt-1.5 text-sm leading-relaxed text-black/75">
                    Access your agency CRM, calls, viewings and portals.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4" noValidate>
                  <div>
                    <label
                      htmlFor="login-email"
                      className="block text-xs font-semibold text-black"
                    >
                      Work Email
                    </label>
                    <input
                      id="login-email"
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@agency.co.uk"
                      className="mt-1.5 h-[44px] w-full rounded-[3px] border border-[#CFDAD4] bg-white px-3.5 text-sm text-black outline-none transition-colors focus:border-[#009760] focus:ring-2 focus:ring-[#009760]/15"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <label
                        htmlFor="login-password"
                        className="block text-xs font-semibold text-black"
                      >
                        Password
                      </label>
                      <button
                        type="button"
                        onClick={() => setShowForgotHelp((prev) => !prev)}
                        className="text-xs font-semibold text-[#005B3A] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009760]"
                      >
                        Forgot password?
                      </button>
                    </div>
                    <div className="relative mt-1.5">
                      <input
                        id="login-password"
                        type={showPassword ? 'text' : 'password'}
                        autoComplete="current-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        className="h-[44px] w-full rounded-[3px] border border-[#CFDAD4] bg-white pl-3.5 pr-11 text-sm text-black outline-none transition-colors focus:border-[#009760] focus:ring-2 focus:ring-[#009760]/15"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                        className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-[3px] text-black/60 transition-colors hover:bg-[#F3F6F4] hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009760]"
                      >
                        {showPassword ? (
                          <EyeOff className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Eye className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>

                  {showForgotHelp && (
                    <p className="rounded-[3px] border border-[#DCE6E0] bg-[#F6F9F7] px-3.5 py-2.5 text-xs leading-relaxed text-black/80">
                      Contact your branch administrator or email{' '}
                      <a
                        href="/contact"
                        className="font-semibold text-[#005B3A] underline-offset-2 hover:underline"
                      >
                        our UK support team
                      </a>{' '}
                      to reset your workspace credentials.
                    </p>
                  )}

                  <label className="flex cursor-pointer items-center gap-2.5 pt-0.5 text-xs text-black/80">
                    <input
                      type="checkbox"
                      checked={rememberDevice}
                      onChange={(e) => setRememberDevice(e.target.checked)}
                      className="h-4 w-4 rounded-[2px] border-[#CFDAD4] accent-[#009760]"
                    />
                    <span>Keep this browser signed in</span>
                  </label>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-red-700">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="inline-flex h-[46px] w-full items-center justify-center gap-2 rounded-[3px] bg-[#009760] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#005B3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009760]"
                  >
                    <Lock className="h-4 w-4" aria-hidden="true" />
                    <span>Sign in</span>
                  </button>
                </form>
              </>
            )}
          </div>
        </div>

        {/* Subtle Back Home Link */}
        <div className="mt-6 text-center">
          <a
            href="/"
            onClick={(e) => {
              if (onNavigateHome) {
                e.preventDefault();
                onNavigateHome();
              }
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-black/70 transition-colors hover:text-[#005B3A]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Propily</span>
          </a>
        </div>
      </div>
    </div>
  );
}
