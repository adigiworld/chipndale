"use client";
import Link from "next/link";
import { Button } from "./ui/button";

import { usePathname } from "next/navigation";
import {
  Menu,
  ArrowRight,
  Home,
  BookOpen,
  Palette,
  Info,
  Phone,
  CalendarDays,
  Images,
} from "lucide-react";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet";
import Image from "next/image";

const navLinks = [
  {
    name: "Home",
    href: "/",
    icon: Home,
  },
  {
    name: "About Us",
    href: "/about",
    icon: Info,
  },
  {
    name: "Programmes",
    href: "/programmes",
    icon: BookOpen,
  },
  {
    name: "Activities",
    href: "/activities",
    icon: Palette,
  },
  {
    name: "Events",
    href: "/events",
    icon: CalendarDays,
  },
  {
    name: "Gallery",
    href: "/gallery",
    icon: Images,
  },
  {
    name: "Contact",
    href: "/contact",
    icon: Phone,
  },
];

// export default function Navbar() {
export const Header = () => {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-background/95 backdrop-blur-md">
      <div className="container mx-auto flex h-20 items-center justify-between px-5">
        {/* LOGO */}
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-3xl">
            {/* 🐿️ */}
            <Image
              src={"/chipndale.png"}
              width={"64"}
              height={"64"}
              alt="Chip & Dale Logo"
            />{" "}
          </div>

          <div className="leading-tight">
            <h1 className="text-xl font-extrabold tracking-tight text-primary sm:text-2xl">
              Chip & Dale
            </h1>
            <p className="mt-1 text-[10px] font-bold tracking-[0.25em] text-muted-foreground">
              PRESCHOOL
            </p>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href !== "/" && pathname.startsWith(`${link.href}/`));

            return (
              <Link
                key={link.name}
                href={link.href}
                className={`relative py-2 text-sm font-semibold transition-colors hover:text-primary ${
                  isActive ? "text-primary" : "text-foreground/80"
                }`}
              >
                {link.name}

                {isActive && (
                  <span className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-primary" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* DESKTOP ADMISSION BUTTON */}
        <div className="hidden lg:block">
          <Button className="rounded-full px-6 shadow-sm">
            <Link href="/admissions" className="flex align-middle">
              Apply for Admission
              <ArrowRight className="ml-2 size-4" />
            </Link>
          </Button>
        </div>

        {/* MOBILE HAMBURGER MENU */}
        <div className="lg:hidden">
          <Sheet>
            <SheetTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  className="size-11 rounded-xl border-primary/20 hover:bg-primary/10"
                  aria-label="Open navigation menu"
                />
              }
            >
              <Menu className="size-6 text-primary" />
            </SheetTrigger>

            <SheetContent
              side="right"
              className="w-75 border-l border-border bg-background sm:w-87.5"
            >
              <SheetHeader className="border-b border-border pb-6 text-left">
                <SheetTitle
                  render={<Link href="/" className="flex items-center gap-3" />}
                >
                  <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-3xl">
                    🐿️
                  </div>

                  <div>
                    <span className="block text-xl font-extrabold text-primary">
                      Chip & Dale
                    </span>
                    <span className="text-[10px] font-bold tracking-[0.25em] text-muted-foreground">
                      PRESCHOOL
                    </span>
                  </div>
                </SheetTitle>
              </SheetHeader>

              {/* MOBILE LINKS */}
              <nav className="mt-8 flex flex-col gap-2">
                {navLinks.map((link) => {
                  const Icon = link.icon;

                  const isActive =
                    pathname === link.href ||
                    (link.href !== "/" && pathname.startsWith(`${link.href}/`));

                  return (
                    <SheetClose
                      key={link.name}
                      render={
                        <Link
                          href={link.href}
                          className={`flex items-center gap-4 rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                            isActive
                              ? "bg-primary/10 text-primary"
                              : "text-foreground hover:bg-muted"
                          }`}
                        />
                      }
                    >
                      <Icon className="size-5" />
                      {link.name}
                    </SheetClose>
                  );
                })}
              </nav>

              {/* MOBILE ADMISSION BUTTON */}
              <div className="mt-8 border-t border-border pt-6">
                <SheetClose
                  render={<Button className="w-full rounded-full py-6" />}
                >
                  <Link href="/admissions" className="flex align-middle">
                    Apply for Admission
                    <ArrowRight className="ml-2 size-4" />
                  </Link>
                </SheetClose>

                <div className="mt-8 rounded-2xl bg-primary/10 p-5 text-center">
                  <div className="text-3xl">🌈</div>
                  <p className="mt-2 font-extrabold text-primary">
                    Little Steps, Big Dreams!
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    A happy place for little explorers.
                  </p>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

// export const Header = () => {
//   return (
//     <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur">
//       <div className="container mx-auto flex h-20 items-center justify-between px-5">
//         <Link href="/" className="flex items-center gap-3">
//           <div className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-3xl">
//             🐿️
//           </div>

//           <div>
//             <h1 className="text-xl font-extrabold text-primary">Chip & Dale</h1>
//             <p className="text-xs font-bold tracking-[0.2em] text-muted-foreground">
//               PRESCHOOL
//             </p>
//           </div>
//         </Link>

//         <nav className="hidden items-center gap-8 text-sm font-semibold md:flex">
//           <Link href="#about" className="transition hover:text-primary">
//             About
//           </Link>
//           <Link href="#programmes" className="transition hover:text-primary">
//             Programmes
//           </Link>
//           <Link href="#activities" className="transition hover:text-primary">
//             Activities
//           </Link>
//           <Link href="#why-us" className="transition hover:text-primary">
//             Why Us
//           </Link>
//           <Link href="#contact" className="transition hover:text-primary">
//             Contact
//           </Link>
//         </nav>

//         <Button asChild className="hidden rounded-full px-6 md:inline-flex">
//           <Link href="/admissions">
//             Apply for Admission
//             <ArrowRight className="ml-2 size-4" />
//           </Link>
//         </Button>
//       </div>
//     </header>
//   );
// };
