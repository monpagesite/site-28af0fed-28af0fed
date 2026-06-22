import { Sparkles, Smile, Scissors, Hand, Check } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  Sparkles,
  Smile,
  Scissors,
  Hand,
};

export default function ServicesSection() {
  const { services } = siteContent;

  return (
    <section id="services" className="py-16 md:py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        {/* Section Header */}
        <div className="text-center mb-16" data-reveal>
          <p className="text-primary text-sm uppercase tracking-wider mb-4 font-medium">
            {services.overline}
          </p>
          <h2 className="font-heading font-semibold text-4xl md:text-5xl text-text">
            {services.heading}
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {services.items.map((service, index) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap];
            
            if (service.featured) {
              // Featured card (spans 2 columns)
              return (
                <div
                  key={service.id}
                  className="md:col-span-2 bg-gradient-to-br from-primary/10 to-accent/10 border-2 border-primary/20 rounded-3xl p-10 md:p-12 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
                  data-reveal
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <Icon className="text-primary mb-6" size={48} />
                  <h3 className="font-heading font-semibold text-3xl text-text mb-4">
                    {service.title}
                  </h3>
                  <p className="text-text-muted text-lg leading-relaxed mb-6">
                    {service.description}
                  </p>
                  {service.features && (
                    <ul className="space-y-3">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start space-x-3">
                          <Check className="text-accent flex-shrink-0 mt-1" size={20} />
                          <span className="text-text">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            }

            if (service.tall) {
              // Tall card (spans 2 rows)
              return (
                <div
                  key={service.id}
                  className="md:row-span-2 bg-surface border-2 border-border rounded-3xl p-8 md:p-10 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
                  data-reveal
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <Icon className="text-accent mb-6" size={48} />
                  <h3 className="font-heading font-semibold text-2xl text-text mb-4">
                    {service.title}
                  </h3>
                  <p className="text-text-muted text-lg leading-relaxed mb-6">
                    {service.description}
                  </p>
                  {service.tags && (
                    <div className="flex flex-wrap gap-2">
                      {service.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="bg-background text-text-muted rounded-full px-3 py-1 text-sm"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            }

            // Regular card
            return (
              <div
                key={service.id}
                className={`bg-surface border-2 rounded-3xl p-8 md:p-10 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 ${
                  service.id === 'mehendi'
                    ? 'bg-gradient-to-br from-accent/10 to-primary/10 border-accent/20'
                    : 'border-border'
                }`}
                data-reveal
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Icon
                  className={service.id === 'mehendi' ? 'text-accent' : 'text-primary'}
                  size={48}
                />
                <h3 className="font-heading font-semibold text-2xl text-text mb-4 mt-6">
                  {service.title}
                </h3>
                <p className="text-text-muted text-lg leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
