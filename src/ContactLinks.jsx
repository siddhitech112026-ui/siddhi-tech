import React from "react";
import { env, email, phone, whatsapp, safeUrl } from "./content";
export function ContactLinks({ message }) {
  const links = [
    [email && "mailto:" + email, email],
    [phone && "tel:" + phone, phone],
    [whatsapp(env.VITE_WHATSAPP_NUMBER, message), "WhatsApp"],
    [safeUrl(env.VITE_CALENDLY_URL), "Book a consultation"],
  ];
  return (
    <div className="contact-links">
      {links
        .filter(([url]) => url)
        .map(([url, label]) => (
          <a key={url} href={url}>
            {label}
          </a>
        ))}
    </div>
  );
}
