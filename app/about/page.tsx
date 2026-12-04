import Link from "next/link";
import {
  ArrowRight,
  Heart,
  Lightbulb,
  Palette,
  ShieldCheck,
  Smile,
  Star,
  Users,
  BookOpen,
  Music,
  Puzzle,
  Sparkles,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const values = [
  {
    icon: Heart,
    title: "Learning with Love",
    description:
      "We believe children learn best when they feel loved, respected, supported, and encouraged.",
    color: "bg-[#FCE8E5] text-[#E87979]",
  },
  {
    icon: Lightbulb,
    title: "Curiosity & Creativity",
    description:
      "We encourage children to ask questions, explore ideas, and discover the world around them.",
    color: "bg-[#FFF0D5] text-[#D69B22]",
  },
  {
    icon: ShieldCheck,
    title: "Safe Environment",
    description:
      "We aim to create a welcoming and supportive environment where children can learn with confidence.",
    color: "bg-[#E5F2E8] text-primary",
  },
  {
    icon: Users,
    title: "Growing Together",
    description:
      "We value strong relationships between children, teachers, and parents throughout the learning journey.",
    color: "bg-[#E5F2FA] text-[#4A9AC5]",
  },
];

const learningAreas = [
  {
    icon: BookOpen,
    title: "Early Learning",
    description:
      "Building foundational language, literacy, and numeracy skills.",
    color: "bg-[#E5F2E8]",
  },
  {
    icon: Palette,
    title: "Art & Creativity",
    description: "Exploring colours, crafts, drawing, and creative expression.",
    color: "bg-[#FCE8E5]",
  },
  {
    icon: Music,
    title: "Music & Movement",
    description: "Learning through songs, rhythm, dance, and movement.",
    color: "bg-[#FFF0D5]",
  },
  {
    icon: Puzzle,
    title: "Play & Discovery",
    description: "Developing problem-solving and social skills through play.",
    color: "bg-[#EDE7F8]",
  },
];

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative bg-[#FFFAF1] px-4 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#FCE8E5] px-4 py-2 text-sm font-semibold text-[#C76B6B]">
              <Sparkles className="size-4" />
              Welcome to Chip & Dale Preschool
            </div>

            <h1 className="font-heading text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Little Steps,
              <span className="block text-primary">Big Dreams!</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
              Every child has a unique spark. At Chip & Dale Preschool, we aim
              to nurture that spark through joyful learning, creative
              exploration, and meaningful experiences.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button size="lg" className="rounded-full px-7">
                <Link href="/admissions" className="flex align-middle">
                  Explore Admissions
                  <ArrowRight className="ml-2 size-4" />
                </Link>
              </Button>

              <Button size="lg" variant="outline" className="rounded-full px-7">
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-5 -top-5 size-24 rounded-full bg-[#F9C74F]/40 blur-2xl" />
            <div className="absolute -bottom-5 -right-5 size-28 rounded-full bg-[#90D5EC]/50 blur-2xl" />

            <div className="relative flex aspect-[5/4] items-center justify-center overflow-hidden rounded-[2rem] border-8 border-white bg-[#E5F2E8] shadow-xl">
              <div className="text-center">
                <div className="text-8xl">🎨</div>
                <p className="mt-4 font-heading text-2xl font-bold text-primary">
                  Learn • Play • Grow
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  A happy place for little learners
                </p>
              </div>
            </div>

            <div className="absolute -bottom-5 left-5 rounded-2xl bg-white p-4 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-[#FFF0D5] p-3 text-2xl">⭐</div>
                <div>
                  <p className="font-bold">Every Child Matters</p>
                  <p className="text-xs text-muted-foreground">
                    Every day is a new discovery
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="px-4 py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div className="relative flex min-h-[340px] items-center justify-center rounded-[2rem] bg-[#FFF0D5] p-10">
            <div className="text-center">
              <div className="text-8xl">🌈</div>
              <h2 className="mt-5 font-heading text-3xl font-bold">
                A World of Possibilities
              </h2>
              <p className="mt-3 text-muted-foreground">
                Where little minds explore and imagination grows.
              </p>
            </div>
            <Star className="absolute right-10 top-10 size-8 fill-[#F9C74F] text-[#F9C74F]" />
            <Sparkles className="absolute bottom-10 left-10 size-8 text-[#E87979]" />
          </div>

          <div>
            <span className="font-semibold text-primary">OUR STORY</span>
            <h2 className="mt-3 font-heading text-3xl font-bold sm:text-4xl">
              A Happy Beginning for Every Little Learner
            </h2>

            <p className="mt-6 leading-8 text-muted-foreground">
              Childhood is a special time filled with curiosity, imagination,
              and endless possibilities. Chip & Dale Preschool aims to make
              these early years meaningful through a nurturing and engaging
              learning environment.
            </p>

            <p className="mt-4 leading-8 text-muted-foreground">
              We believe preschool should be more than preparation for school.
              It should help children build confidence, develop friendships,
              express themselves, and discover their individual strengths.
            </p>

            <p className="mt-4 leading-8 text-muted-foreground">
              Our approach brings together playful activities, foundational
              learning, creativity, and positive interactions to support
              children's overall development.
            </p>
          </div>
        </div>
      </section>

      {/* Mission and Vision */}
      <section className="bg-secondary/50 px-4 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="font-semibold text-primary">WHAT GUIDES US</span>
            <h2 className="mt-3 font-heading text-3xl font-bold sm:text-4xl">
              Our Mission & Vision
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card className="rounded-3xl border-0 bg-white shadow-sm">
              <CardContent className="p-8 sm:p-10">
                <div className="mb-5 flex size-14 items-center justify-center rounded-2xl bg-[#FCE8E5] text-3xl">
                  🎯
                </div>
                <h3 className="font-heading text-2xl font-bold">Our Mission</h3>
                <p className="mt-4 leading-8 text-muted-foreground">
                  To provide a caring, engaging, and inclusive early learning
                  environment where children can develop confidence, creativity,
                  curiosity, and essential life skills through meaningful
                  experiences.
                </p>
              </CardContent>
            </Card>

            <Card className="rounded-3xl border-0 bg-white shadow-sm">
              <CardContent className="p-8 sm:p-10">
                <div className="mb-5 flex size-14 items-center justify-center rounded-2xl bg-[#E5F2E8] text-3xl">
                  🌟
                </div>
                <h3 className="font-heading text-2xl font-bold">Our Vision</h3>
                <p className="mt-4 leading-8 text-muted-foreground">
                  To help every child become a confident, compassionate,
                  independent, and lifelong learner who is excited to explore
                  the world and embrace new opportunities.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="px-4 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="font-semibold text-primary">OUR CORE VALUES</span>
            <h2 className="mt-3 font-heading text-3xl font-bold sm:text-4xl">
              What Makes Our Approach Special?
            </h2>
            <p className="mt-4 text-muted-foreground">
              The principles that shape our learning environment and guide our
              everyday interactions.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <Card
                  key={value.title}
                  className="rounded-3xl border-border/60 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <CardContent className="p-7">
                    <div
                      className={`mb-5 flex size-14 items-center justify-center rounded-2xl ${value.color}`}
                    >
                      <Icon className="size-7" />
                    </div>

                    <h3 className="font-heading text-xl font-bold">
                      {value.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Learning Areas */}
      <section className="bg-[#FFFAF1] px-4 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="font-semibold text-primary">
              OUR LEARNING APPROACH
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold sm:text-4xl">
              Learning Beyond Books
            </h2>
            <p className="mt-4 text-muted-foreground">
              We encourage children to learn through a balance of exploration,
              creativity, interaction, and play.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {learningAreas.map((area) => {
              const Icon = area.icon;

              return (
                <div
                  key={area.title}
                  className="rounded-3xl bg-white p-7 shadow-sm"
                >
                  <div
                    className={`mb-5 flex size-14 items-center justify-center rounded-2xl ${area.color}`}
                  >
                    <Icon className="size-7 text-foreground" />
                  </div>

                  <h3 className="font-heading text-lg font-bold">
                    {area.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {area.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Parent Partnership */}
      <section className="px-4 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="font-semibold text-primary">
              PARENTS ARE OUR PARTNERS
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold sm:text-4xl">
              Growing Together, Every Step of the Way
            </h2>

            <p className="mt-5 leading-8 text-muted-foreground">
              We understand that parents are a child's first teachers. That's
              why we value open communication and a positive partnership with
              every family.
            </p>

            <p className="mt-4 leading-8 text-muted-foreground">
              By sharing observations, celebrating progress, and working
              together, we aim to make each child's preschool journey a happy
              and supportive experience.
            </p>

            <Button className="mt-7 rounded-full px-7">
              <Link href="/contact" className="flex align-middle">
                Get in Touch
                <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
          </div>

          <div className="flex min-h-[320px] items-center justify-center rounded-[2rem] bg-[#E5F2FA] p-10">
            <div className="text-center">
              <div className="text-8xl">👨‍👩‍👧‍👦</div>
              <h3 className="mt-5 font-heading text-2xl font-bold">
                Together We Grow
              </h3>
              <p className="mt-3 text-muted-foreground">
                Children thrive when families and educators work together.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Location and CTA */}
      <section className="px-4 pb-20">
        <div className="mx-auto max-w-7xl rounded-[2rem] bg-primary px-6 py-14 text-center text-primary-foreground sm:px-12">
          <Smile className="mx-auto mb-5 size-12" />
          <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
            Come and Discover the Chip & Dale Experience!
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 opacity-90">
            We would love to meet you and introduce you to our approach to early
            childhood learning.
          </p>

          <p className="mt-5 text-sm font-medium">
            F-12/8-A, Jogabai Extension, Jamia Nagar, Okhla, New Delhi, India
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button size="lg" variant="secondary" className="rounded-full px-7">
              <Link href="/admissions">Enquire About Admissions</Link>
            </Button>

            <Button
              size="lg"
              variant="outline"
              className="rounded-full border-white bg-transparent px-7 text-white hover:bg-white hover:text-primary"
            >
              <Link href="/contact">Visit or Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
