import { siteContent } from '../lib/siteContent';

export default function GallerySection() {
  const { gallery } = siteContent;

  return (
    <section id="gallery" className="py-16 md:py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        {/* Section Header */}
        <div className="text-center mb-16" data-reveal>
          <p className="text-primary text-sm uppercase tracking-wider mb-4 font-medium">
            {gallery.overline}
          </p>
          <h2 className="font-heading font-semibold text-4xl md:text-5xl text-text mb-4">
            {gallery.heading}
          </h2>
          <p className="text-text-muted text-lg max-w-2xl mx-auto">
            {gallery.subheading}
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {gallery.images.map((image, index) => (
            <div
              key={index}
              className={`relative group overflow-hidden rounded-3xl ${
                index === 0 || index === 4 ? 'sm:row-span-2' : ''
              }`}
              data-reveal
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative aspect-[4/5] sm:aspect-square overflow-hidden">
                <img
                  src={image.url}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-text/80 via-text/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="inline-block bg-white/90 text-text px-3 py-1 rounded-full text-sm font-medium">
                      {image.category}
                    </span>
                    <p className="text-white mt-2 font-medium">{image.alt}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12" data-reveal>
          <p className="text-text-muted text-lg mb-4">
            আরও দেখতে চান? আমাদের Instagram ফলো করুন
          </p>
          <a
            href="#contact"
            className="inline-flex items-center space-x-2 text-primary hover:text-primary/80 text-lg font-medium underline decoration-2 underline-offset-4 transition-colors duration-200"
          >
            <span>অথবা সরাসরি পরামর্শ নিন →</span>
          </a>
        </div>
      </div>
    </section>
  );
}
