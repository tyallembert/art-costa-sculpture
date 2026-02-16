import ContactForm from '@/app/(public)/contact/ContactForm';
import React from 'react';
import type { Metadata } from 'next';
import { getContactInfo } from '@/lib/data';
import { Mail, Phone, MapPin } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact Art Costa | Cardboard Sculpture Inquiries',
  description:
    'Contact Art Costa for inquiries about exhibitions, commissions, or collaborations in cardboard sculpture. Connect with an artist dedicated to sustainable, eco-friendly art.',
  keywords: [
    'Contact Art Costa',
    'sculpture inquiries',
    'art commissions',
    'sustainable art collaborations',
  ],
  openGraph: {
    title: 'Contact Art Costa | Cardboard Sculpture Inquiries',
    description:
      'Get in touch with Art Costa for sculpture commissions, exhibitions, and collaboration opportunities.',
    url: 'https://artcostasculpture.com/contact',
    siteName: 'Art Costa Sculpture',
    type: 'website',
  },
};

export default async function ContactPage() {
  const contactInfo = await getContactInfo();
  const hasContactDetails = contactInfo.email || contactInfo.phone || contactInfo.address;

  return (
    <div className="flex min-h-[90vh] flex-col md:flex-row">
      {/* Left side - "Reach Out Now" section */}
      <div className="hidden md:flex w-1/2 flex-col justify-center items-center text-primary-foreground rounded-l-md relative overflow-hidden">
        <div className="z-10 text-center px-8 animate-fade-in">
          <h2 className="text-5xl font-bold mb-4 tracking-tight text-primary">
            {contactInfo.heading}
          </h2>
          <p className="text-lg italic text-muted-foreground max-w-md mx-auto">
            &ldquo;{contactInfo.tagline}&rdquo;
          </p>

          {/* Contact details if available */}
          {hasContactDetails && (
            <div className="mt-10 space-y-4 text-left max-w-sm mx-auto">
              {contactInfo.email && (
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Mail className="w-5 h-5" />
                  <span>{contactInfo.email}</span>
                </a>
              )}
              {contactInfo.phone && (
                <a
                  href={`tel:${contactInfo.phone.replace(/\D/g, '')}`}
                  className="flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  <span>{contactInfo.phone}</span>
                </a>
              )}
              {contactInfo.address && (
                <div className="flex items-start gap-3 text-muted-foreground">
                  <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <span>{contactInfo.address}</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right side - contact form */}
      <div className="w-full md:w-1/2 flex justify-center items-center bg-card text-card-foreground rounded-r-md shadow-lg">
        <ContactForm />
      </div>
    </div>
  );
}
