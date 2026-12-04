import Link from "next/link";
import {
  ArrowRight,
  Baby,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  FileText,
  Heart,
  MessageCircle,
  Phone,
  School,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

const programmes = [
  {
    name: "Playgroup",
    age: "2–3 Years",
    description:
      "A gentle introduction to school through play, exploration and social interaction.",
    color: "bg-[#FCE8E5]",
    iconColor: "text-[#E77D79]",
    icon: Baby,
  },
  {
    name: "Nursery",
    age: "3–4 Years",
    description:
      "Building communication, creativity and early learning skills through activities.",
    color: "bg-[#E4F1E7]",
    iconColor: "text-[#5B9A72]",
    icon: School,
  },
  {
    name: "LKG",
    age: "4–5 Years",
    description:
      "Developing early literacy, numeracy and confidence through structured play.",
    color: "bg-[#FFF0D5]",
    iconColor: "text-[#D99A28]",
    icon: Sparkles,
  },
  {
    name: "UKG",
    age: "5–6 Years",
    description:
      "Preparing children for primary school with foundational academic skills.",
    color: "bg-[#E4F3F8]",
    iconColor: "text-[#55A8C5]",
    icon: ClipboardList,
  },
];

const admissionSteps = [
  {
    number: "01",
    title: "Enquiry",
    description: "Contact us by phone, WhatsApp or the admission enquiry form.",
    icon: MessageCircle,
  },
  {
    number: "02",
    title: "School Visit",
    description: "Visit our school, explore the classrooms and meet our team.",
    icon: School,
  },
  {
    number: "03",
    title: "Application",
    description:
      "Complete the admission application and provide the required documents.",
    icon: FileText,
  },
  {
    number: "04",
    title: "Confirmation",
    description:
      "Our team will guide you through the next steps and admission confirmation.",
    icon: CheckCircle2,
  },
];

const documents = [
  "Child's birth certificate",
  "Recent passport-size photographs of the child",
  "Parent or guardian identification",
  "Address proof",
  "Previous school records, if applicable",
];

const benefits = [
  "Play-based learning environment",
  "Age-appropriate learning activities",
  "Focus on social and emotional development",
  "Creative and interactive classroom experiences",
  "Regular communication with parents",
  "A welcoming and caring school environment",
];

export default function AdmissionsPage() {
  return (
    <main className="overflow-hidden bg-background text-foreground">
      {/* HERO */}
      <section className="relative bg-[#FFFAF1] px-5 py-20 md:py-28">
        <div className="absolute -left-16 top-10 h-48 w-48 rounded-full bg-[#F9C74F]/20 blur-3xl" />
        <div className="absolute -right-16 bottom-0 h-56 w-56 rounded-full bg-[#90D5EC]/20 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#E4F1E7] px-4 py-2 text-sm font-bold text-[#477D5A]">
              <Sparkles size={16} />A wonderful beginning starts here
            </span>

            <h1 className="mt-6 font-heading text-4xl font-extrabold leading-tight text-[#354B3C] md:text-6xl">
              Admissions Are
              <span className="block text-[#5B9A72]">Open!</span>
              <span className="mt-2 block text-2xl font-bold text-[#E77D79] md:text-3xl">
                Let&apos;s make little dreams big.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground md:text-lg">
              Give your child a happy and meaningful start to their learning
              journey at Chip & Dale Preschool. Explore our programmes and take
              the first step towards admission.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/admissions/apply"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 font-bold text-primary-foreground shadow-md transition hover:opacity-90"
              >
                Apply for Admission
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#5B9A72] px-7 py-3.5 font-bold text-[#477D5A] transition hover:bg-[#E4F1E7]"
              >
                Contact Us
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-5 text-sm font-medium text-muted-foreground">
              <span className="flex items-center gap-2">
                <Heart size={17} className="text-[#E77D79]" />
                Learning with love
              </span>
              <span className="flex items-center gap-2">
                <ShieldCheck size={17} className="text-primary" />
                Child-focused environment
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="rounded-[2.5rem] bg-[#F9C74F] p-4 shadow-xl">
              <div className="flex aspect-5/4 flex-col items-center justify-center rounded-[2rem] bg-[#FFF9EF] p-8 text-center">
                <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#E4F1E7]">
                  <Baby size={54} className="text-[#5B9A72]" />
                </div>
                <h2 className="mt-6 font-heading text-3xl font-extrabold text-[#354B3C]">
                  Happy Learning!
                </h2>
                <p className="mt-3 max-w-xs text-muted-foreground">
                  Every little step is a big achievement.
                </p>
                <div className="mt-6 flex gap-3">
                  <span className="h-4 w-4 rounded-full bg-[#F28482]" />
                  <span className="h-4 w-4 rounded-full bg-[#90D5EC]" />
                  <span className="h-4 w-4 rounded-full bg-[#B8A1E3]" />
                  <span className="h-4 w-4 rounded-full bg-[#5B9A72]" />
                </div>
              </div>
            </div>
            <div className="absolute -right-4 -top-5 rounded-2xl bg-white p-4 shadow-lg">
              <Sparkles className="text-[#F9C74F]" size={30} />
            </div>
            <div className="absolute -bottom-5 -left-4 rounded-2xl bg-white p-4 shadow-lg">
              <Heart className="text-[#F28482]" size={30} />
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <span className="font-bold uppercase tracking-widest text-primary">
            Welcome to Chip & Dale
          </span>
          <h2 className="mt-4 font-heading text-3xl font-extrabold md:text-4xl">
            Your Child&apos;s Learning Journey Begins Here
          </h2>
          <p className="mt-5 text-base leading-8 text-muted-foreground">
            Choosing the right preschool is an important decision. We aim to
            provide a warm and engaging environment where children can explore
            their interests, develop new skills and enjoy learning every day.
          </p>
        </div>
      </section>

      {/* PROGRAMMES */}
      <section className="bg-[#F4F0E7] px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="font-bold uppercase tracking-widest text-primary">
              Our Programmes
            </span>
            <h2 className="mt-4 font-heading text-3xl font-extrabold md:text-4xl">
              Find the Right Programme
            </h2>
            <p className="mt-4 text-muted-foreground">
              Age groups below are indicative. Please confirm placement with our
              admission team.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {programmes.map((programme) => {
              const Icon = programme.icon;

              return (
                <Card
                  key={programme.name}
                  className="rounded-3xl border-0 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <CardContent className="p-7">
                    <div
                      className={`flex h-16 w-16 items-center justify-center rounded-2xl ${programme.color}`}
                    >
                      <Icon size={32} className={programme.iconColor} />
                    </div>
                    <h3 className="mt-6 font-heading text-2xl font-extrabold">
                      {programme.name}
                    </h3>
                    <p className="mt-2 font-bold text-primary">
                      {programme.age}
                    </p>
                    <p className="mt-4 text-sm leading-7 text-muted-foreground">
                      {programme.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* ADMISSION PROCESS */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <span className="font-bold uppercase tracking-widest text-primary">
              Simple & Easy
            </span>
            <h2 className="mt-4 font-heading text-3xl font-extrabold md:text-4xl">
              Our Admission Process
            </h2>
            <p className="mt-4 text-muted-foreground">
              Four simple steps to begin your child&apos;s journey.
            </p>
          </div>

          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {admissionSteps.map((step) => {
              const Icon = step.icon;

              return (
                <div key={step.number} className="relative text-center">
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#E4F1E7] text-primary">
                    <Icon size={34} />
                  </div>
                  <span className="mt-5 block text-sm font-extrabold text-[#E77D79]">
                    STEP {step.number}
                  </span>
                  <h3 className="mt-2 font-heading text-xl font-extrabold">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* DOCUMENTS */}
      <section className="bg-[#EAF4ED] px-5 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="font-bold uppercase tracking-widest text-primary">
              Be Prepared
            </span>
            <h2 className="mt-4 font-heading text-3xl font-extrabold md:text-4xl">
              Documents Required for Admission
            </h2>
            <p className="mt-4 leading-8 text-muted-foreground">
              Please keep the following documents ready when completing the
              admission process. Our team will confirm the final requirements.
            </p>

            <ul className="mt-8 space-y-4">
              {documents.map((document) => (
                <li
                  key={document}
                  className="flex items-start gap-3 text-sm font-medium"
                >
                  <CheckCircle2
                    size={20}
                    className="mt-0.5 shrink-0 text-primary"
                  />
                  {document}
                </li>
              ))}
            </ul>
          </div>

          <Card className="rounded-4xl border-0 bg-white shadow-sm">
            <CardContent className="p-8 md:p-10">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF0D5]">
                <FileText size={32} className="text-[#D99A28]" />
              </div>
              <h3 className="mt-6 font-heading text-2xl font-extrabold">
                Ready to Apply?
              </h3>
              <p className="mt-4 leading-7 text-muted-foreground">
                Start your child&apos;s admission enquiry online. Our admission
                team can guide you through the next steps.
              </p>
              <Link
                href="/admissions/apply"
                className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 font-bold text-primary-foreground transition hover:opacity-90"
              >
                Start Application
                <ArrowRight size={18} />
              </Link>
              <p className="mt-4 text-center text-xs text-muted-foreground">
                Submitting an enquiry does not guarantee admission.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <span className="font-bold uppercase tracking-widest text-primary">
              The Chip & Dale Experience
            </span>
            <h2 className="mt-4 font-heading text-3xl font-extrabold md:text-4xl">
              A Place to Learn, Play & Grow
            </h2>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit) => (
              <div
                key={benefit}
                className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5"
              >
                <CheckCircle2 className="shrink-0 text-primary" size={22} />
                <p className="text-sm font-semibold">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="px-5 pb-20">
        <div className="mx-auto max-w-7xl rounded-[2.5rem] bg-[#5B9A72] px-7 py-14 text-center text-white md:px-16">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/20">
            <Heart size={32} />
          </div>
          <h2 className="mt-6 font-heading text-3xl font-extrabold md:text-4xl">
            Let&apos;s Begin This Beautiful Journey!
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-8 text-white/90">
            Have questions about admissions, programmes or school visits? We
            would love to hear from you.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 font-bold text-[#477D5A] transition hover:bg-[#FFF0D5]"
            >
              Contact Our Team
              <ArrowRight size={18} />
            </Link>
            <a
              href="tel:+919720679868"
              className="inline-flex items-center gap-2 rounded-full border border-white/70 px-7 py-3.5 font-bold text-white transition hover:bg-white/10"
            >
              <Phone size={18} />
              Call Us
            </a>
          </div>

          <div className="mt-10 flex flex-col items-center justify-center gap-2 text-sm text-white/90">
            <div className="flex items-center gap-2">
              <Users size={17} />
              Chip & Dale Preschool
            </div>
            <div className="flex items-center gap-2">
              <CalendarDays size={17} />
              Contact us for current admission dates
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
