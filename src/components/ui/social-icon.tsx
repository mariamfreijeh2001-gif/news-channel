import { Globe, MessageCircle, AtSign, Send } from 'lucide-react';

type P = React.SVGProps<SVGSVGElement>;
const base = (props: P) => ({ viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': true as const, ...props });

/* Brand marks drawn inline (lucide dropped brand icons). Paths are simplified, licence-free outlines. */
function XIcon(props: P) {
  return (
    <svg {...base(props)}>
      <path d="M18.244 2H21.5l-7.5 8.57L22.8 22h-6.9l-5.4-7.06L4.3 22H1l8.03-9.18L1.2 2h7.07l4.88 6.45L18.24 2Zm-1.21 18h1.9L7.05 3.9H5.02L17.03 20Z" />
    </svg>
  );
}
function LinkedinIcon(props: P) {
  return (
    <svg {...base(props)}>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5.4c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V21h-4V9Z" />
    </svg>
  );
}
function FacebookIcon(props: P) {
  return (
    <svg {...base(props)}>
      <path d="M13.5 21v-7h2.4l.4-3h-2.8V9.2c0-.9.3-1.5 1.5-1.5h1.4V5.1c-.3 0-1.1-.1-2.1-.1-2.1 0-3.6 1.3-3.6 3.7V11H8.2v3h2.5v7h2.8Z" />
    </svg>
  );
}
function InstagramIcon(props: P) {
  return (
    <svg {...base(props)} fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}
function YoutubeIcon(props: P) {
  return (
    <svg {...base(props)}>
      <path d="M22.5 7.2a2.8 2.8 0 0 0-2-2C18.8 4.8 12 4.8 12 4.8s-6.8 0-8.5.4a2.8 2.8 0 0 0-2 2C1 8.9 1 12 1 12s0 3.1.5 4.8a2.8 2.8 0 0 0 2 2c1.7.4 8.5.4 8.5.4s6.8 0 8.5-.4a2.8 2.8 0 0 0 2-2c.5-1.7.5-4.8.5-4.8s0-3.1-.5-4.8ZM9.8 15.1V8.9l5.7 3.1-5.7 3.1Z" />
    </svg>
  );
}

export function SocialIcon({ platform, className }: { platform: string; className?: string }) {
  switch (platform) {
    case 'linkedin':
      return <LinkedinIcon className={className} />;
    case 'instagram':
      return <InstagramIcon className={className} />;
    case 'facebook':
      return <FacebookIcon className={className} />;
    case 'x':
    case 'twitter':
      return <XIcon className={className} />;
    case 'youtube':
      return <YoutubeIcon className={className} />;
    case 'whatsapp':
      return <MessageCircle className={className} aria-hidden="true" />;
    case 'threads':
      return <AtSign className={className} aria-hidden="true" />;
    case 'telegram':
      return <Send className={className} aria-hidden="true" />;
    default:
      return <Globe className={className} aria-hidden="true" />;
  }
}
