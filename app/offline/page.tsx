import Link from "next/link";
import { WifiOff } from "lucide-react";

export default function OfflinePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-5">
      <div className="max-w-md rounded-3xl border bg-card p-8 text-center shadow-sm">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#FFF0D5]">
          <WifiOff size={36} className="text-[#D99A28]" />
        </div>

        <h1 className="mt-6 font-heading text-3xl font-extrabold">
          You&apos;re Offline!
        </h1>

        <p className="mt-4 leading-7 text-muted-foreground">
          Please check your internet connection and try again. We look forward
          to seeing you at Chip & Dale Preschool!
        </p>

        <Link
          href="/"
          className="mt-7 inline-flex rounded-full bg-primary px-7 py-3 font-bold text-primary-foreground"
        >
          Try Again
        </Link>
      </div>
    </main>
  );
}
