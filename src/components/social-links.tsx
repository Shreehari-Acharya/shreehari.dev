import type { ComponentType } from "react";
import type { IconProps } from "../lib/types";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import social from "../contents/social.json";

interface Link {
  label: string;
  href: string;
  Icon: ComponentType<IconProps>;
}

const links: Link[] = [
  {
    label: "GitHub",
    href: social.github,
    Icon: FaGithub,
  },
  {
    label: "X",
    href: social.x,
    Icon: FaXTwitter,
  },
  {
    label: "LinkedIn",
    href: social.linkedin,
    Icon: FaLinkedin,
  },
  {
    label: "Email",
    href: social.mail,
    Icon: FaEnvelope,
  },
];

export function SocialLinks() {
  return (
    <nav className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1" aria-label="Social links">
      {links.map(({ label, href, Icon }) => (
        <a
          key={label}
          className="inline-flex min-h-11 min-w-11 items-center gap-1.5 rounded-sm text-xs text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2"
          href={href}
          aria-label={label}
          target={href.startsWith("mailto:") ? undefined : "_blank"}
          rel={href.startsWith("mailto:") ? undefined : "noreferrer"}
        >
          <Icon className="size-4" aria-hidden={true} />
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
}
