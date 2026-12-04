import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Camera,
  Images,
  School,
  Palette,
  PartyPopper,
  Sparkles,
} from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";

const galleryImages = [
  {
    src: "/gallery/school-building.jpg",
    title: "Our School",
    category: "Campus",
    description: "A welcoming environment for little learners.",
    color: "bg-[#E5F2E8]",
  },
  {
    src: "/gallery/classroom.jpg",
    title: "Happy Classrooms",
    category: "Classrooms",
    description: "A cheerful space for learning and discovery.",
    color: "bg-[#E5F2FA]",
  },
  {
    src: "/gallery/art-and-craft.jpg",
    title: "Art & Craft",
    category: "Activities",
    description: "Exploring colours, creativity, and imagination.",
    color: "bg-[#FCE8E5]",
  },
  {
    src: "/gallery/learning-activity.jpg",
    title: "Learning Together",
    category: "Activities",
    description: "Making everyday learning enjoyable.",
    color: "bg-[#FFF0D5]",
  },
  {
    src: "/gallery/music-and-dance.jpg",
    title: "Music & Movement",
    category: "Activities",
    description: "Learning through songs, rhythm, and movement.",
    color: "bg-[#EDE7F8]",
  },
  {
    src: "/gallery/school-celebration.jpg",
    title: "Special Celebrations",
    category: "Events",
    description: "Creating happy memories together.",
    color: "bg-[#E5F2E8]",
  },
  {
    src: "/gallery/play-area.jpg",
    title: "Play & Explore",
    category: "Campus",
    description: "Discovering the joy of play.",
    color: "bg-[#FFF0D5]",
  },
  {
    src: "/gallery/children-activities.jpg",
    title: "Little Achievements",
    category: "Activities",
    description: "Celebrating participation and progress.",
    color: "bg-[#FCE8E5]",
  },
  {
    src: "/gallery/classroom-learning.jpg",
    title: "Classroom Moments",
    category: "Classrooms",
    description: "Learning, sharing, and growing every day.",
    color: "bg-[#E5F2FA]",
  },
];

const categories = [
  {
    title: "Our School",
    description: "Explore our school spaces and learning environment.",
    icon: School,
    color: "bg-[#E5F2E8]",
    iconColor: "text-primary",
  },
  {
    title: "Classrooms",
    description: "See the spaces where little minds discover new things.",
    icon: Images,
    color: "bg-[#E5F2FA]",
    iconColor: "text-[#4A9AC5]",
  },
  {
    title: "Activities",
    description: "Discover creative, educational, and playful experiences.",
    icon: Palette,
    color: "bg-[#FCE8E5]",
    iconColor: "text-[#E87979]",
  },
  {
    title: "Celebrations",
    description: "Enjoy glimpses of special days and happy occasions.",
    icon: PartyPopper,
    color: "bg-[#FFF0D5]",
    iconColor: "text-[#D69B22]",
  },
];

export default function GalleryPage() {
  return (
    <main className="overflow-hidden bg-background text-foreground">
      {/* Hero Section */}
      <section className="bg-[#FFFAF1] px-4 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#FCE8E5] px-4 py-2 text-sm font-semibold text-[#C76B6B]">
                <Camera className="size-4" />A Peek Into Our Happy World
              </div>

              <h1 className="font-heading text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
                Little Moments,
                <span className="block text-primary">Beautiful Memories!</span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
                Explore the world of Chip & Dale Preschool through photographs
                of our school, classrooms, creative activities, celebrations,
                and everyday learning moments.
              </p>

              <Link
                href="#photo-gallery"
                className="mt-8 inline-flex items-center rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground transition hover:bg-primary/90"
              >
                Explore Gallery
                <ArrowRight className="ml-2 size-4" />
              </Link>
            </div>

            <div className="relative grid grid-cols-2 gap-4">
              <div className="relative mt-10 aspect-4/5 overflow-hidden rounded-4xl bg-[#E5F2E8]">
                <Image
                  src="/gallery/classroom.jpg"
                  alt="Chip and Dale Preschool classroom"
                  fill
                  priority
                  sizes="(max-width: 768px) 45vw, 25vw"
                  className="object-cover"
                />
              </div>

              <div className="relative aspect-4/5 overflow-hidden rounded-4xl bg-[#FCE8E5]">
                <Image
                  src="/gallery/art-and-craft.jpg"
                  alt="Creative art and craft activities"
                  fill
                  priority
                  sizes="(max-width: 768px) 45vw, 25vw"
                  className="object-cover"
                />
              </div>

              <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 rounded-2xl bg-white px-5 py-4 shadow-lg">
                <p className="whitespace-nowrap font-heading text-lg font-bold text-primary">
                  Learn • Play • Grow
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Category Highlights */}
      <section className="px-4 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 text-center">
            <span className="font-semibold text-primary">
              EXPLORE OUR WORLD
            </span>

            <h2 className="mt-3 font-heading text-3xl font-bold sm:text-4xl">
              A Little Bit of Everything
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Every corner has a story, and every photograph captures a special
              part of our preschool journey.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => {
              const Icon = category.icon;

              return (
                <Card
                  key={category.title}
                  className="rounded-3xl border-border/60 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <CardContent className="p-6">
                    <div
                      className={`mb-5 flex size-14 items-center justify-center rounded-2xl ${category.color}`}
                    >
                      <Icon className={`size-7 ${category.iconColor}`} />
                    </div>

                    <h3 className="font-heading text-xl font-bold">
                      {category.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-muted-foreground">
                      {category.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section
        id="photo-gallery"
        className="bg-secondary/40 px-4 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <span className="font-semibold text-primary">
              OUR PHOTO COLLECTION
            </span>

            <h2 className="mt-3 font-heading text-3xl font-bold sm:text-4xl">
              Moments Worth Remembering
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
              Take a closer look at the places, activities, and experiences that
              make our preschool special.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {galleryImages.map((image, index) => (
              <Card
                key={image.src}
                className="group overflow-hidden rounded-3xl border-border/60 bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl"
              >
                <CardContent className="p-0">
                  <div
                    className={`relative aspect-4/3 overflow-hidden ${image.color}`}
                  >
                    <Image
                      src={image.src}
                      alt={image.title}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-foreground shadow-sm">
                      {image.category}
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-heading text-xl font-bold">
                        {image.title}
                      </h3>

                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                        <ArrowRight className="size-4" />
                      </span>
                    </div>

                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {image.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* School Experience */}
      <section className="px-4 py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <div>
            <span className="font-semibold text-primary">
              LIFE AT CHIP & DALE
            </span>

            <h2 className="mt-3 font-heading text-3xl font-bold sm:text-4xl">
              Every Day Is a New Adventure
            </h2>

            <p className="mt-5 leading-8 text-muted-foreground">
              We believe that early childhood should be filled with
              opportunities to explore, create, communicate, and discover. Our
              gallery reflects the different experiences that can make the
              preschool years memorable.
            </p>

            <p className="mt-4 leading-8 text-muted-foreground">
              From classroom learning to creative activities and special
              celebrations, every experience can help children build confidence
              and develop new skills.
            </p>

            <Link
              href="/activities"
              className="mt-7 inline-flex items-center font-semibold text-primary hover:underline"
            >
              Explore Our Activities
              <ArrowRight className="ml-2 size-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-4/5 overflow-hidden rounded-3xl bg-[#FFF0D5]">
              <Image
                src="/gallery/play-area.jpg"
                alt="Preschool play area"
                fill
                sizes="(max-width: 768px) 45vw, 25vw"
                className="object-cover"
              />
            </div>

            <div className="relative mt-10 aspect-4/5 overflow-hidden rounded-3xl bg-[#E5F2FA]">
              <Image
                src="/gallery/school-celebration.jpg"
                alt="Preschool celebration"
                fill
                sizes="(max-width: 768px) 45vw, 25vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-20">
        <div className="mx-auto max-w-7xl rounded-4xl bg-primary px-6 py-14 text-center text-primary-foreground sm:px-12">
          <Sparkles className="mx-auto mb-5 size-10" />

          <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
            Come Be Part of Our Happy World!
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-7 opacity-90">
            Discover a welcoming environment where little learners can explore,
            play, make friends, and grow.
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
