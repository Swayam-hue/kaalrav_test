type SponsorCardProps = {
  name: string;
  logo: string;
  className?: string;
  link?: string;
};

/**
 * Displays a single sponsor logo with grayscale-to-color hover effect.
 * Image is centered and uses accessible alt text.
 */
const SponsorCard = ({ name, logo, className = "", link }: SponsorCardProps) => {
  const content = (
    <div className="flex justify-center items-center p-7 min-h-[160px] md:animate-float-subtle">
      <img
        src={logo}
        alt={`${name} logo`}
        className={`max-w-[200px] w-full h-auto object-contain md:grayscale md:hover:grayscale-0 md:hover:scale-105 transition-all duration-300 ${className}`}
      />
    </div>
  );

  if (link) {
    return (
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="block w-full h-full cursor-pointer"
        aria-label={`Visit ${name} website`}
      >
        {content}
      </a>
    );
  }

  return content;
};

export default SponsorCard;
