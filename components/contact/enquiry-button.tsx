"use client";

import { ArrowRight, MapPin } from "lucide-react";
import { Button } from "../ui/button";

const mapUrl =
  "https://www.google.com/maps/search/?api=1&query=F-12%2F8-A%2C+Jogabai+Extension%2C+Jamia+Nagar%2C+Okhla%2C+New+Delhi%2C+India";

export const EnquiryButton = () => {
  return (
    <div className="mt-9 flex flex-wrap justify-center gap-3">
      <Button
        size="lg"
        className="rounded-full px-7 shadow-sm"
        onClick={() =>
          document
            .getElementById("contact-form")
            ?.scrollIntoView({ behavior: "smooth" })
        }
      >
        Send an Enquiry
        <ArrowRight className="ml-2 size-4" />
      </Button>

      <a
        href={mapUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-10 items-center justify-center rounded-full border border-border bg-card px-6 text-sm font-medium transition-colors hover:bg-muted"
      >
        <MapPin className="mr-2 size-4" />
        Find Our School
      </a>
    </div>
  );
};
