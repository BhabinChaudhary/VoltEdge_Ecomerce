import type { Metadata } from "next";
import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { ContactForm } from "@/components/contact/contact-form";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with VoltEdge customer support. We are here to help with orders, products, and service.",
};

const contactInfo = [
  { icon: Phone, label: "Phone", value: "1-800-VOLT-EDGE" },
  { icon: Mail, label: "Email", value: "hello@voltedge.com" },
  { icon: MapPin, label: "Address", value: "1200 Innovation Drive, San Francisco, CA" },
  { icon: Clock, label: "Hours", value: "Mon–Fri 8am–8pm PT" },
];

export default function ContactPage() {
  return (
    <div className="container mx-auto px-4 py-10 lg:py-16">
      <SectionHeading
        eyebrow="Get in Touch"
        title="We are here to help"
        description="Questions about products, orders, or installation? Our appliance specialists are ready to assist."
        className="mb-12"
      />

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-6">
          {contactInfo.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex gap-4 glass-card rounded-2xl p-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Icon className="h-5 w-5" aria-hidden />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{label}</p>
                <p className="font-medium">{value}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="glass-card rounded-2xl p-6 lg:p-8">
          <h2 className="text-lg font-semibold mb-6">Send us a message</h2>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
