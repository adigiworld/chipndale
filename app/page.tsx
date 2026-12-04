import Link from "next/link";
import {
  ArrowRight,
  Baby,
  BookOpen,
  Heart,
  Palette,
  ShieldCheck,
  Sparkles,
  Users,
  MapPin,
  Phone,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

import type { LucideIcon } from "lucide-react";

// Types
type Programme = {
  title: string;
  age: string;
  description: string;
  icon: LucideIcon;
  color: string;
};

type Feature = {
  title: string;
  description: string;
  icon: LucideIcon;
};

type Activity = {
  title: string;
  emoji: string;
  color: string;
};

// Data
const programmes: Programme[] = [
  {
    title: "Play Group",
    age: "1.5 - 2.5 Years",
    description:
      "A joyful introduction to learning through play, music and exploration.",
    icon: Baby,
    color: "bg-accent",
  },
  {
    title: "Nursery",
    age: "2.5 - 3.5 Years",
    description:
      "Developing language, creativity and social skills through activities.",
    icon: Palette,
    color: "bg-secondary",
  },
  {
    title: "Kindergarten",
    age: "3.5 – 5.5 Years",
    description:
      "Building confidence and school readiness through engaging experiences.",
    icon: BookOpen,
    color: "bg-primary/10",
  },
];

const features: Feature[] = [
  {
    title: "Learning with Love",
    description:
      "A caring environment where every child feels welcomed and valued.",
    icon: Heart,
  },
  {
    title: "Safe Environment",
    description:
      "A child-friendly atmosphere with a focus on care and wellbeing.",
    icon: ShieldCheck,
  },
  {
    title: "Creative Activities",
    description: "Art, music, storytelling and hands-on learning experiences.",
    icon: Palette,
  },
  {
    title: "Individual Attention",
    description:
      "Encouraging every child's curiosity, interests and development.",
    icon: Users,
  },
];

const activities: Activity[] = [
  { title: "Art & Craft", emoji: "🎨", color: "bg-accent" },
  { title: "Music & Dance", emoji: "🎵", color: "bg-secondary" },
  { title: "Story Time", emoji: "📚", color: "bg-primary/10" },
  { title: "Fun & Games", emoji: "🧩", color: "bg-muted" },
];

// Reusable section heading
type SectionHeadingProps = {
  badge: string;
  title: React.ReactNode;
  description: string;
};

function SectionHeading({ badge, title, description }: SectionHeadingProps) {
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      <Badge variant="secondary" className="rounded-full px-4 py-2">
        {badge}
      </Badge>

      <h2 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl">
        {title}
      </h2>

      <p className="mt-5 leading-7 text-muted-foreground">{description}</p>
    </div>
  );
}

// Homepage
export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      {/* HERO */}
      <section className="container mx-auto grid items-center gap-14 px-5 py-20 lg:grid-cols-2 lg:py-28">
        <div>
          <Badge variant="secondary" className="mb-6 rounded-full px-4 py-2">
            <Sparkles className="mr-2 size-4" />
            Where Little Minds Grow Big
          </Badge>

          <h2 className="text-5xl font-extrabold leading-[1.12] tracking-tight sm:text-6xl lg:text-7xl">
            Little Steps,
            <span className="block text-primary">Big Dreams!</span>
          </h2>

          <p className="mt-7 max-w-lg text-lg leading-8 text-muted-foreground">
            Welcome to Chip & Dale Preschool! A happy place where little
            learners explore, discover, create and grow with confidence.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Button size="lg" className="rounded-full px-7">
              <Link href="/admissions" className="flex align-middle">
                Enquire for Admission
                <ArrowRight className="ml-2 size-5" />
              </Link>
            </Button>

            <Button size="lg" variant="outline" className="rounded-full px-7">
              <Link href="#about">Explore Our School</Link>
            </Button>
          </div>

          <div className="mt-10 flex flex-wrap gap-6 text-sm font-semibold text-muted-foreground">
            <span>✓ Play-based Learning</span>
            <span>✓ Caring Environment</span>
          </div>
        </div>

        {/* HERO ILLUSTRATION */}
        <div className="relative">
          <div className="absolute -right-8 -top-8 size-36 rounded-full bg-secondary blur-3xl" />
          <div className="absolute -bottom-8 -left-8 size-36 rounded-full bg-accent blur-3xl" />

          <div className="relative flex min-h-107.5 items-center justify-center overflow-hidden rounded-[2.5rem] bg-primary/10 p-8">
            <span className="absolute left-10 top-10 text-5xl">☀️</span>
            <span className="absolute right-10 top-12 text-4xl">⭐</span>
            <span className="absolute bottom-10 left-12 text-4xl">🌼</span>
            <span className="absolute bottom-10 right-12 text-4xl">🦋</span>

            <div className="text-center">
              <div className="mb-5 text-9xl sm:text-[12rem]">🐿️</div>

              <div className="rounded-3xl bg-card p-6 shadow-lg">
                <h3 className="text-2xl font-extrabold text-primary">
                  Learn. Play. Grow.
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Every day is a new adventure!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="bg-primary py-8 text-primary-foreground">
        <div className="container mx-auto flex flex-wrap justify-center gap-8 px-5 text-center font-bold sm:justify-between">
          <span>🌈 Happy Learning</span>
          <span>🧸 Caring Teachers</span>
          <span>🎨 Creative Minds</span>
          <span>🌱 Growing Together</span>
        </div>
      </section>

      {/* ABOUT */}
      <section
        id="about"
        className="container mx-auto grid items-center gap-14 px-5 py-24 lg:grid-cols-2"
      >
        <div className="grid grid-cols-2 gap-4">
          <div className="flex min-h-52 items-center justify-center rounded-4xl bg-accent text-8xl">
            🧸
          </div>
          <div className="mt-10 flex min-h-52 items-center justify-center rounded-4xl bg-secondary text-8xl">
            🎨
          </div>
          <div className="-mt-10 flex min-h-52 items-center justify-center rounded-4xl bg-muted text-8xl">
            📖
          </div>
          <div className="flex min-h-52 items-center justify-center rounded-4xl bg-primary/10 text-8xl">
            🌱
          </div>
        </div>

        <div>
          <Badge variant="secondary" className="rounded-full px-4 py-2">
            About Chip & Dale
          </Badge>

          <h2 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl">
            A Wonderful Place for
            <span className="block text-primary">Little Explorers</span>
          </h2>

          <p className="mt-6 leading-8 text-muted-foreground">
            At Chip & Dale Preschool, we believe that early childhood is a
            special time filled with curiosity, imagination and discovery. We
            create a warm environment where children learn through meaningful
            experiences.
          </p>

          <p className="mt-4 leading-8 text-muted-foreground">
            Through play, stories, creative activities and interaction, we
            encourage children to develop confidence, communication and a love
            for learning.
          </p>

          <Button className="mt-8 rounded-full">
            <Link href="/about" className="flex align-middle">
              Discover More
              <ArrowRight className="ml-2 size-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* PROGRAMMES */}
      <section id="programmes" className="bg-card py-24">
        <div className="container mx-auto px-5">
          <SectionHeading
            badge="Our Programmes"
            title={
              <>
                Learning for Every{" "}
                <span className="text-primary">Little Age</span>
              </>
            }
            description="Age-appropriate learning experiences designed to support each stage of your child's early development."
          />

          <div className="grid gap-7 md:grid-cols-3">
            {programmes.map((item) => {
              const Icon = item.icon;

              return (
                <Card
                  key={item.title}
                  className="group rounded-4xl border-0 shadow-md transition hover:-translate-y-2 hover:shadow-xl"
                >
                  <CardContent className="p-8">
                    <div
                      className={`mb-7 flex size-20 items-center justify-center rounded-3xl ${item.color}`}
                    >
                      <Icon className="size-10 text-primary" />
                    </div>

                    <p className="text-sm font-bold text-primary">{item.age}</p>

                    <h3 className="mt-2 text-2xl font-extrabold">
                      {item.title}
                    </h3>

                    <p className="mt-4 leading-7 text-muted-foreground">
                      {item.description}
                    </p>

                    <Link
                      href="/programmes"
                      className="mt-7 inline-flex items-center font-bold text-primary"
                    >
                      Learn More
                      <ArrowRight className="ml-2 size-4" />
                    </Link>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section id="why-us" className="container mx-auto px-5 py-24">
        <SectionHeading
          badge="Why Chip & Dale?"
          title={
            <>
              Growing Together, <span className="text-primary">Every Day</span>
            </>
          }
          description="A positive preschool experience built around care, curiosity and creativity."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <Card
                key={feature.title}
                className="rounded-4xl border-0 shadow-sm"
              >
                <CardContent className="p-7">
                  <div className="mb-5 flex size-14 items-center justify-center rounded-2xl bg-primary/10">
                    <Icon className="size-7 text-primary" />
                  </div>

                  <h3 className="text-xl font-extrabold">{feature.title}</h3>

                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* ACTIVITIES */}
      <section id="activities" className="bg-secondary/50 py-24">
        <div className="container mx-auto px-5">
          <SectionHeading
            badge="Fun Activities"
            title={
              <>
                Little Hands,{" "}
                <span className="text-primary">Big Creativity!</span>
              </>
            }
            description="Every activity is an opportunity to discover something new."
          />

          <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
            {activities.map((item) => (
              <div
                key={item.title}
                className={`${item.color} rounded-4xl p-8 text-center transition hover:-translate-y-2`}
              >
                <div className="mb-5 text-6xl">{item.emoji}</div>
                <h3 className="text-lg font-extrabold">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ADMISSION CTA */}
      <section className="container mx-auto px-5 py-24">
        <div className="rounded-[3rem] bg-primary px-7 py-16 text-center text-primary-foreground sm:px-16">
          <div className="mb-5 text-5xl">🎒</div>

          <h2 className="text-4xl font-extrabold sm:text-5xl">
            Give Your Child a Happy Start!
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 opacity-90">
            Take the first step towards a joyful learning journey. Contact us to
            learn more about admissions.
          </p>

          <Button
            size="lg"
            variant="secondary"
            className="mt-9 rounded-full px-8"
          >
            <Link href="/admissions" className="flex align-middle">
              Enquire Now
              <ArrowRight className="ml-2 size-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-card py-20">
        <div className="container mx-auto grid gap-12 px-5 lg:grid-cols-2">
          <div>
            <Badge variant="secondary" className="rounded-full px-4 py-2">
              Get in Touch
            </Badge>

            <h2 className="mt-5 text-4xl font-extrabold">
              Let&apos;s Begin Your Child&apos;s{" "}
              <span className="text-primary">Journey!</span>
            </h2>

            <p className="mt-5 leading-7 text-muted-foreground">
              Have questions about our programmes or admissions? We would love
              to hear from you.
            </p>

            <div className="mt-8 space-y-6">
              <div className="flex gap-4">
                <div className="rounded-xl bg-primary/10 p-3">
                  <MapPin className="text-primary" />
                </div>

                <div>
                  <h3 className="font-bold">Our Location</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Okhla, Batla House, New Delhi, India
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="rounded-xl bg-secondary p-3">
                  <Phone className="text-primary" />
                </div>

                <div>
                  <h3 className="font-bold">Call Us</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Add your preschool contact number
                  </p>
                </div>
              </div>
            </div>
          </div>

          <Card className="rounded-4xl border-0 bg-background shadow-sm">
            <CardContent className="p-8 sm:p-10">
              <div className="mb-5 text-4xl">💌</div>

              <h3 className="text-2xl font-extrabold">Have a Question?</h3>

              <p className="mt-3 leading-7 text-muted-foreground">
                Send us an enquiry and our team will get in touch with you.
              </p>

              <Button className="mt-8 w-full rounded-full py-6">
                <Link href="/admissions" className="flex align-middle">
                  Submit Admission Enquiry
                  <ArrowRight className="ml-2 size-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
