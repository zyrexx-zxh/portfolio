import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";
import { contact } from "@/data/site";
import { Mail, Send, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact | Claxen",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <SectionHeading
        eyebrow="get-in-touch"
        title="Contact"
        description="Send a message below, or reach out directly — whichever's faster for you."
      />

      <div className="grid gap-8 md:grid-cols-2">
        <div className="card p-6">
          <ContactForm />
        </div>

        <div className="space-y-4">
          <a
            href={`mailto:${contact.email}`}
            className="card flex items-center gap-4 p-5 transition-colors hover:border-signal/50"
          >
            <Mail className="h-5 w-5 text-signal" />
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-muted">
                email
              </p>
              <p className="text-ink">{contact.email}</p>
            </div>
          </a>

          <a
            href={contact.telegramUrl}
            target="_blank"
            rel="noreferrer"
            className="card flex items-center gap-4 p-5 transition-colors hover:border-signal/50"
          >
            <Send className="h-5 w-5 text-signal" />
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-muted">
                telegram
              </p>
              <p className="text-ink">{contact.telegram}</p>
            </div>
          </a>

          <a
            href={`https://wa.me/${contact.whatsapp.replace("+", "")}`}
            target="_blank"
            rel="noreferrer"
            className="card flex items-center gap-4 p-5 transition-colors hover:border-signal/50"
          >
            <Phone className="h-5 w-5 text-signal" />
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-muted">
                whatsapp
              </p>
              <p className="text-ink">{contact.whatsappDisplay}</p>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}
