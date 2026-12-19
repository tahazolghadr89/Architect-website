import { LogoMark } from './Icons';

interface LogoProps {
  onClick?: () => void;
  className?: string;
}

export function Logo({ onClick, className = '' }: LogoProps) {
  const content = (
    <>
      <span className="logo__mark">
        <LogoMark size={38} />
      </span>
      <span className="logo__text">
        <span className="logo__name">AAKRITI</span>
        <span className="logo__tagline">Architecture &amp; Interiors Studio</span>
      </span>
    </>
  );

  const classes = `logo ${className}`.trim();

  if (onClick) {
    return (
      <button
        type="button"
        className={classes}
        onClick={onClick}
        aria-label="AAKRITI Architecture & Interiors Studio - back to top"
      >
        {content}
      </button>
    );
  }

  return (
    <a href="#home" className={classes} aria-label="AAKRITI Architecture & Interiors Studio - home">
      {content}
    </a>
  );
}
