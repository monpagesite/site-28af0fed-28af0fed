import { Phone } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function HeroSection() {
  const { hero } = siteContent;

  const handleCTAClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center bg-background overflow-hidden pt-20">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-accent/20 via-primary/10 to-transparent rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-primary/10 to-transparent rounded-full blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 items-center">
          {/* Left Content (60%) */}
          <div className="md:col-span-3 space-y-8" data-reveal>
            {/* Badge */}
            <div className="inline-block">
              <span className="bg-primary/10 text-primary text-sm px-4 py-2 rounded-full font-medium">
                {hero.badge}
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-heading font-semibold text-5xl md:text-6xl lg:text-7xl text-text leading-[1.1] tracking-tight">
              {hero.headline.line1}
              <br />
              আরও{' '}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                {hero.headline.highlightWord}
              </span>{' '}
              করুন
            </h1>

            {/* Subtext */}
            <p className="text-lg md:text-xl text-text-muted max-w-xl leading-relaxed">
              {hero.subtext}
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <a
                href="#contact"
                onClick={(e) => handleCTAClick(e, '#contact')}
                className="inline-flex items-center space-x-2 bg-accent text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-accent/90 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <span>{hero.cta.primary}</span>
                <Phone size={20} />
              </a>
              <a
                href="#services"
                onClick={(e) => handleCTAClick(e, '#services')}
                className="text-primary hover:text-primary/80 text-lg underline decoration-2 underline-offset-4 transition-colors duration-200"
              >
                {hero.cta.secondary}
              </a>
            </div>
          </div>

          {/* Right Visual (40%) */}
          <div className="md:col-span-2 hidden md:block relative" data-reveal>
            <div className="relative w-full aspect-square">
              {/* Decorative blob */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-accent/20 to-transparent rounded-[40%_60%_70%_30%/40%_50%_60%_50%] animate-blob" />
              
              {/* Decorative pattern */}
              <div className="absolute inset-0 flex items-center justify-center">
                <svg
                  className="w-3/4 h-3/4 opacity-20 text-primary"
                  viewBox="0 0 200 200"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fill="currentColor"
                    d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,79.6,-45.8C87.4,-32.6,90,-16.3,88.5,-0.9C87,14.6,81.4,29.2,73.1,42.2C64.8,55.2,53.8,66.6,40.3,73.4C26.8,80.2,11,82.4,-4.4,79.3C-19.8,76.2,-34.8,67.8,-47.6,57.4C-60.4,47,-71,34.6,-76.8,19.8C-82.6,5,-83.6,-12.2,-78.9,-27.4C-74.2,-42.6,-63.8,-55.8,-50.7,-63.3C-37.6,-70.8,-21.8,-72.6,-6.3,-73.9C9.2,-75.2,30.6,-83.6,44.7,-76.4Z"
                    transform="translate(100 100)"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
