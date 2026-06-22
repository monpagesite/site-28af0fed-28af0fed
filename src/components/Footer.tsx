import { Facebook, Instagram, Heart } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export default function Footer() {
  const { footer } = siteContent;

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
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
    <footer className="bg-text text-white py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary via-accent to-primary/80 flex items-center justify-center">
                <span className="text-white font-bold text-xl font-heading">স</span>
              </div>
              <span className="text-2xl font-heading font-semibold">সাজঘর</span>
            </div>
            <p className="text-white/70 leading-relaxed">{footer.tagline}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-semibold text-xl mb-4">দ্রুত লিংক</h3>
            <ul className="space-y-2">
              {footer.quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-white/70 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-heading font-semibold text-xl mb-4">আমাদের ফলো করুন</h3>
            <div className="flex space-x-4">
              <a
                href={footer.socialLinks[0].url}
                className="w-12 h-12 rounded-full bg-white/10 hover:bg-accent flex items-center justify-center transition-colors"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href={footer.socialLinks[1].url}
                className="w-12 h-12 rounded-full bg-white/10 hover:bg-accent flex items-center justify-center transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-white/60 text-sm">{footer.copyright}</p>
          <p className="text-white/60 text-sm flex items-center space-x-1">
            <span>Made with</span>
            <Heart size={14} className="fill-accent text-accent" />
            <span>in Dhaka</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
