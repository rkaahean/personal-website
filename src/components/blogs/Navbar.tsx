import {
  GitHubLogoIcon,
  LinkedInLogoIcon,
  TwitterLogoIcon,
} from "@radix-ui/react-icons";

const links = [
  { href: "https://www.github.com/rkaahean", label: "GitHub", Icon: GitHubLogoIcon },
  { href: "https://x.com/rkaahean", label: "X (Twitter)", Icon: TwitterLogoIcon },
  {
    href: "https://www.linkedin.com/in/ranjansrinivas/",
    label: "LinkedIn",
    Icon: LinkedInLogoIcon,
  },
];

export default function Navbar() {
  return (
    <nav className="my-4 flex h-12 w-full items-center justify-center gap-5">
      {links.map(({ href, label, Icon }) => (
        <a
          key={href}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne"
        >
          <Icon className="h-6 w-6" />
        </a>
      ))}
      <a
        href="/rss.xml"
        className="rounded-sm text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne"
      >
        RSS
      </a>
    </nav>
  );
}
