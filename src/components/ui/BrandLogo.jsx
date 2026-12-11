import { Link } from 'react-router-dom';

export function BrandMark({ size = 24 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="24" height="24" rx="6" fill="var(--green)" />
      <path d="M9 8.5H15.5C18.5376 8.5 21 10.9624 21 14C21 17.0376 18.5376 19.5 15.5 19.5H9V8.5Z" stroke="#FFFFFF" strokeWidth="2.2" />
      <circle cx="14" cy="14" r="2" fill="#FFFFFF" />
    </svg>
  );
}

export default function BrandLogo({ to = '/', className = 'wordmark' }) {
  return (
    <Link to={to} className={`${className} brand-logo-link`} aria-label="Devfolio home">
      <BrandMark size={22} />
      <span>
        devfolio<span className="brand-dot">.</span>
      </span>
    </Link>
  );
}
