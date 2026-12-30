"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { useForm } from "react-hook-form";
import { LoginDto } from "@/lib/dto/login.dto";

const resolver = classValidatorResolver(LoginDto);

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginDto>({
    resolver,
    mode: "onTouched",
    defaultValues: { email: "", password: "" },
  });

  const onValid = () => {
    window.alert("Ready to send to backend");
  };

  return (
    <main className="min-h-screen bg-[#fdfcfb] text-[#3d2d4f]">
      <header className="border-b border-[#e5e0ea] bg-white">
        <div className="mx-auto flex h-[62px] max-w-[1216px] items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2" aria-label="FindBack home">
            <Image
              src="/image.logo.png"
              alt=""
              width={32}
              height={32}
              className="h-7 w-7 object-contain"
            />
            <span className="font-serif text-[22px] font-semibold tracking-[-0.02em]">
              FindBack
            </span>
            <span className="hidden text-[7px] font-semibold tracking-[0.18em] text-[#9a94a1] sm:inline">
              THE COMMUNITY LOST &amp; FOUND
            </span>
          </Link>
          <nav className="flex items-center gap-3">
            <Link
              href="/register"
              className="flex h-10 items-center rounded-[7px] px-4 text-sm font-medium text-[#594766] hover:bg-[#f5f2f7]"
            >
              Sign Up
            </Link>
            <Link
              href="/login"
              className="flex h-10 items-center rounded-[7px] bg-[#68447f] px-4 text-sm font-semibold text-white"
            >
              Login
            </Link>
          </nav>
        </div>
      </header>

      <nav className="bg-[#3c3559]" aria-label="Primary">
        <div className="mx-auto flex h-10 max-w-[1216px] items-center gap-7 px-10 text-xs">
          <Link href="/" className="text-white/55">Home</Link>
          <Link href="/" className="text-white/55">About Us</Link>
          <Link href="/" className="font-semibold text-white">Organizations</Link>
        </div>
      </nav>

      <div className="mx-auto grid max-w-[1216px] grid-cols-1 gap-14 px-6 py-10 lg:grid-cols-[470px_420px] lg:justify-center lg:gap-20 lg:px-10">
        <section>
          <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.19em] text-[#755a88]">
            Organization access
          </p>
          <h1 className="font-serif text-[39px] leading-tight text-[#33293a]">
            Welcome back.
          </h1>
          <p className="mt-3 max-w-[470px] text-[12px] leading-5 text-[#9a90a3]">
            Sign in with your organization email. Your verified membership determines
            which community and tools you can access.
          </p>

          <form noValidate onSubmit={handleSubmit(onValid)} className="mt-6 space-y-4">
            <div>
              <label htmlFor="login-email" className="mb-1.5 block text-[10px] font-semibold">
                Organization email
              </label>
              <div
                className={`flex h-10 rounded-[5px] border bg-white ${
                  errors.email ? "border-red-500" : "border-[#ded8e4]"
                }`}
              >
                <input
                  {...register("email")}
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  autoCapitalize="none"
                  spellCheck={false}
                  placeholder="salina@softwarica.edu"
                  aria-invalid={Boolean(errors.email)}
                  className="min-w-0 flex-1 px-3 text-[11px] outline-none placeholder:text-[#b4adb9]"
                />
                <span className="flex items-center px-3 text-[#9a90a3]">
                  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-4 w-4">
                    <rect x="2.5" y="4.5" width="15" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.2" />
                    <path d="m3.5 6 6.5 5 6.5-5" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
              {errors.email && (
                <p role="alert" className="mt-1 text-[10px] text-red-600">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="login-password" className="mb-1.5 block text-[10px] font-semibold">
                Password
              </label>
              <div
                className={`flex h-10 rounded-[5px] border bg-white ${
                  errors.password ? "border-red-500" : "border-[#ded8e4]"
                }`}
              >
                <input
                  {...register("password")}
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="••••••••••"
                  aria-invalid={Boolean(errors.password)}
                  className="min-w-0 flex-1 px-3 text-[11px] outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="px-3 text-[#655b6d]"
                >
                  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-4 w-4">
                    <path d="M2.5 10s2.7-4 7.5-4 7.5 4 7.5 4-2.7 4-7.5 4-7.5-4-7.5-4Z" stroke="currentColor" strokeWidth="1.2" />
                    <circle cx="10" cy="10" r="2" stroke="currentColor" strokeWidth="1.2" />
                    {showPassword ? null : <path d="m4 16 12-12" stroke="currentColor" strokeWidth="1.4" />}
                  </svg>
                </button>
              </div>
              {errors.password && (
                <p role="alert" className="mt-1 text-[10px] text-red-600">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between text-[9px]">
              <label className="flex cursor-pointer items-center gap-2 text-[#716878]">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(event) => setRememberMe(event.target.checked)}
                  className="h-3.5 w-3.5 accent-[#68447f]"
                />
                Remember me
              </label>
              <Link href="/login" className="text-[#68447f]">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="flex h-9 w-full items-center justify-center gap-2 rounded-[5px] bg-[#68447f] text-[11px] font-semibold text-white disabled:opacity-60"
            >
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-4 w-4">
                <path d="M4 10h11m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {isSubmitting ? "Signing in..." : "Login"}
            </button>
          </form>

          <p className="mt-3 text-[10px] text-[#8d8496]">
            New to FindBack?{" "}
            <Link href="/register" className="font-semibold text-[#68447f]">
              Sign Up →
            </Link>
          </p>

          <div className="mt-10 flex gap-2 rounded-[5px] border border-[#eeeaf1] px-3 py-3">
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="mt-0.5 h-4 w-4 text-[#68447f]">
              <rect x="3" y="3" width="14" height="14" rx="4" stroke="currentColor" strokeWidth="1.2" />
              <path d="m7 10 2 2 4-5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div>
              <p className="text-[9px] font-semibold text-[#4d3b58]">
                Only the right people see your details.
              </p>
              <p className="mt-1 text-[9px] text-[#9a90a3]">
                Contact information is never displayed on public item reports.
                Education or Workplace, one verified community.
              </p>
            </div>
          </div>
        </section>

        <aside className="hidden lg:block">
          <div className="relative h-[275px] overflow-hidden rounded-[5px]">
            <Image
              src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=900&q=85"
              alt="University campus"
              fill
              unoptimized
              sizes="420px"
              className="object-cover"
            />
          </div>
          <h2 className="mt-5 font-serif text-[28px] leading-[1.2] text-[#33293a]">
            Your community. Back<br />together.
          </h2>
          <p className="mt-4 max-w-[390px] text-[11px] leading-5 text-[#9a90a3]">
            For schools, colleges, universities and corporate offices. Reconnect with
            what matters, in the organization you belong to.
          </p>

          <div className="mt-7 border-t border-[#ebe7ed] pt-4 text-[9px] leading-5 text-[#8f8697]">
            <p>Education · Student membership Workplace · Employee membership</p>
            <p className="mt-4">
              Administrator permissions are invitation-assigned, never available through public registration.
            </p>
            <p className="mt-4">Your details stay private. Always.</p>
          </div>
        </aside>
      </div>
    </main>
  );
}