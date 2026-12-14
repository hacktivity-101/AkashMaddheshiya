import { ArrowUpRight, Mail, Phone } from "lucide-react";

const GitHubMark = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.55v-2c-3.22.7-3.9-1.36-3.9-1.36-.53-1.35-1.29-1.71-1.29-1.71-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.71 1.25 3.37.96.1-.75.4-1.25.73-1.54-2.57-.29-5.28-1.29-5.28-5.74 0-1.27.45-2.3 1.19-3.11-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.17 1.19a11 11 0 0 1 5.77 0c2.2-1.5 3.17-1.19 3.17-1.19.63 1.59.23 2.77.11 3.06.74.81 1.19 1.84 1.19 3.11 0 4.46-2.71 5.44-5.29 5.73.42.36.79 1.07.79 2.15v3.18c0 .3.21.66.8.55A11.5 11.5 0 0 0 12 .5z" />
  </svg>
);

const LinkedInMark = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M6.35 8.72H2.9v11.1h3.45V8.72ZM4.63 3.2a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM20.9 13.4c0-3.55-1.89-5.2-4.41-5.2-2.03 0-2.94 1.11-3.45 1.89V8.73H9.58v11.1h3.46v-5.5c0-1.45.27-2.85 2.07-2.85 1.78 0 1.8 1.65 1.8 2.94v5.4h3.45z" />
  </svg>
);

const CONTACT_LINKS = [
  {
    href: "https://github.com/hacktivity-101",
    label: "GitHub",
    buttonLabel: "GitHub",
    Icon: GitHubMark,
    external: true,
  },
  {
    href: "https://www.linkedin.com/in/akashmaddheshiya",
    label: "LinkedIn",
    buttonLabel: "LinkedIn",
    Icon: LinkedInMark,
    external: true,
  },
  {
    href: "mailto:maddyakash2136@gmail.com",
    label: "Email",
    buttonLabel: "Send Email",
    Icon: Mail,
  },
  {
    href: "tel:+917080675701",
    label: "Call +91 70806 75701",
    buttonLabel: "Call",
    Icon: Phone,
  },
];

const ContactIconLinks = ({ variant = "icons" }) => {
  const links =
    variant === "buttons"
      ? [...CONTACT_LINKS].sort((a, b) => {
          const order = ["Send Email", "GitHub", "LinkedIn", "Call"];
          return order.indexOf(a.buttonLabel) - order.indexOf(b.buttonLabel);
        })
      : CONTACT_LINKS;

  return (
    <>
      {links.map(({ href, label, buttonLabel, Icon, external }) => (
        <a
          key={label}
          href={href}
          className={
            variant === "buttons"
              ? "contact-action-link" +
                (buttonLabel === "Send Email" ? " contact-action-link--primary" : "")
              : "contact-icon-link"
          }
          aria-label={
            variant === "buttons" && buttonLabel === "Send Email"
              ? "Send email to Akash Maddheshiya"
              : label
          }
          title={label}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
        >
          {variant === "buttons" ? (
            <>
              <span>{buttonLabel}</span>
              <ArrowUpRight
                size={18}
                strokeWidth={2}
                aria-hidden="true"
                focusable="false"
              />
            </>
          ) : (
            <Icon size={19} strokeWidth={2.2} aria-hidden="true" focusable="false" />
          )}
        </a>
      ))}
    </>
  );
};

export default ContactIconLinks;
