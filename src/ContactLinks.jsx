import React from "react";
import { Phone } from "lucide-react";
import { env, email, phone, whatsapp, socialProfiles } from "./content";

const socialIcons = {
  X: <img src="/x.svg" width="23" height="23" alt="" className="contact-brand-icon contact-brand-x" />,
  Reddit: <img src="/reddit.png" width="24" height="24" alt="" className="contact-brand-icon" />,
  Instagram: <img src="/instagram.svg" width="24" height="24" alt="" className="contact-brand-icon" />,
};

export function ContactLinks({ message, compact = false }) {
  const links = [
    { url: email && "mailto:" + email, label: email, description: "Email " + email, icon: <img src="/gmail.svg" width="24" height="24" alt="" className="contact-brand-icon" /> },
    { url: !compact && phone && "tel:" + phone, label: phone, description: "Call " + phone, icon: <Phone size={20} aria-hidden="true" /> },
    { url: whatsapp(env.VITE_WHATSAPP_NUMBER || "+918088251928", message), label: "WhatsApp", description: "Message Siddhi Tech on WhatsApp", icon: <img src="/whatsapp.svg" width="24" height="24" alt="" className="contact-brand-icon" /> },
    ...socialProfiles.map(({ name, url }) => ({ url, label: name, description: "Visit Siddhi Tech on " + name, icon: socialIcons[name] })),
  ];
  return (
    <div className={"contact-links" + (compact ? " contact-links-compact" : "")}>
      {links.filter(({ url }) => url).map(({ url, description, icon }) => (
        <a key={url} href={url} aria-label={description} title={description}>
          {icon}
        </a>
      ))}
    </div>
  );
}
