interface TechLogoProps {
  name: string;
  className?: string;
}

export default function TechLogo({
  name,
  className = "size-5",
}: TechLogoProps) {
  switch (name) {
    case "Linux":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path
            d="M12 2.5c-2.6 0-4.2 2-4.2 4.9 0 1.4.3 2.5-.6 3.7-1.1 1.4-2.3 3-2.3 5.1 0 2.5 1.8 4.1 4.1 4.4.7.6 1.8.9 3 .9s2.3-.3 3-.9c2.3-.3 4.1-1.9 4.1-4.4 0-2.1-1.2-3.7-2.3-5.1-.9-1.2-.6-2.3-.6-3.7 0-2.9-1.6-4.9-4.2-4.9Z"
            fill="#18181b"
          />
          <ellipse cx="12" cy="14.5" rx="3.4" ry="4.4" fill="#faf9f6" />
          <circle cx="10.4" cy="7" r="0.9" fill="#faf9f6" />
          <circle cx="13.6" cy="7" r="0.9" fill="#faf9f6" />
          <path d="M9.8 8.8h4.4l-2.2 1.8-2.2-1.8Z" fill="#f59e0b" />
          <ellipse cx="8.6" cy="20.4" rx="2.1" ry="1.1" fill="#f59e0b" />
          <ellipse cx="15.4" cy="20.4" rx="2.1" ry="1.1" fill="#f59e0b" />
        </svg>
      );

    case "Docker":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path
            d="M10.8 5.2h2.2v2.1h-2.2V5.2Zm-2.7 2.6h2.2v2.1H8.1V7.8Zm2.7 0h2.2v2.1h-2.2V7.8Zm2.7 0h2.2v2.1h-2.2V7.8Zm-8.1 2.6h2.2v2.1H5.4v-2.1Zm2.7 0h2.2v2.1H8.1v-2.1Zm2.7 0h2.2v2.1h-2.2v-2.1Zm2.7 0h2.2v2.1h-2.2v-2.1Zm8.6.5c-.5-.4-1.7-.5-2.6-.3-.2-.9-.7-1.6-1.5-2.2l-.5-.4-.4.5c-.5.7-.7 1.8-.5 2.7.1.5.4 1 .8 1.3H3.1l-.1.7c-.2 1.8.4 3.6 1.7 4.8 1.3 1.2 3.1 1.7 5.4 1.7 4.8 0 8.4-2.1 10-6 .7 0 2.1 0 2.8-1.4.1-.1.2-.4.3-.6l-.3-.3-.8-.5Z"
            fill="#2496ED"
          />
        </svg>
      );

    case "Kubernetes":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path
            d="M12 2.2 3.8 6.2l-2 9 5.7 7h9l5.7-7-2-9L12 2.2Z"
            fill="#326CE5"
          />
          <circle cx="12" cy="12" r="4.6" fill="none" stroke="#fff" strokeWidth="1.4" />
          <circle cx="12" cy="12" r="1.4" fill="#fff" />
          <path
            d="M12 5.4v2.3M12 16.3v2.3M5.8 9.9l2.1.8M16.1 13.3l2.1.8M5.8 14.1l2.1-.8M16.1 10.7l2.1-.8M8.4 17.3l1.4-1.8M14.2 8.5l1.4-1.8"
            stroke="#fff"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
      );

    case "AWS":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path
            d="M6.4 11.4c0 .4 0 .7.1.9.1.2.2.4.3.6.1.1.1.2.1.2 0 .1-.1.2-.2.2l-.6.4c-.1.1-.2.1-.3.1-.1 0-.2-.1-.3-.2-.2-.2-.3-.4-.4-.6-.1-.2-.2-.4-.3-.7-.7.8-1.6 1.2-2.7 1.2-.8 0-1.4-.2-1.8-.6-.4-.4-.7-1-.7-1.7 0-.8.3-1.4.8-1.8.6-.5 1.3-.7 2.2-.7.3 0 .6 0 1 .1.3.1.7.1 1 .2v-.7c0-.7-.1-1.1-.4-1.4-.3-.3-.8-.4-1.5-.4-.3 0-.7 0-1 .1-.3.1-.7.2-1 .3-.1.1-.2.1-.3.1-.1 0-.2-.1-.2-.3v-.4c0-.2 0-.3.1-.3.1-.1.2-.1.3-.2.3-.2.7-.3 1.1-.4.4-.1.9-.1 1.3-.1 1 0 1.8.2 2.2.7.5.5.7 1.2.7 2.2v2.9Zm-3.8 1.2c.3 0 .6-.1 1-.2.3-.1.6-.3.9-.6.1-.2.2-.4.3-.6.1-.2.1-.5.1-.8v-.4c-.3-.1-.5-.1-.8-.2-.3 0-.5-.1-.8-.1-.6 0-1 .1-1.3.3-.3.2-.4.5-.4 1 0 .4.1.7.3.9.2.2.4.3.7.3Zm7.2.7c-.2 0-.3 0-.3-.1-.1-.1-.1-.2-.2-.3L7.5 6.9c-.1-.2-.1-.3-.1-.4 0-.1.1-.2.2-.2h.9c.2 0 .3 0 .3.1.1.1.1.2.2.3l1.3 5 1.2-5c0-.2.1-.3.2-.3.1-.1.2-.1.3-.1h.7c.2 0 .3 0 .3.1.1.1.1.2.2.3l1.2 5 1.3-5c0-.2.1-.3.2-.3.1-.1.2-.1.3-.1h.8c.2 0 .2.1.2.2 0 .1 0 .2-.1.4l-1.9 6c0 .2-.1.3-.2.3-.1.1-.2.1-.3.1h-.8c-.2 0-.3 0-.3-.1-.1-.1-.1-.2-.2-.3l-1.1-4.8-1.1 4.8c0 .2-.1.3-.2.3-.1.1-.2.1-.3.1h-.8Z"
            fill="#232F3E"
          />
          <path
            d="M19.5 13.5c-.5 0-1-.1-1.4-.2-.4-.1-.8-.2-1-.4-.1-.1-.2-.2-.2-.2 0-.1 0-.1-.1-.2v-.4c0-.2.1-.3.2-.3.1 0 .1 0 .2.1.1 0 .2.1.3.1.3.1.6.2.9.3.3.1.6.1.9.1.5 0 .9-.1 1.2-.3.3-.2.4-.5.4-.8 0-.2-.1-.4-.2-.6-.2-.2-.5-.3-.9-.5l-1.3-.4c-.6-.2-1.1-.5-1.4-.9-.3-.4-.4-.8-.4-1.3 0-.4.1-.7.2-1 .2-.3.4-.5.6-.7.3-.2.6-.3.9-.4.4-.1.7-.1 1.1-.1.2 0 .4 0 .6 0 .2 0 .4.1.6.1.2 0 .3.1.5.1.1.1.3.1.3.2.1.1.2.1.2.2 0 .1.1.2.1.3v.4c0 .2-.1.3-.2.3-.1 0-.2 0-.4-.1-.5-.2-1-.3-1.6-.3-.5 0-.8.1-1.1.2-.2.2-.4.4-.4.7 0 .2.1.4.3.6.2.2.5.3 1 .5l1.2.4c.6.2 1.1.5 1.4.8.3.3.4.8.4 1.2 0 .4-.1.7-.2 1.1-.2.3-.4.6-.7.8-.3.2-.6.4-1 .5-.4.1-.8.2-1.2.2Z"
            fill="#232F3E"
          />
          <path
            d="M21.2 16.4c-2.6 1.9-6.3 2.9-9.5 2.9-4.5 0-8.6-1.7-11.6-4.4-.2-.2 0-.5.3-.3 3.3 1.9 7.4 3.1 11.6 3.1 2.9 0 6-.6 8.9-1.8.4-.2.8.3.3.5Z"
            fill="#FF9900"
          />
          <path
            d="M22.3 15.1c-.3-.4-2.2-.2-3-.1-.2 0-.3-.2-.1-.3 1.5-1 3.9-.7 4.2-.4.3.4-.1 2.8-1.5 3.9-.2.2-.4.1-.3-.1.3-.8 1-2.5.7-3Z"
            fill="#FF9900"
          />
        </svg>
      );

    case "Google Cloud":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path
            d="M15.6 10.1a5.4 5.4 0 0 0-9.9 1.1A4.2 4.2 0 0 0 6.5 19h11a3.8 3.8 0 0 0 .8-7.5 5.4 5.4 0 0 0-2.7-1.4Z"
            fill="#4285F4"
          />
          <path d="M12 5a5.4 5.4 0 0 1 4.9 3.1l-2.6 2.1A2.7 2.7 0 0 0 12 8.4V5Z" fill="#EA4335" />
          <path d="M7.1 8.1A5.4 5.4 0 0 1 12 5v3.4c-1 0-1.9.5-2.4 1.3L7.1 8.1Z" fill="#FBBC05" />
          <path d="M6.5 19a4.2 4.2 0 0 1-.8-7.8l2.5 1.6a2.1 2.1 0 0 0 .8 3.7H17.5V19h-11Z" fill="#34A853" />
        </svg>
      );

    case "Terraform":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <polygon points="8.6,2.2 14.3,5.5 14.3,12 8.6,8.7" fill="#7B42BC" />
          <polygon points="15.1,5.5 20.8,2.2 20.8,8.7 15.1,12" fill="#5C4EE5" />
          <polygon points="8.6,9.5 14.3,12.8 14.3,19.3 8.6,16" fill="#7B42BC" />
          <polygon points="2.2,5.8 7.9,9.1 7.9,15.6 2.2,12.3" fill="#7B42BC" />
          <polygon points="8.6,16.8 14.3,20.1 14.3,22.2 8.6,18.9" fill="#7B42BC" opacity="0.85" />
        </svg>
      );

    case "Ansible":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <circle cx="12" cy="12" r="9.8" fill="#18181b" />
          <path
            d="M12.2 6.3 7.6 17.5h1.8l1.7-4.3 4.7 3.7c.3.2.6.4.8.4.4 0 .6-.3.6-.7 0-.2-.1-.5-.2-.8l-4-9.5c-.2-.5-.4-.7-.8-.7-.4 0-.6.2-.8.7Zm.2 2.4 2.4 5.7-3.4-2.7 1-3Z"
            fill="#faf9f6"
          />
        </svg>
      );

    case "Jenkins":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <circle cx="12" cy="12" r="9.5" fill="#D33833" />
          <circle cx="12" cy="11" r="4.5" fill="#F0D6B7" />
          <path d="M8.5 8.5c0-2 1.6-3.2 3.5-3.2s3.5 1.2 3.5 3.2c-1-.7-2.2-1-3.5-1s-2.5.3-3.5 1Z" fill="#18181b" />
          <path d="m9.2 16.2 2.8-1.4 2.8 1.4-.6 2.3H9.8l-.6-2.3Z" fill="#18181b" />
          <circle cx="10.6" cy="10.8" r="0.7" fill="#18181b" />
          <circle cx="13.4" cy="10.8" r="0.7" fill="#18181b" />
        </svg>
      );

    case "GitLab CI":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path d="M12 21.2 15.6 10.1H8.4L12 21.2Z" fill="#E24329" />
          <path d="M12 21.2 8.4 10.1H3.2L12 21.2Z" fill="#FC6D26" />
          <path d="M3.2 10.1 2 13.9c-.1.4 0 .8.3 1l9.7 6.3-8.8-11.1Z" fill="#FCA326" />
          <path d="M3.2 10.1h5.2L6.2 3.2c-.1-.4-.6-.4-.8 0l-2.2 6.9Z" fill="#E24329" />
          <path d="M12 21.2 15.6 10.1h5.2L12 21.2Z" fill="#FC6D26" />
          <path d="M20.8 10.1 22 13.9c.1.4 0 .8-.3 1L12 21.2l8.8-11.1Z" fill="#FCA326" />
          <path d="M20.8 10.1h-5.2l2.2-6.9c.1-.4.6-.4.8 0l2.2 6.9Z" fill="#E24329" />
        </svg>
      );

    case "Git & GitHub":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path
            d="M21.4 11.1 12.9 2.6a1.3 1.3 0 0 0-1.8 0L9.3 4.4l2.2 2.2a1.5 1.5 0 0 1 1.9 1.9l2.1 2.1a1.5 1.5 0 1 1-.9.9l-2-2v5.2a1.5 1.5 0 1 1-1.2 0V9.4a1.5 1.5 0 0 1-.8-2L8.4 5.2l-5.8 5.9a1.3 1.3 0 0 0 0 1.8l8.5 8.5a1.3 1.3 0 0 0 1.8 0l8.5-8.5a1.3 1.3 0 0 0 0-1.8Z"
            fill="#F05032"
          />
        </svg>
      );

    case "Node.js":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path
            d="M12 2.2 3.4 7.1v9.8L12 21.8l8.6-4.9V7.1L12 2.2Z"
            fill="#339933"
          />
          <text
            x="12"
            y="14.5"
            textAnchor="middle"
            fontSize="7.5"
            fontWeight="700"
            fill="#ffffff"
            fontFamily="monospace"
          >
            JS
          </text>
        </svg>
      );

    case "TypeScript":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="#3178C6" />
          <text
            x="15.5"
            y="18.2"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="700"
            fill="#ffffff"
            fontFamily="sans-serif"
          >
            TS
          </text>
        </svg>
      );

    case "Express.js":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#18181b" />
          <text
            x="12"
            y="15.2"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="600"
            fill="#faf9f6"
            fontFamily="sans-serif"
          >
            ex
          </text>
        </svg>
      );

    case "Go":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <rect x="2.5" y="4.5" width="19" height="15" rx="7.5" fill="#00ADD8" />
          <text
            x="12"
            y="14.8"
            textAnchor="middle"
            fontSize="8.5"
            fontWeight="800"
            fill="#ffffff"
            fontFamily="sans-serif"
          >
            GO
          </text>
        </svg>
      );

    case "PostgreSQL":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path
            d="M16.7 5.2c-1.4-.9-3.2-.6-4.7.2-1.5-.8-3.3-1.1-4.7-.2-2 1.2-2.6 4.2-1.8 6.8.7 2.2 2.4 3.4 3.5 3.7-.2 1.2-.1 3 .7 3.7.7.7 1.8.4 2.1-.6.2-.8.1-2 .1-3 .5.1 1 .1 1.5 0 0 1-.1 2.2.1 3 .3 1 1.4 1.3 2.1.6.8-.7.9-2.5.7-3.7 1.1-.3 2.8-1.5 3.5-3.7.8-2.6.2-5.6-1.8-6.8Z"
            fill="#336791"
          />
          <circle cx="9.6" cy="9.8" r="1" fill="#ffffff" />
          <circle cx="14.4" cy="9.8" r="1" fill="#ffffff" />
        </svg>
      );

    case "MongoDB":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path
            d="M12 2.2s-5.2 4.7-5.2 10.6c0 4.1 2.7 6.8 4.6 7.8v1.6h1.2v-1.6c1.9-1 4.6-3.7 4.6-7.8C17.2 6.9 12 2.2 12 2.2Z"
            fill="#47A248"
          />
          <path d="M12 5.2v15.4" stroke="#e8f5e9" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );

    case "Redis":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <polygon points="12,14.5 21,18.2 12,21.8 3,18.2" fill="#A41E11" />
          <polygon points="12,10.2 21,13.8 12,17.4 3,13.8" fill="#D82C20" />
          <polygon points="12,5.8 21,9.4 12,13 3,9.4" fill="#EF4444" />
          <circle cx="12" cy="9.4" r="1.4" fill="#ffffff" />
        </svg>
      );

    case "Nginx":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path
            d="M12 2.2 3.4 7.1v9.8L12 21.8l8.6-4.9V7.1L12 2.2Z"
            fill="#009639"
          />
          <path
            d="M8.6 16.4V7.6l6.8 8.8V7.6"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "React.js":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <circle cx="12" cy="12" r="2.1" fill="#0891b2" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.2"
            ry="3.6"
            fill="none"
            stroke="#0891b2"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.2"
            ry="3.6"
            transform="rotate(60 12 12)"
            fill="none"
            stroke="#0891b2"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.2"
            ry="3.6"
            transform="rotate(120 12 12)"
            fill="none"
            stroke="#0891b2"
            strokeWidth="1.4"
          />
        </svg>
      );

    case "Next.js":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <circle cx="12" cy="12" r="9.8" fill="#18181b" />
          <path
            d="M8.5 16.5V7.8l7.8 10.3"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line
            x1="15.5"
            y1="7.8"
            x2="15.5"
            y2="13.6"
            stroke="#ffffff"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case "Tailwind CSS":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path
            d="M12 6.2c-2.7 0-4.4 1.3-5.1 4 1-1.3 2.2-1.8 3.6-1.5.8.2 1.3.8 2 1.4 1 1 2.2 2.2 4.6 2.2 2.7 0 4.4-1.3 5.1-4-1 1.3-2.2 1.8-3.6 1.5-.8-.2-1.3-.8-2-1.4-1-1-2.1-2.2-4.6-2.2ZM6.9 12.3c-2.7 0-4.4 1.3-5.1 4 1-1.3 2.2-1.8 3.6-1.5.8.2 1.3.8 2 1.4 1 1 2.2 2.2 4.6 2.2 2.7 0 4.4-1.3 5.1-4-1 1.3-2.2 1.8-3.6 1.5-.8-.2-1.3-.8-2-1.4-1-1-2.1-2.2-4.6-2.2Z"
            fill="#06B6D4"
          />
        </svg>
      );

    case "JavaScript":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="#F7DF1E" />
          <text
            x="15.4"
            y="18.2"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="800"
            fill="#18181b"
            fontFamily="sans-serif"
          >
            JS
          </text>
        </svg>
      );

    case "HTML5 & CSS3":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path d="M4 3h16l-1.5 16.5L12 21.5l-6.5-2L4 3Z" fill="#E34F26" />
          <path d="M12 4.5v15.4l5.2-1.6L18.4 4.5H12Z" fill="#EF652A" />
          <path
            d="M7.6 7.5h8.8l-.3 2.2H9.9l.2 2.2h5.8l-.5 4.8L12 17.8l-3.4-1.1-.2-2.4h2.2l.1 1.1 1.3.4 1.3-.4.2-1.8H8.1L7.6 7.5Z"
            fill="#ffffff"
          />
        </svg>
      );

    case "Motion & SVG":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#FACC15" />
          <path
            d="M6.5 15.5 10.2 8.5l2.8 4.4 2.8-4.4 1.7 7"
            fill="none"
            stroke="#18181b"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "Figma":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <path d="M8.5 3h3.5v6H8.5a3 3 0 0 1 0-6Z" fill="#F24E1E" />
          <path d="M12 3h3.5a3 3 0 0 1 0 6H12V3Z" fill="#FF7262" />
          <path d="M8.5 9H12v6H8.5a3 3 0 0 1 0-6Z" fill="#A259FF" />
          <circle cx="15" cy="12" r="3" fill="#1ABCFE" />
          <path d="M8.5 15H12v3a3 3 0 1 1-3.5-3Z" fill="#0ACF83" />
        </svg>
      );

    case "Accessibility":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" className={className}>
          <circle cx="12" cy="12" r="9.5" fill="#2563EB" />
          <circle cx="12" cy="7.2" r="1.4" fill="#ffffff" />
          <path
            d="M7 10.4h10M12 10.4v4.4M12 14.8l-2.4 4.2M12 14.8l2.4 4.2"
            stroke="#ffffff"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    default:
      return null;
  }
}
