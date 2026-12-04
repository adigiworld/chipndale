import { ArrowRight, Clock, MapPin } from "lucide-react";
import { Card, CardContent } from "../ui/card";

const mapUrl =
  "https://www.google.com/maps/search/?api=1&query=F-12%2F8-A%2C+Jogabai+Extension%2C+Jamia+Nagar%2C+Okhla%2C+New+Delhi%2C+India";

export const AddressMap = () => {
  return (
    <Card className="mt-7 overflow-hidden rounded-3xl border-border/60 shadow-sm">
      <div className="flex min-h-72 items-center justify-center bg-[#E5F3E8] p-8">
        <div className="max-w-xs text-center">
          <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-2xl bg-card text-primary shadow-sm">
            <MapPin className="size-8" />
          </div>

          <h3 className="font-heading text-2xl font-extrabold text-[#354B3C]">
            Chip & Dale Preschool
          </h3>

          <p className="mt-3 text-sm leading-6 text-[#52705C]">
            F-12/8-A, Jogabai Ext, Jamia Nagar,
            <br />
            Okhla, New Delhi, India
          </p>

          <a
            href={mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center text-sm font-semibold text-primary hover:underline"
          >
            Open Google Maps
            <ArrowRight className="ml-2 size-4" />
          </a>
        </div>
      </div>

      <CardContent className="space-y-6 p-6">
        <div className="flex gap-3">
          <MapPin className="mt-1 size-5 shrink-0 text-primary" />
          <div>
            <h3 className="font-semibold">Our Address</h3>
            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              F-12/8-A, Jogabai Ext, Jamia Nagar, Okhla, New Delhi, India
            </p>
          </div>
        </div>

        <div className="flex gap-3">
          <Clock className="mt-1 size-5 shrink-0 text-primary" />
          <div>
            <h3 className="font-semibold">Visiting Hours</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Monday - Saturday, 9 AM - 5 PM
            </p>
          </div>
        </div>

        <a
          href={mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/80"
        >
          Get Directions
          <ArrowRight className="ml-2 size-4" />
        </a>
      </CardContent>
    </Card>
  );
};
