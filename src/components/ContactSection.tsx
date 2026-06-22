import { MapPin, Phone, Clock, Mail } from 'lucide-react';
import { siteContent } from '../lib/siteContent';
import { useState } from 'react';

export default function ContactSection() {
  const { contact } = siteContent;
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send to a backend
    alert('বুকিং রিকুয়েস্ট পাঠানো হয়েছে! আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব।');
    setFormData({ name: '', phone: '', service: '', date: '', message: '' });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <section id="contact" className="py-16 md:py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16">
        {/* Section Header */}
        <div className="text-center mb-16" data-reveal>
          <p className="text-primary text-sm uppercase tracking-wider mb-4 font-medium">
            {contact.overline}
          </p>
          <h2 className="font-heading font-semibold text-4xl md:text-5xl text-text mb-4">
            {contact.heading}
          </h2>
          <p className="text-text-muted text-lg">{contact.subheading}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Contact Info + Map */}
          <div className="space-y-8" data-reveal>
            {/* Contact Details */}
            <div className="bg-background rounded-3xl p-8 space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="text-primary" size={24} />
                </div>
                <div>
                  <p className="font-semibold text-text mb-1">{contact.details.address.label}</p>
                  <p className="text-text-muted">{contact.details.address.value}</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="text-accent" size={24} />
                </div>
                <div>
                  <p className="font-semibold text-text mb-1">{contact.details.phone.label}</p>
                  <a
                    href={`tel:${contact.details.phone.value}`}
                    className="text-text-muted hover:text-primary transition-colors"
                  >
                    {contact.details.phone.value}
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="text-primary" size={24} />
                </div>
                <div>
                  <p className="font-semibold text-text mb-1">{contact.details.hours.label}</p>
                  <p className="text-text-muted">{contact.details.hours.value}</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="text-accent" size={24} />
                </div>
                <div>
                  <p className="font-semibold text-text mb-1">{contact.details.email.label}</p>
                  <a
                    href={`mailto:${contact.details.email.value}`}
                    className="text-text-muted hover:text-primary transition-colors"
                  >
                    {contact.details.email.value}
                  </a>
                </div>
              </div>
            </div>

            {/* Map */}
            <div className="rounded-3xl overflow-hidden border-2 border-border h-[300px]">
              <iframe
                src={contact.mapEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="সাজঘর বিউটি পার্লার অবস্থান"
              />
            </div>
          </div>

          {/* Right: Booking Form */}
          <div data-reveal style={{ animationDelay: '200ms' }}>
            <div className="bg-background rounded-3xl p-8 md:p-10 border-2 border-border">
              <h3 className="font-heading font-semibold text-2xl text-text mb-6">
                {contact.form.heading}
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-text font-medium mb-2">
                    {contact.form.fields.name}
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-border bg-white focus:border-primary focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-text font-medium mb-2">
                    {contact.form.fields.phone}
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-border bg-white focus:border-primary focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="block text-text font-medium mb-2">
                    {contact.form.fields.service}
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-border bg-white focus:border-primary focus:outline-none transition-colors"
                  >
                    <option value="">সেবা নির্বাচন করুন</option>
                    {contact.form.serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="date" className="block text-text font-medium mb-2">
                    {contact.form.fields.date}
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border-2 border-border bg-white focus:border-primary focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-text font-medium mb-2">
                    {contact.form.fields.message}
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border-2 border-border bg-white focus:border-primary focus:outline-none transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-accent text-white px-8 py-4 rounded-full text-lg font-medium hover:bg-accent/90 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                  {contact.form.submit}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
