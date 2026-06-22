import { Award, Star, Shield } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  Award,
  Star,
  Shield,
};

export default function WhyChooseUsSection() {
  const { whyChooseUs } = siteContent;

  return (
    <section className="py-16 md:py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        {/* Section Header */}
        <div className="text-center mb-16" data-reveal>
          <p className="text-primary text-sm uppercase tracking-wider mb-4 font-medium">
            {whyChooseUs.overline}
          </p>
          <h2 className="font-heading font-semibold text-4xl md:text-5xl text-text">
            {whyChooseUs.heading}
          </h2>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {whyChooseUs.pillars.map((pillar, index) => {
            const Icon = iconMap[pillar.icon as keyof typeof iconMap];
            return (
              <div
                key={pillar.id}
                className="bg-white rounded-3xl p-8 md:p-10 border-2 border-border hover:border-primary/30 hover:shadow-xl transition-all duration-300"
                data-reveal
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl flex items-center justify-center mb-6">
                  <Icon className="text-primary" size={32} />
                </div>
                <h3 className="font-heading font-semibold text-2xl text-text mb-4">
                  {pillar.title}
                </h3>
                <p className="text-text-muted text-lg leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
