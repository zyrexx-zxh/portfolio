import { contact, profile } from "@/data/site";
import { Mail, Send, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-line/60 px-6 py-10">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <p className="font-mono">
          © {new Date().getFullYear()} {profile.name}. All systems operational.
        </p>
        <div className="flex flex-wrap gap-5 font-mono">
          <a
            href={`mailto:${contact.email}`}
            className="flex items-center gap-2 transition-colors hover:text-signal"
          >
            <Mail className="h-4 w-4" /> {contact.email}
          </a>
          <a
            href={contact.telegramUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 transition-colors hover:text-signal"
          >
            <Send className="h-4 w-4" /> {contact.telegram}
          </a>
          <a
            href={`https://wa.me/${contact.whatsapp.replace("+", "")}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 transition-colors hover:text-signal"
          >
            <Phone className="h-4 w-4" /> {contact.whatsappDisplay}
          </a>
        </div>
      </div>
    </footer>
  );
}
