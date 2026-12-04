import React from "react";
import { Phone } from "lucide-react";
import { env, email, phone, whatsapp } from "./content";

export function ContactLinks({ message, compact = false }) {
  const links = [
    [email && "mailto:" + email, email, "/gmail.svg", "Email " + email],
    [!compact && phone && "tel:" + phone, phone, null, "Call " + phone],
    [whatsapp(env.VITE_WHATSAPP_NUMBER || "+918088251928", message), "WhatsApp", "/whatsapp.svg", "Message Siddhi Tech on WhatsApp"],
  ];
  return (
    <div className={"contact-links" + (compact ? " contact-links-compact" : "")}>
      {links.filter(([url]) => url).map(([url, label, iconSrc, description]) => (
        <a key={url} href={url} aria-label={compact ? description : undefined} title={compact ? description : undefined}>
          {iconSrc ? (
            <img src={iconSrc} width="24" height="24" alt="" className="contact-brand-icon" />
          ) : (
            <Phone size={20} aria-hidden="true" />
          )}
          {!compact && <span>{label}</span>}
        </a>
      ))}
    </div>
  );
}
