// "use client";

import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Heart,
  Sparkles,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ContactForm } from "@/components/contact/contact-form";
import { AddressMap } from "@/components/contact/google-map";
import { EnquiryButton } from "@/components/contact/enquiry-button";

const contactDetails = [
  {
    icon: MapPin,
    title: "Our Location",
    description: "F-12/8-A, Jogabai Ext, Jamia Nagar, Okhla, New Delhi, India",
    color: "bg-secondary text-primary",
  },
  {
    icon: Phone,
    title: "Call Us",
    description: "Contact our admission team",
    color: "bg-[#FCE8E5] text-[#F28482]",
  },
  {
    icon: Mail,
    title: "Email Us",
    description: "Send us your questions",
    color: "bg-[#FFF0D5] text-[#B8872D]",
  },
  {
    icon: Clock,
    title: "Office Hours",
    description: "Monday – Saturday, 9 AM – 5 PM",
    color: "bg-[#E6F3F9] text-[#5B9FC0]",
  },
];

const faqs = [
  {
    question: "How can I enrol my child?",
    answer:
      "Submit an enquiry through our contact form. Our admission team will guide you through the process.",
  },
  {
    question: "Can parents visit the preschool?",
    answer:
      "Yes! Contact us to arrange a visit and explore our learning environment.",
  },
  {
    question: "How can I know about programmes?",
    answer:
      "Visit our Programmes page or contact our team for information about classes and activities.",
  },
];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#FFFAF1] px-4 py-20 sm:py-28">
        <div className="pointer-events-none absolute -left-20 -top-20 size-64 rounded-full bg-[#FCE8E5]/70 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -right-20 size-72 rounded-full bg-[#E5F3E8] blur-3xl" />

        <div className="relative mx-auto max-w-4xl text-center">
          <Badge className="mb-6 rounded-full border-0 bg-[#E5F3E8] px-5 py-2 text-[#477D5A] hover:bg-[#E5F3E8]">
            <Heart className="mr-2 size-4" />
            We&apos;d Love to Hear From You
          </Badge>

          <h1 className="font-heading text-4xl font-extrabold tracking-tight text-[#354B3C] sm:text-5xl md:text-6xl">
            Let&apos;s Connect!
            <span className="mt-2 block text-primary">
              Your Child&apos;s Happy Journey Starts Here.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
            Have questions about admissions, programmes or activities? Our
            friendly team is always happy to help your family.
          </p>

          {/* Send Enquiry Button */}
          <EnquiryButton />
        </div>
      </section>

      {/* CONTACT INFORMATION */}
      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <Badge variant="outline" className="mb-3 rounded-full">
              Get In Touch
            </Badge>

            <h2 className="font-heading text-3xl font-bold sm:text-4xl">
              We&apos;re Just a Message Away
            </h2>

            <p className="mt-3 text-muted-foreground">
              Choose the easiest way to connect with our team.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {contactDetails.map((item) => {
              const Icon = item.icon;

              return (
                <Card
                  key={item.title}
                  className="rounded-2xl border-border/60 bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
                >
                  <CardContent className="p-6">
                    <div
                      className={`mb-5 flex size-12 items-center justify-center rounded-xl ${item.color}`}
                    >
                      <Icon className="size-6" />
                    </div>

                    <h3 className="font-heading text-lg font-bold">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-muted-foreground">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* FORM + LOCATION */}
      <section className="bg-[#FFFAF1] px-4 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
          <div id="contact-form" className="scroll-mt-24">
            <Badge className="mb-4 rounded-full border-0 bg-[#FCE8E5] text-[#C66A68] hover:bg-[#FCE8E5]">
              <Sparkles className="mr-2 size-4" />
              Let&apos;s Talk
            </Badge>

            <h2 className="font-heading text-3xl font-bold text-[#354B3C] sm:text-4xl">
              Send Us a Message
            </h2>

            <p className="mt-4 leading-7 text-muted-foreground">
              Tell us how we can help. Fill out the form and our team will get
              back to you.
            </p>

            <div className="mt-8">
              <ContactForm />
            </div>
          </div>

          <div>
            <h2 className="font-heading text-3xl font-bold text-[#354B3C]">
              Come Say Hello!
            </h2>

            <p className="mt-3 leading-7 text-muted-foreground">
              We&apos;d love to welcome you and introduce you to our preschool
              environment.
            </p>

            {/* Google Map & Address */}
            <AddressMap />
          </div>
        </div>
      </section>

      {/* WHATSAPP CTA */}
      <section className="px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl bg-primary px-6 py-14 text-center text-primary-foreground sm:px-12">
          <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-2xl bg-white/20">
            <MessageCircle className="size-7" />
          </div>

          <h2 className="font-heading text-3xl font-extrabold sm:text-4xl">
            Let&apos;s Chat on WhatsApp!
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-primary-foreground/85">
            Get quick answers about admissions, programmes and school visits.
            Our team is happy to assist you.
          </p>

          <a
            href="https://wa.me/919720679868"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-white px-7 py-3 font-semibold text-[#477D5A] transition-colors hover:bg-[#FFF0D5]"
          >
            <MessageCircle className="mr-2 size-4" />
            Chat With Us
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 pb-20">
        <div className="mx-auto max-w-3xl">
          <div className="mb-10 text-center">
            <Badge variant="outline" className="mb-3 rounded-full">
              FAQs
            </Badge>

            <h2 className="font-heading text-3xl font-bold sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq) => (
              <Card
                key={faq.question}
                className="rounded-2xl border-border/60 bg-card shadow-sm"
              >
                <CardContent className="p-6">
                  <h3 className="font-heading font-bold">{faq.question}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">
                    {faq.answer}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
