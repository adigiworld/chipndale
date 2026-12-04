"use client";

import { useState, type FormEvent } from "react";
import { Send, CheckCircle2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export const ContactForm = () => {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // TODO: Send form data to your Supabase backend.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-primary/20 bg-secondary p-8 text-center">
        <CheckCircle2 className="mx-auto size-12 text-primary" />

        <h3 className="mt-4 font-heading text-xl font-bold text-foreground">
          Thank You!
        </h3>

        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          This is a demo confirmation. Connect Supabase to receive and store
          actual enquiries.
        </p>

        <Button
          type="button"
          variant="outline"
          className="mt-5 rounded-full"
          onClick={() => setSubmitted(false)}
        >
          Send Another Enquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="parentName" className="text-sm font-medium">
            Parent&apos;s Name *
          </label>
          <Input
            id="parentName"
            name="parentName"
            placeholder="Enter your name"
            required
            className="h-12 rounded-xl border-border bg-card"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="phone" className="text-sm font-medium">
            Phone Number *
          </label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            placeholder="Enter phone number"
            pattern="[0-9+\-\s()]{10,15}"
            required
            className="h-12 rounded-xl border-border bg-card"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="email" className="text-sm font-medium">
          Email Address
        </label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="Enter your email"
          className="h-12 rounded-xl border-border bg-card"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="childName" className="text-sm font-medium">
          Child&apos;s Name
        </label>
        <Input
          id="childName"
          name="childName"
          placeholder="Enter child's name"
          className="h-12 rounded-xl border-border bg-card"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="subject" className="text-sm font-medium">
          Enquiry Type *
        </label>
        <select
          id="subject"
          name="subject"
          required
          defaultValue=""
          className="h-12 w-full rounded-xl border border-input bg-card px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <option value="" disabled>
            Select enquiry type
          </option>
          <option value="admission">Admission Enquiry</option>
          <option value="programmes">Programmes & Activities</option>
          <option value="school-visit">School Visit</option>
          <option value="general">General Enquiry</option>
        </select>
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className="text-sm font-medium">
          Your Message *
        </label>
        <Textarea
          id="message"
          name="message"
          placeholder="How can we help you?"
          required
          rows={5}
          className="resize-none rounded-xl border-border bg-card"
        />
      </div>

      <Button type="submit" className="h-12 w-full rounded-full">
        Send Enquiry
        <Send className="ml-2 size-4" />
      </Button>

      <p className="text-center text-xs leading-5 text-muted-foreground">
        Your information will only be used to respond to your enquiry.
      </p>
    </form>
  );
};
