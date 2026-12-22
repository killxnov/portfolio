import { FaEnvelope, FaGithub, FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa6";

const contacts = [
  { label: "GitHub", href: "https://github.com/killxnov", Icon: FaGithub },
  { label: "Instagram", href: "https://www.instagram.com/blxodied/", Icon: FaInstagram },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/bdans/", Icon: FaLinkedin },
  { label: "WhatsApp", href: "https://wa.me/5551995225470", Icon: FaWhatsapp },
  { label: "E-mail", href: "mailto:danielbatistads89@gmail.com", Icon: FaEnvelope },
];

export function SocialLinks({ className = "", includeEmail = true }) {
  return (
    <nav className={`social-links ${className}`} aria-label="Redes sociais e contato">
      {contacts.filter(({ label }) => includeEmail || label !== "E-mail").map(({ label, href, Icon }) => (
        <a key={label} href={href} aria-label={label} title={label}
          target={href.startsWith("https:") ? "_blank" : undefined} rel="noreferrer">
          <Icon aria-hidden="true" />
        </a>
      ))}
    </nav>
  );
}
