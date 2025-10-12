import ContactForm from '@/app/(public)/contact/ContactForm';
import React from 'react';
import type { Metadata } from 'next';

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

export default function ContactPage() {
  return (
    <div className="flex h-[90vh] flex-col md:flex-row">
      {/* Left side - "Reach Out Now" section */}
      <div className="hidden md:flex w-1/2 flex-col justify-center items-center text-primary-foreground rounded-l-md relative overflow-hidden">
        <div className="z-10 text-center px-8 animate-fade-in">
          <h2 className="text-5xl font-bold mb-4 tracking-tight text-primary">
            Reach Out Now!
          </h2>
          <p className="text-lg italic text-muted-foreground max-w-md mx-auto">
            “Every fold begins a story — let’s create yours together.”
          </p>
        </div>
      </div>

      {/* Right side - contact form */}
      <div className="w-full md:w-1/2 flex justify-center items-center bg-card text-card-foreground rounded-r-md shadow-lg">
        <ContactForm />
      </div>
    </div>
  );
}
