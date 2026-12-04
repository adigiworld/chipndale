"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Baby,
  CheckCircle2,
  ClipboardList,
  FileText,
  Heart,
  Info,
  MapPin,
  ShieldCheck,
  UserRound,
  Users,
} from "lucide-react";

const inputClass =
  "mt-2 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20";

const labelClass = "text-sm font-semibold text-foreground";

export default function ApplyAdmissionPage() {
  const [submitted, setSubmitted] = useState(false);
  const [programme, setProgramme] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Frontend demonstration only.
    // Connect this form to Supabase before accepting real applications.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-5 py-16">
        <div className="w-full max-w-xl rounded-4xl border border-border bg-card p-8 text-center shadow-sm md:p-12">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#E4F1E7]">
            <CheckCircle2 size={42} className="text-primary" />
          </div>

          <h1 className="mt-7 font-heading text-3xl font-extrabold">
            Application Form Completed!
          </h1>

          <p className="mt-4 leading-8 text-muted-foreground">
            This is a demonstration confirmation. Your application has not been
            saved or sent to the school yet. Please connect the form to Supabase
            before accepting real applications.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              onClick={() => {
                setSubmitted(false);
                setProgramme("");
              }}
              className="rounded-full bg-primary px-6 py-3 font-bold text-primary-foreground hover:opacity-90"
            >
              Submit Another Form
            </button>

            <Link
              href="/"
              className="rounded-full border border-border px-6 py-3 font-bold hover:bg-muted"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      {/* HERO */}
      <section className="bg-[#FFFAF1] px-5 py-14 md:py-20">
        <div className="mx-auto max-w-5xl">
          <Link
            href="/admissions"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            <ArrowLeft size={17} />
            Back to Admissions
          </Link>

          <div className="mt-9 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E4F1E7]">
              <ClipboardList size={34} className="text-primary" />
            </div>

            <span className="mt-5 block text-sm font-bold uppercase tracking-widest text-primary">
              Chip & Dale Preschool
            </span>

            <h1 className="mt-3 font-heading text-3xl font-extrabold md:text-5xl">
              Online Admission Application
            </h1>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-muted-foreground">
              We are excited to be part of your child&apos;s learning journey.
              Please complete the application form with accurate information.
            </p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#FFF0D5] px-5 py-2 text-sm font-semibold text-[#936A20]">
              <Heart size={16} />
              Every little step is a big achievement!
            </div>
          </div>
        </div>
      </section>

      {/* FORM */}
      <section className="px-5 py-14 md:py-20">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 flex items-center justify-between gap-4">
            <div>
              <h2 className="font-heading text-xl font-extrabold md:text-2xl">
                Admission Details
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Fields marked with * are required.
              </p>
            </div>

            <span className="rounded-full bg-[#E4F1E7] px-4 py-2 text-xs font-bold text-primary">
              Application Form
            </span>
          </div>

          {/* Admission Apply Form */}
          {/* <AdmissionApplyForm/> */}
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* CHILD DETAILS */}
            <section className="rounded-3xl border border-border bg-card p-6 shadow-sm md:p-8">
              <div className="mb-7 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FCE8E5]">
                  <Baby size={25} className="text-[#E77D79]" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-extrabold">
                    Child&apos;s Information
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Tell us about your little learner.
                  </p>
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div className="md:col-span-2">
                  <label className={labelClass}>Child&apos;s Full Name *</label>
                  <input
                    name="child_name"
                    required
                    maxLength={100}
                    placeholder="Enter child's full name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Date of Birth *</label>
                  <input
                    name="date_of_birth"
                    type="date"
                    required
                    // max={new Date().toISOString().split("T")[0]}
                    min="2020-12-05"
                    max="2024-12-04"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Gender</label>
                  <select name="gender" className={inputClass} defaultValue="">
                    <option value="">Select gender</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                    <option value="prefer_not_to_say">Prefer not to say</option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Nationality</label>
                  <input
                    name="nationality"
                    placeholder="Enter nationality"
                    className={inputClass}
                    defaultValue="Indian"
                  />
                </div>

                <div>
                  <label className={labelClass}>Applying for Programme *</label>
                  <select
                    name="programme"
                    required
                    value={programme}
                    onChange={(event) => setProgramme(event.target.value)}
                    className={inputClass}
                  >
                    <option value="">Choose a programme</option>
                    <option value="Playgroup">Playgroup</option>
                    <option value="Nursery">Nursery</option>
                    <option value="LKG">LKG</option>
                    <option value="UKG">UKG</option>
                  </select>
                </div>
              </div>
            </section>

            {/* PARENT DETAILS */}
            <section className="rounded-3xl border border-border bg-card p-6 shadow-sm md:p-8">
              <div className="mb-7 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E4F3F8]">
                  <Users size={25} className="text-[#55A8C5]" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-extrabold">
                    Parent / Guardian Information
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Primary contact information.
                  </p>
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className={labelClass}>Father&apos;s Name</label>
                  <input
                    name="father_name"
                    maxLength={100}
                    placeholder="Father's full name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Mother&apos;s Name</label>
                  <input
                    name="mother_name"
                    maxLength={100}
                    placeholder="Mother's full name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Primary Guardian&apos;s Name *
                  </label>
                  <input
                    name="guardian_name"
                    required
                    maxLength={100}
                    placeholder="Enter guardian's name"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>
                    Relationship with Child *
                  </label>
                  <select
                    name="relationship"
                    required
                    defaultValue=""
                    className={inputClass}
                  >
                    <option value="">Select relationship</option>
                    <option value="Father">Father</option>
                    <option value="Mother">Mother</option>
                    <option value="Guardian">Legal Guardian</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Mobile Number *</label>
                  <input
                    name="phone"
                    type="tel"
                    required
                    pattern="[0-9+\-\s()]{10,18}"
                    maxLength={18}
                    placeholder="Enter contact number"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Alternate Mobile Number</label>
                  <input
                    name="alternate_phone"
                    type="tel"
                    pattern="[0-9+\-\s()]{10,18}"
                    maxLength={18}
                    placeholder="Optional contact number"
                    className={inputClass}
                  />
                </div>

                <div className="md:col-span-2">
                  <label className={labelClass}>Email Address *</label>
                  <input
                    name="email"
                    type="email"
                    required
                    maxLength={254}
                    placeholder="example@email.com"
                    className={inputClass}
                  />
                </div>
              </div>
            </section>

            {/* ADDRESS */}
            <section className="rounded-3xl border border-border bg-card p-6 shadow-sm md:p-8">
              <div className="mb-7 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FFF0D5]">
                  <MapPin size={25} className="text-[#D99A28]" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-extrabold">
                    Residential Address
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Where does your family live?
                  </p>
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div className="md:col-span-2">
                  <label className={labelClass}>Full Address *</label>
                  <textarea
                    name="address"
                    required
                    maxLength={500}
                    rows={3}
                    placeholder="House number, street, locality"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>City *</label>
                  <input
                    name="city"
                    required
                    defaultValue="New Delhi"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>State *</label>
                  <input
                    name="state"
                    required
                    defaultValue="Delhi"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>PIN Code *</label>
                  <input
                    name="pincode"
                    required
                    pattern="[0-9]{6}"
                    maxLength={6}
                    inputMode="numeric"
                    placeholder="6-digit PIN code"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Country</label>
                  <input
                    name="country"
                    defaultValue="India"
                    className={inputClass}
                  />
                </div>
              </div>
            </section>

            {/* PREVIOUS SCHOOL */}
            <section className="rounded-3xl border border-border bg-card p-6 shadow-sm md:p-8">
              <div className="mb-7 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EEE8FA]">
                  <UserRound size={25} className="text-[#9276C7]" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-extrabold">
                    Previous School Details
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Optional information about earlier schooling.
                  </p>
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div className="md:col-span-2">
                  <label className={labelClass}>Previous School Name</label>
                  <input
                    name="previous_school"
                    placeholder="Enter previous school name, if applicable"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Previous Class</label>
                  <input
                    name="previous_class"
                    placeholder="Enter previous class"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Previous School Location</label>
                  <input
                    name="previous_school_location"
                    placeholder="Enter school location"
                    className={inputClass}
                  />
                </div>
              </div>
            </section>

            {/* DOCUMENT CHECKLIST */}
            <section className="rounded-3xl border border-border bg-card p-6 shadow-sm md:p-8">
              <div className="mb-5 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E4F1E7]">
                  <FileText size={25} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-extrabold">
                    Required Documents
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Keep these documents ready for verification.
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-muted/60 p-5">
                <ul className="space-y-3 text-sm text-muted-foreground">
                  {[
                    "Child's birth certificate",
                    "Recent passport-size photographs",
                    "Parent/guardian identification",
                    "Residential address proof",
                    "Previous school records, if applicable",
                  ].map((document) => (
                    <li key={document} className="flex gap-3">
                      <CheckCircle2
                        size={18}
                        className="shrink-0 text-primary"
                      />
                      {document}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 flex gap-3 rounded-xl border border-[#F9C74F]/50 bg-[#FFF9E9] p-4 text-sm text-[#85651E]">
                <Info size={19} className="shrink-0" />
                <p>
                  Documents are not uploaded in this version. Please bring the
                  required documents when visiting the school.
                </p>
              </div>
            </section>

            {/* ADDITIONAL INFORMATION */}
            <section className="rounded-3xl border border-border bg-card p-6 shadow-sm md:p-8">
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FCE8E5]">
                  <Heart size={25} className="text-[#E77D79]" />
                </div>
                <div>
                  <h3 className="font-heading text-xl font-extrabold">
                    Additional Information
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Anything else you would like us to know?
                  </p>
                </div>
              </div>

              <label className={labelClass}>
                Message / Special Requirements
              </label>
              <textarea
                name="message"
                rows={4}
                maxLength={1000}
                placeholder="Write any additional information here..."
                className={inputClass}
              />
            </section>

            {/* CONSENT */}
            <section className="rounded-3xl border border-border bg-card p-6 shadow-sm md:p-8">
              <div className="flex gap-4">
                <ShieldCheck size={28} className="shrink-0 text-primary" />
                <div>
                  <h3 className="font-heading text-lg font-extrabold">
                    Parent / Guardian Declaration
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">
                    I confirm that the information provided in this application
                    is accurate to the best of my knowledge. I understand that
                    submitting this application is an enquiry and does not
                    guarantee admission.
                  </p>
                </div>
              </div>

              <label className="mt-6 flex cursor-pointer items-start gap-3 rounded-xl bg-[#E4F1E7] p-4">
                <input
                  type="checkbox"
                  name="consent"
                  required
                  className="mt-1 h-4 w-4 accent-[#5B9A72]"
                />
                <span className="text-sm font-semibold leading-6 text-[#477D5A]">
                  I agree to the declaration above and consent to being
                  contacted by Chip & Dale Preschool regarding this admission
                  enquiry. *
                </span>
              </label>
            </section>

            {/* SUBMIT */}
            <div className="rounded-3xl bg-[#E4F1E7] p-6 text-center md:p-8">
              <h3 className="font-heading text-xl font-extrabold text-[#354B3C]">
                Ready to Submit Your Application?
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#477D5A]">
                Please review all the details before submitting your
                application.
              </p>

              <button
                type="submit"
                className="mt-7 inline-flex w-full items-center justify-center gap-3 rounded-full bg-primary px-8 py-4 font-bold text-primary-foreground shadow-md transition hover:opacity-90 sm:w-auto"
              >
                Submit Application
                <ArrowRight size={19} />
              </button>

              <p className="mt-4 text-xs text-muted-foreground">
                Your information should be handled securely and only used for
                admission-related purposes.
              </p>
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}
