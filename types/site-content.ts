export type AboutContent = {
  id: number;
  title: string;
  bio_paragraphs: string[];
  hero_image_url: string;
  secondary_image_url: string;
  updated_at: string;
};

export type ContactInfo = {
  id: number;
  heading: string;
  tagline: string;
  email: string;
  phone: string;
  address: string;
  updated_at: string;
};

export type HomeContent = {
  id: number;
  intro_headline: string;
  intro_description: string;
  updated_at: string;
};
