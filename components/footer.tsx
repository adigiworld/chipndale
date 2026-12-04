import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export const Footer = async () => {
  const currentYear = await getCurrentYear();

  return (
    <footer className="bg-foreground py-12 text-background">
      <div className="container mx-auto flex flex-col justify-between gap-10 px-5 md:flex-row">
        <div className="max-w-sm">
          <Link href={"/"}>
            <h2 className="text-2xl font-extrabold">
              {/* 🐿️ Chip & Dale Preschool */}
              <span className="flex items-center justify-center gap-4">
                <Image
                  src={"/chipndale.png"}
                  width={"64"}
                  height={"64"}
                  alt="Chip & Dale Logo"
                  className="bg-white rounded-full"
                />{" "}
                Chip & Dale Preschool
              </span>
            </h2>
          </Link>

          <p className="mt-4 text-sm leading-7 opacity-70">
            Little Steps, Big Dreams! Creating happy learning experiences for
            little explorers.
          </p>
        </div>

        <div>
          <h3 className="font-bold">Quick Links</h3>

          <div className="mt-4 flex flex-col gap-3 text-sm opacity-70">
            <Link href="/about">About Us</Link>
            <Link href="/programmes">Programmes</Link>
            <Link href="/activities">Activities</Link>
            <Link href="/events">Events</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>

        <div>
          <h3 className="font-bold">Visit Us</h3>

          <p className="mt-4 text-sm leading-7 opacity-70">
            F-12/8 - A, Jogabai Ext,
            <br />
            Jamia Nagar, Okhla,
            <br />
            New Delhi, India
          </p>
        </div>
      </div>

      <div className="container mx-auto mt-10 border-t border-background/20 px-5 pt-6 text-center text-xs opacity-60">
        © {currentYear} Chip & Dale Preschool. All rights reserved.
      </div>
    </footer>
  );
};
