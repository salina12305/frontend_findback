"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { useForm, useWatch } from "react-hook-form";
import { AccountType, RegisterDto } from "@/lib/dto/register.dto";
import campusImage from "@/app/assets/images/scl.png";

const resolver = classValidatorResolver(RegisterDto);

const campusLocations: Record<string, string> = {
  "Softwarica College": "Dillibazar, Kathmandu",
  "Islington College": "Kamalpokhari, Kathmandu",
  "Herald College": "Naxal, Kathmandu",
  "NAMI College": "Jorpati, Kathmandu",
};

function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-4 w-4">
      <path d="M4 10h11m-4-4 4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Register() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [termsError, setTermsError] = useState("");
  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<RegisterDto>({
    resolver,
    mode: "onTouched",
    defaultValues: {
      fullName: "",
      email: "",
      school: "",
      campus: "",
      password: "",
      confirmPassword: "",
      accountType: AccountType.Users,
    },
  });
  const accountType = useWatch({ control, name: "accountType" });

  const onValid = () => {
    if (!acceptedTerms) {
      setTermsError("I agree to the Terms of Use and Privacy Policy.");
      return;
    }
    setTermsError("");
    window.alert("Ready to send to backend");
  };

  return (
    <main className="min-h-screen bg-[#fdfcfb] text-[#3d2d4f]">
      <header className="border-b border-[#e5e0ea] bg-white">
        <div className="mx-auto flex h-[62px] max-w-[1216px] items-center justify-between px-6">
          <Link href="/" className="flex items-center gap-2" aria-label="FindBack home">
            <Image
              src="/logo.png"
              alt=""
              width={28}
              height={28}
              className="h-7 w-7 object-contain"
            />
            <span className="text-[22px] font-serif font-semibold tracking-[-0.02em]">FindBack</span>
            <span className="hidden text-[7px] font-semibold tracking-[0.18em] text-[#9a94a1] sm:inline">
              THE COMMUNITY LOST &amp; FOUND
            </span>
          </Link>
          <nav className="flex items-center gap-3">
            <Link
              href="/register"
              className="flex h-10 items-center gap-2 rounded-[7px] bg-[#68447f] px-4 text-sm font-semibold text-white"
            >
              <ArrowRightIcon />
              Sign Up
            </Link>
            <Link
              href="/login"
              className="flex h-10 items-center rounded-[7px] px-4 text-sm font-medium text-[#594766] hover:bg-[#f5f2f7]"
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
            Join your organization
          </p>
          <h1 className="font-serif text-[39px] leading-tight text-[#33293a]">
            Create your account
          </h1>
          <p className="mt-3 text-[12px] text-[#9a90a3]">
            Choose your community. Keep good things connected.
          </p>

          <div className="mt-5 border-t border-[#e8e4eb] pt-5">
            <div className="mb-5 flex gap-7 text-[10px]">
              {Object.values(AccountType).map((type) => (
                <button
                  key={type}
                  type="button"
                  aria-pressed={accountType === type}
                  onClick={() =>
                    setValue("accountType", type, {
                      shouldDirty: true,
                      shouldValidate: true,
                    })
                  }
                  className={accountType === type ? "font-semibold text-[#4d3b58]" : "text-[#9a90a3]"}
                >
                  {type === AccountType.Users ? "Education · Selected" : "Workplace · Employee"}
                </button>
              ))}
            </div>

            <form noValidate onSubmit={handleSubmit(onValid)} className="space-y-4">
              {accountType === AccountType.Users ? (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="school" className="mb-1.5 block text-[10px] font-semibold">
                      School / college / university
                    </label>
                    <select
                      {...register("school", {
                        onChange: (event) => {
                          const school = event.target.value;
                          setValue("campus", campusLocations[school] ?? "", {
                            shouldDirty: true,
                            shouldValidate: true,
                          });
                        },
                      })}
                      id="school"
                      defaultValue=""
                      aria-invalid={Boolean(errors.school)}
                      className={`h-10 w-full rounded-[5px] border bg-white px-3 text-[11px] text-[#655b6d] outline-none focus:border-[#73548a] ${
                        errors.school ? "border-red-500" : "border-[#ded8e4]"
                      }`}
                    >
                      <option value="" disabled>
                        Select your college / school
                      </option>
                      {Object.keys(campusLocations).map((school) => (
                        <option key={school} value={school}>
                          {school}
                        </option>
                      ))}
                    </select>
                    {errors.school && (
                      <p role="alert" className="mt-1 text-[10px] text-red-600">
                        {errors.school.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="campus" className="mb-1.5 block text-[10px] font-semibold">
                      Campus / location
                    </label>
                    <input
                      {...register("campus")}
                      id="campus"
                      readOnly
                      placeholder="Select your college / school first"
                      aria-invalid={Boolean(errors.campus)}
                      className={`h-10 w-full rounded-[5px] border bg-[#f8f6f9] px-3 text-[11px] text-[#655b6d] outline-none ${
                        errors.campus ? "border-red-500" : "border-[#ded8e4]"
                      }`}
                    />
                    {errors.campus && (
                      <p role="alert" className="mt-1 text-[10px] text-red-600">
                        {errors.campus.message}
                      </p>
                    )}
                  </div>
                </div>
              ) : (
                <div>
                  <label htmlFor="workplace" className="mb-1.5 block text-[10px] font-semibold">
                    Workplace / organization
                  </label>
                  <input id="workplace" placeholder="Your organization" className="h-10 w-full rounded-[5px] border border-[#ded8e4] px-3 text-[11px] outline-none focus:border-[#73548a]" />
                </div>
              )}

              <p className="!mt-2 text-[9px] text-[#a29aa7]">
                {accountType === AccountType.Users
                  ? "Membership: Student · Education organization"
                  : "Membership: Employee · Workplace organization"}
                <span> | </span>
                {accountType === AccountType.Users ? "Selected" : "Company / office"}
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="register-name" className="mb-1.5 block text-[10px] font-semibold">
                    Full name
                  </label>
                  <input
                    {...register("fullName")}
                    id="register-name"
                    autoComplete="name"
                    placeholder="Salina Shrestha"
                    aria-invalid={Boolean(errors.fullName)}
                    className="h-10 w-full rounded-[5px] border border-[#ded8e4] px-3 text-[11px] outline-none placeholder:text-[#b4adb9] focus:border-[#73548a] aria-invalid:border-red-500"
                  />
                  {errors.fullName && <p role="alert" className="mt-1 text-[10px] text-red-600">{errors.fullName.message}</p>}
                </div>
                <div>
                  <label htmlFor="register-email" className="mb-1.5 block text-[10px] font-semibold">
                    Organization email
                  </label>
                  <input
                    {...register("email")}
                    id="register-email"
                    type="email"
                    autoComplete="email"
                    placeholder="salina@softwarica.edu"
                    aria-invalid={Boolean(errors.email)}
                    className="h-10 w-full rounded-[5px] border border-[#ded8e4] px-3 text-[11px] outline-none placeholder:text-[#b4adb9] focus:border-[#73548a] aria-invalid:border-red-500"
                  />
                  {errors.email && <p role="alert" className="mt-1 text-[10px] text-red-600">{errors.email.message}</p>}
                </div>
              </div>
              <p className="!mt-1 text-[9px] text-[#a29aa7]">
                Verify your organization email to confirm membership before access.
              </p>

              <div className="grid grid-cols-2 gap-4">
                {[
                  {
                    id: "register-password",
                    name: "password" as const,
                    label: "Password",
                    visible: showPassword,
                    setVisible: setShowPassword,
                    placeholder: "••••••••••",
                  },
                  {
                    id: "confirm-password",
                    name: "confirmPassword" as const,
                    label: "Confirm password",
                    visible: showConfirmPassword,
                    setVisible: setShowConfirmPassword,
                    placeholder: "••••••••••",
                  },
                ].map((field) => (
                  <div key={field.id}>
                    <label htmlFor={field.id} className="mb-1.5 block text-[10px] font-semibold">
                      {field.label}
                    </label>
                    <div className={`flex h-10 rounded-[5px] border bg-white ${errors[field.name] ? "border-red-500" : "border-[#ded8e4]"}`}>
                      <input
                        {...register(field.name)}
                        id={field.id}
                        type={field.visible ? "text" : "password"}
                        autoComplete="new-password"
                        placeholder={field.placeholder}
                        aria-invalid={Boolean(errors[field.name])}
                        className="min-w-0 flex-1 px-3 text-[11px] outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => field.setVisible((visible) => !visible)}
                        aria-label={field.visible ? `Hide ${field.label.toLowerCase()}` : `Show ${field.label.toLowerCase()}`}
                        className="px-2 text-[#655b6d]"
                      >
                        <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="h-4 w-4">
                          <path d="M2.5 10s2.7-4 7.5-4 7.5 4 7.5 4-2.7 4-7.5 4-7.5-4-7.5-4Z" stroke="currentColor" strokeWidth="1.2" />
                          <circle cx="10" cy="10" r="2" stroke="currentColor" strokeWidth="1.2" />
                          {field.visible ? null : <path d="m4 16 12-12" stroke="currentColor" strokeWidth="1.4" />}
                        </svg>
                      </button>
                    </div>
                    {errors[field.name] && <p role="alert" className="mt-1 text-[10px] text-red-600">{errors[field.name]?.message}</p>}
                  </div>
                ))}
              </div>

              <p className="!mt-1 text-[9px] text-[#a29aa7]">
                At least 8 characters, a number and a special character.
              </p>

              <label className="flex cursor-pointer items-start gap-2 text-[9px] text-[#716878]">
                <input
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(event) => {
                    setAcceptedTerms(event.target.checked);
                    if (event.target.checked) setTermsError("");
                  }}
                  className="mt-[-1px] h-3.5 w-3.5 accent-[#68447f]"
                />
                <span>I agree to the Terms of Use and Privacy Policy.</span>
              </label>
              {termsError && <p role="alert" className="-mt-2 text-[10px] text-red-600">{termsError}</p>}

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex h-9 w-full items-center justify-center gap-2 rounded-[5px] bg-[#68447f] text-[11px] font-semibold text-white disabled:opacity-60"
              >
                <ArrowRightIcon />
                {isSubmitting ? "Creating account..." : "Create Account"}
              </button>
            </form>

            <p className="mt-3 text-[10px] text-[#8d8496]">
              Already have an account?{" "}
              <Link href="/login" className="font-semibold text-[#68447f]">
                Login →
              </Link>
            </p>
          </div>
        </section>

        <aside className="hidden lg:block">
          <div className="relative h-[275px] overflow-hidden rounded-[5px]">
            <Image
              src={campusImage}
              alt="University campus"
              fill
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
            <p>Education · Student membership</p>
            <p>Workplace · Employee membership</p>
            <p className="mt-4">Administrator permissions are invitation-assigned, never available through public registration.</p>
            <p className="mt-4">Your details stay private. Always.</p>
          </div>

          <div className="mt-7 flex gap-2 border-t border-[#ebe7ed] pt-4">
            <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className="mt-0.5 h-4 w-4 text-[#68447f]">
              <rect x="3" y="3" width="14" height="14" rx="4" stroke="currentColor" strokeWidth="1.2" />
              <path d="m7 10 2 2 4-5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div>
              <p className="text-[9px] font-semibold text-[#4d3b58]">
                Have an admin invitation? Accept invitation →
              </p>
              <p className="mt-1 text-[9px] text-[#9a90a3]">
                Invitation only. Your organization assigns permissions. No public Admin signup.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
