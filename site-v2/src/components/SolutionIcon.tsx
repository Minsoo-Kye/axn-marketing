type Props = {
  name: string;
  className?: string;
};

// Minimal geometric icons that match PwC's clean, professional aesthetic.
export function SolutionIcon({ name, className = "h-7 w-7" }: Props) {
  const stroke = "currentColor";
  const common = {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke,
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    className,
  };

  switch (name) {
    case "enterprise":
      return (
        <svg {...common}>
          <path d="M3 21h18" />
          <path d="M5 21V7l7-4 7 4v14" />
          <path d="M9 21v-6h6v6" />
          <path d="M9 9h.01M12 9h.01M15 9h.01M9 12h.01M12 12h.01M15 12h.01" />
        </svg>
      );
    case "accounting":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M3 10h18" />
          <path d="M8 15h3" />
          <path d="M14 15h2" />
        </svg>
      );
    case "tax":
      return (
        <svg {...common}>
          <path d="M8 3h8l3 4v14H5V7z" />
          <path d="M9 13l6-6" />
          <circle cx="10" cy="11" r="1" />
          <circle cx="14" cy="15" r="1" />
        </svg>
      );
    case "document":
      return (
        <svg {...common}>
          <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
          <path d="M14 3v5h5" />
          <path d="M9 14h6M9 17h4" />
        </svg>
      );
    case "lease":
      return (
        <svg {...common}>
          <path d="M3 9l9-6 9 6v12H3z" />
          <path d="M9 21V12h6v9" />
        </svg>
      );
    case "products":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
      );
    // ===== Robotic =====
    case "reporting":
      return (
        <svg {...common}>
          <rect x="4" y="3" width="16" height="18" rx="2" />
          <path d="M8 8h8M8 12h8M8 16h5" />
        </svg>
      );
    case "xbrl":
      return (
        <svg {...common}>
          <path d="M4 4h16v16H4z" />
          <path d="M8 8l4 4-4 4M16 8l-4 4 4 4" />
        </svg>
      );
    case "setup":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="3" />
          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
        </svg>
      );
    case "disclosure":
      return (
        <svg {...common}>
          <path d="M3 21h18M5 21V8l7-5 7 5v13" />
          <path d="M9 21v-6h6v6M10 11h4" />
        </svg>
      );
    case "group":
      return (
        <svg {...common}>
          <circle cx="6" cy="8" r="3" />
          <circle cx="18" cy="8" r="3" />
          <circle cx="12" cy="17" r="3" />
          <path d="M9 8h6" />
        </svg>
      );
    case "rpa":
      return (
        <svg {...common}>
          <rect x="5" y="7" width="14" height="12" rx="2" />
          <path d="M9 11h.01M15 11h.01M12 3v4M8 14h8" />
        </svg>
      );
    // ===== Managed Service =====
    case "startup":
      return (
        <svg {...common}>
          <path d="M4.5 16.5l-1.5 4 4-1.5L19 6l-2.5-2.5L4.5 16.5z" />
          <path d="M14 6l2.5 2.5" />
        </svg>
      );
    case "finance":
      return (
        <svg {...common}>
          <path d="M2 20h20M4 20V10M10 20V4M16 20V8M22 20V12" />
        </svg>
      );
    case "year-end":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="17" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" />
          <path d="M8 15l2 2 4-4" />
        </svg>
      );
    case "briefing":
      return (
        <svg {...common}>
          <path d="M3 12l4-7 5 3 4-5 5 9" />
          <path d="M3 20h18" />
        </svg>
      );
    case "payroll":
      return (
        <svg {...common}>
          <rect x="3" y="6" width="18" height="12" rx="2" />
          <circle cx="12" cy="12" r="2" />
          <path d="M7 12h.01M17 12h.01" />
        </svg>
      );
    case "hospital":
      return (
        <svg {...common}>
          <path d="M3 21V8l9-5 9 5v13" />
          <path d="M10 13h4M12 11v4" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
        </svg>
      );
  }
}
