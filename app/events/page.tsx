import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Clock,
  MapPin,
  Sparkles,
  PartyPopper,
  Palette,
  Music,
  Heart,
  BookOpen,
  Users,
  Star,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

const upcomingEvents = [
  {
    title: "Christmas Celebration",
    category: "FESTIVAL",
    date: "December 25",
    year: "Date to be confirmed",
    time: "School timings to be announced",
    description:
      "A joyful celebration filled with festive decorations, music, stories, creative activities, and cheerful moments.",
    emoji: "🎄",
    color: "bg-[#E5F2E8]",
    icon: PartyPopper,
    featured: true,
  },
  {
    title: "Annual Sports Day",
    category: "SPORTS",
    date: "Coming Soon",
    year: "Date to be announced",
    time: "Schedule to be announced",
    description:
      "A fun-filled day of age-appropriate games and movement activities celebrating participation and teamwork.",
    emoji: "🏃",
    color: "bg-[#E5F2FA]",
    icon: Star,
    featured: false,
  },
  {
    title: "Art & Craft Exhibition",
    category: "CREATIVITY",
    date: "Coming Soon",
    year: "Date to be announced",
    time: "Schedule to be announced",
    description:
      "An opportunity to appreciate children's imagination through drawings, paintings, crafts, and creative projects.",
    emoji: "🎨",
    color: "bg-[#FCE8E5]",
    icon: Palette,
    featured: false,
  },
  {
    title: "Children's Day Celebration",
    category: "SPECIAL DAY",
    date: "November 14",
    year: "Annual celebration",
    time: "School timings to be announced",
    description:
      "A special day dedicated to children, with fun activities, games, music, and happy memories.",
    emoji: "🎈",
    color: "bg-[#FFF0D5]",
    icon: Heart,
    featured: false,
  },
];

const celebrations = [
  {
    title: "Festivals & Special Days",
    description:
      "Celebrating cultural occasions and special days through stories, decorations, music, and creative activities.",
    emoji: "🎉",
    color: "bg-[#FCE8E5]",
  },
  {
    title: "Music & Dance Events",
    description:
      "Giving children opportunities to enjoy music, movement, rhythm, and age-appropriate performances.",
    emoji: "🎵",
    color: "bg-[#FFF0D5]",
  },
  {
    title: "Creative Showcases",
    description:
      "Celebrating imagination and creativity through artwork, crafts, projects, and classroom displays.",
    emoji: "🖼️",
    color: "bg-[#E5F2FA]",
  },
  {
    title: "Learning Celebrations",
    description:
      "Making learning memorable through storytelling, themed days, group activities, and discovery.",
    emoji: "📚",
    color: "bg-[#E5F2E8]",
  },
];

const eventBenefits = [
  {
    icon: Users,
    title: "Social Confidence",
    description:
      "Children get opportunities to interact, participate, and build friendships.",
  },
  {
    icon: Music,
    title: "Creative Expression",
    description:
      "Special events encourage imagination, expression, and joyful participation.",
  },
  {
    icon: Heart,
    title: "Happy Memories",
    description:
      "Shared experiences help make the preschool journey memorable.",
  },
];

export default function EventsPage() {
  return (
    <main className="overflow-hidden bg-background text-foreground">
      {/* Hero Section */}
      <section className="bg-[#FFFAF1] px-4 py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#FCE8E5] px-4 py-2 text-sm font-semibold text-[#C76B6B]">
              <PartyPopper className="size-4" />
              Celebrations & Special Moments
            </div>

            <h1 className="font-heading text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Little Moments,
              <span className="block text-primary">Big Memories!</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
              From joyful celebrations to exciting school activities, every
              event at Chip & Dale Preschool is an opportunity to learn,
              participate, make friends, and create wonderful memories.
            </p>

            <Link
              href="#upcoming-events"
              className="mt-8 inline-flex items-center rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground transition hover:bg-primary/90"
            >
              Explore Events
              <ArrowRight className="ml-2 size-4" />
            </Link>
          </div>

          <div className="relative flex min-h-84 items-center justify-center rounded-4xl bg-[#FFF0D5] p-10">
            <div className="text-center">
              <div className="text-8xl">🎉🎈🎂</div>

              <h2 className="mt-6 font-heading text-3xl font-bold">
                Let&apos;s Celebrate Together!
              </h2>

              <p className="mt-3 text-muted-foreground">
                Every celebration brings a new reason to smile.
              </p>
            </div>

            <Star className="absolute right-10 top-10 size-8 fill-[#F9C74F] text-[#F9C74F]" />
            <Heart className="absolute bottom-10 left-10 size-8 fill-[#E87979] text-[#E87979]" />
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section id="upcoming-events" className="px-4 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="font-semibold text-primary">
              MARK YOUR CALENDAR
            </span>

            <h2 className="mt-3 font-heading text-3xl font-bold sm:text-4xl">
              Upcoming Events
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Take a look at the celebrations and activities planned for our
              little learners.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {upcomingEvents.map((event) => {
              const Icon = event.icon;

              return (
                <Card
                  key={event.title}
                  className="overflow-hidden rounded-3xl border-border/60 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <CardContent className="p-0">
                    <div
                      className={`${event.color} flex items-center justify-between p-7`}
                    >
                      <div>
                        <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-bold tracking-wide">
                          {event.category}
                        </span>

                        <h3 className="mt-5 font-heading text-2xl font-bold">
                          {event.title}
                        </h3>
                      </div>

                      <div className="text-6xl">{event.emoji}</div>
                    </div>

                    <div className="p-7">
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <CalendarDays className="size-4 text-primary" />
                          {event.date}
                        </div>

                        <div className="flex items-center gap-2">
                          <Clock className="size-4 text-primary" />
                          {event.time}
                        </div>
                      </div>

                      <p className="mt-5 text-sm leading-7 text-muted-foreground">
                        {event.description}
                      </p>

                      <div className="mt-6 flex items-center justify-between gap-4 border-t border-border pt-5">
                        <span className="text-xs font-medium text-muted-foreground">
                          {event.year}
                        </span>

                        <Link
                          href="/contact"
                          className="inline-flex items-center text-sm font-semibold text-primary hover:underline"
                        >
                          Ask for Details
                          <ArrowRight className="ml-2 size-4" />
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <p className="mt-8 text-center text-sm text-muted-foreground">
            Event dates and schedules are subject to confirmation. Please
            contact the school for the latest information.
          </p>
        </div>
      </section>

      {/* Celebrations */}
      <section className="bg-secondary/50 px-4 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="font-semibold text-primary">
              MORE REASONS TO CELEBRATE
            </span>

            <h2 className="mt-3 font-heading text-3xl font-bold sm:text-4xl">
              Special Days at Chip & Dale
            </h2>

            <p className="mt-4 text-muted-foreground">
              Different experiences throughout the year make every school day a
              little more exciting.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {celebrations.map((item) => (
              <Card
                key={item.title}
                className="rounded-3xl border-0 bg-white shadow-sm"
              >
                <CardContent className="p-7">
                  <div
                    className={`mb-5 flex size-16 items-center justify-center rounded-2xl ${item.color}`}
                  >
                    <span className="text-4xl">{item.emoji}</span>
                  </div>

                  <h3 className="font-heading text-xl font-bold">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Events Matter */}
      <section className="px-4 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="font-semibold text-primary">
              THE VALUE OF CELEBRATIONS
            </span>

            <h2 className="mt-3 font-heading text-3xl font-bold sm:text-4xl">
              More Than Just Fun!
            </h2>

            <p className="mt-4 text-muted-foreground">
              Events offer children meaningful opportunities to participate,
              express themselves, and grow.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {eventBenefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <Card
                  key={benefit.title}
                  className="rounded-3xl border-border/60 shadow-sm"
                >
                  <CardContent className="p-8">
                    <div className="mb-5 flex size-14 items-center justify-center rounded-2xl bg-[#E5F2E8] text-primary">
                      <Icon className="size-7" />
                    </div>

                    <h3 className="font-heading text-xl font-bold">
                      {benefit.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      {benefit.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Parents Section */}
      <section className="bg-[#FFFAF1] px-4 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
          <div className="flex min-h-80 items-center justify-center rounded-4xl bg-[#E5F2FA] p-10">
            <div className="text-center">
              <div className="text-8xl">👨‍👩‍👧‍👦</div>

              <h3 className="mt-5 font-heading text-3xl font-bold">
                Families Make It Special
              </h3>

              <p className="mt-3 text-muted-foreground">
                Creating joyful memories together.
              </p>
            </div>
          </div>

          <div>
            <span className="font-semibold text-primary">FOR OUR PARENTS</span>

            <h2 className="mt-3 font-heading text-3xl font-bold sm:text-4xl">
              Be Part of Every Special Moment
            </h2>

            <p className="mt-5 leading-8 text-muted-foreground">
              We believe that parents are an important part of a child&apos;s
              preschool journey. School celebrations can provide wonderful
              opportunities for families to connect with their children&apos;s
              experiences.
            </p>

            <p className="mt-4 leading-8 text-muted-foreground">
              Stay connected with us for event announcements, important dates,
              participation details, and school updates.
            </p>

            <Link
              href="/contact"
              className="mt-7 inline-flex items-center font-semibold text-primary hover:underline"
            >
              Contact Our School
              <ArrowRight className="ml-2 size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-4 pb-20">
        <div className="mx-auto max-w-7xl rounded-4xl bg-primary px-6 py-14 text-center text-primary-foreground sm:px-12">
          <Sparkles className="mx-auto mb-5 size-10" />

          <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
            Let&apos;s Make Every Day Memorable!
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 opacity-90">
            Discover the joyful learning environment at Chip & Dale Preschool
            and become part of our growing community.
          </p>

          <Link
            href="/admissions"
            className="mt-8 inline-flex items-center rounded-full bg-white px-7 py-3.5 font-semibold text-primary transition hover:bg-white/90"
          >
            Explore Admissions
            <ArrowRight className="ml-2 size-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
