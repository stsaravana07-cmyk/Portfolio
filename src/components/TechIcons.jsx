import {
  Braces,
  Code2,
  Database,
  FileSpreadsheet,
  GitBranch,
  Github,
  Layers,
  LayoutGrid,
  Sparkles,
  Terminal,
} from 'lucide-react';

/**
 * Clean monochrome-tinted vector icons for each technology in the stack.
 */
export function TechIcon({ iconKey, size = 20 }) {
  switch (iconKey) {
    case 'python':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8L8.1 5.7H12.1V6.3H6.5C6.5 6.3 3.8 6 3.8 10.2C3.8 14.4 6.1 14.2 6.1 14.2H7.5V12.2C7.5 12.2 7.4 9.9 9.7 9.9H14C14 9.9 16.2 9.9 16.2 7.8V4.2C16.2 4.2 16.5 2 11.9 2Z"
            stroke="#60A5FA"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M12.1 22C16.2 22 15.9 20.2 15.9 20.2L15.9 18.3H11.9V17.7H17.5C17.5 17.7 20.2 18 20.2 13.8C20.2 9.6 17.9 9.8 17.9 9.8H16.5V11.8C16.5 11.8 16.6 14.1 14.3 14.1H10C10 14.1 7.8 14.1 7.8 16.2V19.8C7.8 19.8 7.5 22 12.1 22Z"
            stroke="#A78BFA"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="10" cy="4.2" r="0.9" fill="#60A5FA" />
          <circle cx="14" cy="19.8" r="0.9" fill="#A78BFA" />
        </svg>
      );
    case 'javascript':
      return <Braces size={size} color="#FBBF24" strokeWidth={1.75} aria-hidden="true" />;
    case 'html5':
      return <Code2 size={size} color="#F97316" strokeWidth={1.75} aria-hidden="true" />;
    case 'css3':
      return <Layers size={size} color="#38BDF8" strokeWidth={1.75} aria-hidden="true" />;
    case 'bootstrap':
      return <LayoutGrid size={size} color="#A78BFA" strokeWidth={1.75} aria-hidden="true" />;
    case 'django':
      return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect
            x="3"
            y="3"
            width="18"
            height="18"
            rx="4"
            stroke="#34D399"
            strokeWidth="1.6"
          />
          <path
            d="M10.5 7V15.5C10.5 16.6 9.7 17.2 8.4 17.2C7.8 17.2 7.3 17.1 6.9 16.9M10.5 11.2C10.1 11 9.5 10.9 8.9 10.9C7.6 10.9 6.9 11.7 6.9 13.1C6.9 14.5 7.6 15.2 8.8 15.2C9.5 15.2 10.1 15 10.5 14.7M14.2 10.9V15.8C14.2 17.2 13.7 18.1 12.6 18.7M14.2 7.4V8.6"
            stroke="#34D399"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'mysql':
      return <Database size={size} color="#60A5FA" strokeWidth={1.75} aria-hidden="true" />;
    case 'git':
      return <GitBranch size={size} color="#FB7185" strokeWidth={1.75} aria-hidden="true" />;
    case 'github':
      return <Github size={size} color="#E2E8F0" strokeWidth={1.75} aria-hidden="true" />;
    case 'vscode':
      return <Terminal size={size} color="#38BDF8" strokeWidth={1.75} aria-hidden="true" />;
    case 'excel':
      return <FileSpreadsheet size={size} color="#34D399" strokeWidth={1.75} aria-hidden="true" />;
    case 'ai':
      return <Sparkles size={size} color="#C084FC" strokeWidth={1.75} aria-hidden="true" />;
    default:
      return <Code2 size={size} color="#94A3B8" strokeWidth={1.75} aria-hidden="true" />;
  }
}
