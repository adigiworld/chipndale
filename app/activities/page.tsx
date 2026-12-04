import Link from "next/link";
import {
  ArrowRight,
  Palette,
  Music,
  BookOpen,
  Puzzle,
  Footprints,
  Leaf,
  Blocks,
  Users,
  Sparkles,
  Heart,
  Star,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

const activities = [
  {
    title: "Art & Craft",
    category: "CREATIVITY",
    emoji: "🎨",
    description:
      "Drawing, painting, colouring, paper crafts, and creative projects that encourage imagination.",
    benefits: ["Creativity", "Fine motor skills", "Self-expression"],
    icon: Palette,
    color: "bg-[#FCE8E5]",
    iconColor: "text-[#E87979]",
  },
  {
    title: "Music & Dance",
    category: "EXPRESSION",
    emoji: "🎵",
    description:
      "Rhymes, songs, dance, rhythm games, and joyful musical experiences.",
    benefits: ["Listening skills", "Coordination", "Confidence"],
    icon: Music,
    color: "bg-[#FFF0D5]",
    iconColor: "text-[#D69B22]",
  },
  {
    title: "Storytelling",
    category: "LANGUAGE",
    emoji: "📚",
    description:
      "Picture books, stories, role-play, and conversations that inspire language development.",
    benefits: ["Vocabulary", "Listening", "Imagination"],
    icon: BookOpen,
    color: "bg-[#E5F2FA]",
    iconColor: "text-[#4A9AC5]",
  },
  {
    title: "Puzzles & Games",
    category: "THINKING",
    emoji: "🧩",
    description:
      "Matching games, building blocks, puzzles, and age-appropriate problem-solving activities.",
    benefits: ["Thinking skills", "Concentration", "Problem-solving"],
    icon: Puzzle,
    color: "bg-[#EDE7F8]",
    iconColor: "text-[#9272C8]",
  },
  {
    title: "Outdoor Play",
    category: "PHYSICAL DEVELOPMENT",
    emoji: "⚽",
    description:
      "Movement games, supervised outdoor play, and fun activities that encourage active participation.",
    benefits: ["Coordination", "Movement", "Teamwork"],
    icon: Footprints,
    color: "bg-[#E5F2E8]",
    iconColor: "text-primary",
  },
  {
    title: "Nature Exploration",
    category: "DISCOVERY",
    emoji: "🌱",
    description:
      "Discovering plants, colours, weather, animals, and the world through observation.",
    benefits: ["Curiosity", "Observation", "Environmental awareness"],
    icon: Leaf,
    color: "bg-[#E5F2E8]",
    iconColor: "text-primary",
  },
  {
    title: "Building & Construction",
    category: "CREATIVE THINKING",
    emoji: "🏗️",
    description:
      "Building with blocks and exploring shapes, structures, patterns, and creative ideas.",
    benefits: ["Spatial awareness", "Creativity", "Fine motor skills"],
    icon: Blocks,
    color: "bg-[#FFF0D5]",
    iconColor: "text-[#D69B22]",
  },
  {
    title: "Group Activities",
    category: "SOCIAL LEARNING",
    emoji: "🤝",
    description:
      "Group games, sharing activities, conversations, and collaborative experiences.",
    benefits: ["Friendship", "Cooperation", "Communication"],
    icon: Users,
    color: "bg-[#FCE8E5]",
    iconColor: "text-[#E87979]",
  },
];

const benefits = [
  {
    icon: BrainIcon,
    title: "Thinking & Learning",
    description:
      "Activities encourage curiosity, observation, memory, and problem-solving.",
    color: "bg-[#FFF0D5]",
  },
  {
    icon: Heart,
    title: "Social & Emotional Growth",
    description:
      "Children practise sharing, cooperation, communication, and confidence.",
    color: "bg-[#FCE8E5]",
  },
  {
    icon: Footprints,
    title: "Physical Development",
    description:
      "Movement and hands-on play support coordination and physical skills.",
    color: "bg-[#E5F2E8]",
  },
];

function BrainIcon() {
  return <Puzzle className="size-7" />;
}

export default function ActivitiesPage() {
  return (
    <main className="overflow-hidden bg-background text-foreground">
      {/* Hero */}
      <section className="bg-[#FFFAF1] px-4 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#E5F2E8] px-4 py-2 text-sm font-semibold text-primary">
                <Sparkles className="size-4" />
                Fun Is Part of Learning!
              </div>

              <h1 className="font-heading text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
                Little Hands,
                <span className="block text-primary">Big Discoveries!</span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
                From colorful art projects to music, storytelling, puzzles, and
                outdoor play, every experience is an opportunity to learn,
                explore, and grow.
              </p>

              <Link
                href="/contact"
                className="mt-8 inline-flex items-center rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground transition hover:bg-primary/90"
              >
                Discover Our Preschool
                <ArrowRight className="ml-2 size-4" />
              </Link>
            </div>

            <div className="relative flex min-h-85 items-center justify-center rounded-4xl bg-[#E5F2FA] p-10">
              <div className="text-center">
                <div className="text-8xl">🎨🎵🧩</div>
                <h2 className="mt-6 font-heading text-3xl font-bold">
                  Play Every Day!
                </h2>
                <p className="mt-3 text-muted-foreground">
                  Discovering something new through joyful experiences.
                </p>
              </div>

              <Star className="absolute right-10 top-10 size-8 fill-[#F9C74F] text-[#F9C74F]" />
              <Heart className="absolute bottom-10 left-10 size-8 fill-[#E87979] text-[#E87979]" />
            </div>
          </div>
        </div>
      </section>

      {/* Activities Grid */}
      <section className="px-4 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="font-semibold text-primary">
              EXPLORE OUR ACTIVITIES
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold sm:text-4xl">
              A World Full of Fun & Learning
            </h2>
            <p className="mt-4 text-muted-foreground">
              Engaging activities that give children opportunities to express
              themselves, discover new interests, and develop important skills.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {activities.map((activity) => {
              const Icon = activity.icon;

              return (
                <Card
                  key={activity.title}
                  className="overflow-hidden rounded-3xl border-border/60 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <CardContent className="p-0">
                    <div className={`${activity.color} p-6`}>
                      <div className="flex items-center justify-between">
                        <Icon className={`size-7 ${activity.iconColor}`} />
                        <span className="text-4xl">{activity.emoji}</span>
                      </div>

                      <p className="mt-5 text-[10px] font-bold tracking-widest text-muted-foreground">
                        {activity.category}
                      </p>

                      <h3 className="mt-2 font-heading text-xl font-bold">
                        {activity.title}
                      </h3>
                    </div>

                    <div className="p-6">
                      <p className="text-sm leading-7 text-muted-foreground">
                        {activity.description}
                      </p>

                      <div className="mt-5">
                        <p className="mb-3 text-xs font-bold uppercase tracking-wide">
                          Skills we encourage
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {activity.benefits.map((benefit) => (
                            <span
                              key={benefit}
                              className="rounded-full bg-secondary px-3 py-1.5 text-xs font-medium text-muted-foreground"
                            >
                              {benefit}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-secondary/50 px-4 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="font-semibold text-primary">
              WHY ACTIVITIES MATTER
            </span>
            <h2 className="mt-3 font-heading text-3xl font-bold sm:text-4xl">
              Growing Through Every Experience
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Play-based experiences can support children&apos;s development in
              many important ways.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {benefits.map((benefit) => {
              const Icon = benefit.icon;

              return (
                <Card
                  key={benefit.title}
                  className="rounded-3xl border-0 bg-white shadow-sm"
                >
                  <CardContent className="p-8">
                    <div
                      className={`mb-5 flex size-14 items-center justify-center rounded-2xl ${benefit.color}`}
                    >
                      <Icon />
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

      {/* Activity Philosophy */}
      <section className="px-4 py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div className="flex min-h-85 items-center justify-center rounded-4xl bg-[#FCE8E5] p-10">
            <div className="text-center">
              <div className="text-8xl">🌈</div>
              <h3 className="mt-5 font-heading text-3xl font-bold">
                Every Child Is Unique
              </h3>
              <p className="mt-4 text-muted-foreground">
                Every child deserves the chance to explore, participate, and
                shine in their own way.
              </p>
            </div>
          </div>

          <div>
            <span className="font-semibold text-primary">OUR PHILOSOPHY</span>
            <h2 className="mt-3 font-heading text-3xl font-bold sm:text-4xl">
              More Than Just Activities
            </h2>

            <p className="mt-5 leading-8 text-muted-foreground">
              At Chip & Dale Preschool, activities are opportunities for
              children to learn by doing. We encourage participation,
              creativity, curiosity, and positive interaction.
            </p>

            <p className="mt-4 leading-8 text-muted-foreground">
              Our aim is to offer a balanced range of experiences that allow
              children to discover interests, develop confidence, and enjoy
              learning at their own pace.
            </p>

            <Link
              href="/programmes"
              className="mt-7 inline-flex items-center font-semibold text-primary hover:underline"
            >
              Explore Our Programmes
              <ArrowRight className="ml-2 size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-20">
        <div className="mx-auto max-w-7xl rounded-4xl bg-primary px-6 py-14 text-center text-primary-foreground sm:px-12">
          <Heart className="mx-auto mb-5 size-10" />
          <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
            Let the Little Adventures Begin!
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-7 opacity-90">
            Come and discover a welcoming preschool environment where learning
            and fun go hand in hand.
          </p>

          <Link
            href="/contact"
            className="mt-8 inline-flex items-center rounded-full bg-white px-7 py-3.5 font-semibold text-primary transition hover:bg-white/90"
          >
            Get in Touch
            <ArrowRight className="ml-2 size-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
