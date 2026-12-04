import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Brain,
  Calculator,
  Palette,
  Puzzle,
  Heart,
  Star,
  Sparkles,
  Clock,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

const programmes = [
  {
    title: "Playgroup",
    age: "2–3 Years",
    duration: "Flexible introductory learning",
    description:
      "A gentle introduction to group learning, helping little ones become comfortable with new surroundings, routines, and friends.",
    features: [
      "Sensory exploration",
      "Music and movement",
      "Picture recognition",
      "Social interaction",
    ],
    icon: Puzzle,
    color: "bg-[#FCE8E5]",
    iconColor: "text-[#E87979]",
    label: "First Steps",
  },
  {
    title: "Nursery",
    age: "3–4 Years",
    duration: "Early childhood learning",
    description:
      "Children begin discovering language, numbers, creativity, and the world around them through enjoyable activities.",
    features: [
      "Alphabet recognition",
      "Number concepts",
      "Storytelling",
      "Creative activities",
    ],
    icon: BookOpen,
    color: "bg-[#E5F2E8]",
    iconColor: "text-primary",
    label: "Little Explorers",
  },
  {
    title: "LKG",
    age: "4–5 Years",
    duration: "Foundational learning",
    description:
      "An engaging programme that builds early literacy, numeracy, communication, and independent learning habits.",
    features: [
      "Phonics introduction",
      "Counting and patterns",
      "Language development",
      "Problem-solving games",
    ],
    icon: Brain,
    color: "bg-[#FFF0D5]",
    iconColor: "text-[#D69B22]",
    label: "Curious Minds",
  },
  {
    title: "UKG",
    age: "5–6 Years",
    duration: "School readiness",
    description:
      "Children strengthen foundational concepts and develop confidence for their transition into primary school.",
    features: [
      "Early reading skills",
      "Basic mathematics",
      "Writing readiness",
      "Communication skills",
    ],
    icon: Star,
    color: "bg-[#E5F2FA]",
    iconColor: "text-[#4A9AC5]",
    label: "Ready to Shine",
  },
];

const learningFeatures = [
  {
    icon: BookOpen,
    title: "Language & Literacy",
    description:
      "Stories, rhymes, vocabulary, phonics, and early reading experiences.",
    color: "bg-[#E5F2E8]",
  },
  {
    icon: Calculator,
    title: "Numeracy Skills",
    description:
      "Numbers, shapes, patterns, counting, and everyday mathematical ideas.",
    color: "bg-[#FFF0D5]",
  },
  {
    icon: Palette,
    title: "Creative Expression",
    description:
      "Drawing, colouring, painting, crafts, and imaginative exploration.",
    color: "bg-[#FCE8E5]",
  },
  {
    icon: Heart,
    title: "Social Development",
    description:
      "Friendship, sharing, cooperation, communication, and emotional awareness.",
    color: "bg-[#EDE7F8]",
  },
];

const teachingMethods = [
  "Learning through play and exploration",
  "Age-appropriate classroom activities",
  "Stories, songs, rhymes, and conversations",
  "Hands-on creative experiences",
  "Encouragement and positive interaction",
  "Opportunities for individual expression",
];

export default function ProgrammesPage() {
  return (
    <main className="overflow-hidden bg-background text-foreground">
      {/* Hero */}
      <section className="bg-[#FFFAF1] px-4 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#FCE8E5] px-4 py-2 text-sm font-semibold text-[#C76B6B]">
            <Sparkles className="size-4" />
            Our Learning Programmes
          </div>

          <h1 className="font-heading text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
            Every Age Has a
            <span className="block text-primary">New Adventure!</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
            Thoughtfully designed early learning experiences that encourage
            children to explore, discover, develop skills, and enjoy every
            little achievement.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground transition hover:bg-primary/90"
          >
            Enquire About Programmes
            <ArrowRight className="ml-2 size-4" />
          </Link>
        </div>
      </section>

      {/* Programme Cards */}
      <section className="px-4 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="font-semibold text-primary">
              FIND THE RIGHT START
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold sm:text-4xl">
              Our Preschool Programmes
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Learning experiences designed around children&apos;s developmental
              stages and individual needs.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {programmes.map((programme) => {
              const Icon = programme.icon;

              return (
                <Card
                  key={programme.title}
                  className="overflow-hidden rounded-3xl border-border/60 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <CardContent className="p-0">
                    <div className={`${programme.color} p-7`}>
                      <div className="flex items-center justify-between">
                        <div className="flex size-14 items-center justify-center rounded-2xl bg-white">
                          <Icon className={`size-7 ${programme.iconColor}`} />
                        </div>

                        <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold">
                          {programme.label}
                        </span>
                      </div>

                      <h3 className="mt-7 font-heading text-2xl font-bold">
                        {programme.title}
                      </h3>

                      <p className="mt-2 font-semibold">{programme.age}</p>
                    </div>

                    <div className="p-6">
                      <div className="mb-4 flex items-center gap-2 text-xs text-muted-foreground">
                        <Clock className="size-4" />
                        {programme.duration}
                      </div>

                      <p className="text-sm leading-7 text-muted-foreground">
                        {programme.description}
                      </p>

                      <div className="mt-5">
                        <p className="mb-3 text-sm font-bold">
                          Learning highlights
                        </p>

                        <ul className="space-y-2">
                          {programme.features.map((feature) => (
                            <li
                              key={feature}
                              className="flex items-center gap-2 text-sm text-muted-foreground"
                            >
                              <span className="size-1.5 rounded-full bg-primary" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <Link
                        href="/contact"
                        className="mt-6 inline-flex items-center text-sm font-semibold text-primary hover:underline"
                      >
                        Ask About This Programme
                        <ArrowRight className="ml-2 size-4" />
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Learning Areas */}
      <section className="bg-secondary/50 px-4 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="font-semibold text-primary">
              WHAT CHILDREN EXPLORE
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold sm:text-4xl">
              Building Skills for Life
            </h2>
            <p className="mt-4 text-muted-foreground">
              Our learning approach supports different areas of children&apos;s
              early development.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {learningFeatures.map((item) => {
              const Icon = item.icon;

              return (
                <Card
                  key={item.title}
                  className="rounded-3xl border-0 bg-white shadow-sm"
                >
                  <CardContent className="p-7">
                    <div
                      className={`mb-5 flex size-14 items-center justify-center rounded-2xl ${item.color}`}
                    >
                      <Icon className="size-7" />
                    </div>

                    <h3 className="font-heading text-xl font-bold">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Teaching Approach */}
      <section className="px-4 py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="font-semibold text-primary">
              OUR TEACHING APPROACH
            </span>

            <h2 className="mt-3 font-heading text-3xl font-bold sm:text-4xl">
              Learning Should Be an Adventure
            </h2>

            <p className="mt-5 leading-8 text-muted-foreground">
              Young children learn through experiences. We aim to make learning
              enjoyable by combining play, exploration, interaction, and
              age-appropriate educational activities.
            </p>

            <div className="mt-7 space-y-4">
              {teachingMethods.map((method) => (
                <div key={method} className="flex items-start gap-3">
                  <div className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-[#E5F2E8] text-primary">
                    <Star className="size-3.5 fill-current" />
                  </div>
                  <p className="text-sm leading-6">{method}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex min-h-90 items-center justify-center rounded-4xl bg-[#FFF0D5] p-10">
            <div className="text-center">
              <div className="text-8xl">🧩</div>
              <h3 className="mt-5 font-heading text-3xl font-bold">
                Explore. Imagine. Discover.
              </h3>
              <p className="mx-auto mt-4 max-w-sm text-muted-foreground">
                Every activity can become an opportunity to learn something new.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-20">
        <div className="mx-auto max-w-7xl rounded-4xl bg-primary px-6 py-14 text-center text-primary-foreground sm:px-12">
          <Sparkles className="mx-auto mb-5 size-10" />
          <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
            Ready for Your Child&apos;s Learning Journey?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 opacity-90">
            Get in touch with us to learn more about our programmes and
            admission process.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center rounded-full bg-white px-7 py-3.5 font-semibold text-primary transition hover:bg-white/90"
          >
            Contact Chip & Dale
            <ArrowRight className="ml-2 size-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
