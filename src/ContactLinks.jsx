import React from "react";
import { Mail, Phone } from "lucide-react";
import { IconBrandWhatsapp } from "@tabler/icons-react";
import { env, email, phone, whatsapp } from "./content";

export function ContactLinks({ message, compact = false }) {
  const links = [
    [email && "mailto:" + email, email, Mail, "Email " + email],
    [!compact && phone && "tel:" + phone, phone, Phone, "Call " + phone],
    [whatsapp(env.VITE_WHATSAPP_NUMBER || "+918088251928", message), "WhatsApp", IconBrandWhatsapp, "Message Siddhi Tech on WhatsApp"],
  ];
  return (
    <div className={"contact-links" + (compact ? " contact-links-compact" : "")}>
      {links.filter(([url]) => url).map(([url, label, Icon, description]) => (
        <a key={url} href={url} aria-label={compact ? description : undefined} title={compact ? description : undefined}>
          <Icon size={20} aria-hidden="true" />
          {!compact && <span>{label}</span>}
        </a>
      ))}
    </div>
  );
}
