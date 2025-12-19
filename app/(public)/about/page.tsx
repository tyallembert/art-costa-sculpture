import Image from "next/image";
import React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Art Costa | Sustainable Cardboard Sculptures",
  description:
    "Learn about Art Costa, a cardboard sculptor committed to sustainability and innovative art. Discover his journey, inspirations, and eco-friendly art philosophy.",
  keywords: [
    "Art Costa",
    "cardboard sculptures",
    "sustainable artist",
    "eco-friendly art",
    "recycled materials",
  ],
  openGraph: {
    title: "About Art Costa | Sustainable Cardboard Sculptures",
    description:
      "Learn about Art Costa, an eco-conscious artist transforming recycled cardboard into stunning sculptures.",
    url: "https://artcostasculpture.com/about",
    siteName: "Art Costa Sculpture",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <div className="w-full">
      <section className="w-full relative">
        <div className="w-full h-[30vh] md:h-[50vh] lg:h-[80vh] bg-slate-300 overflow-clip rounded-lg">
          <Image
            className="w-full h-auto -translate-y-20"
            src={`${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/other-images/art_sitting.jpeg`}
            alt="Art Costa sitting in studio"
            width={1500}
            height={100}
            priority
          />
        </div>
        <h1 className="absolute bottom-0 right-10 p-0 m-0 text-4xl md:text-6xl font-semibold text-white drop-shadow-md">
          Cardboard Studio
        </h1>
      </section>

      <section className="flex flex-col gap-5 lg:flex-row justify-around items-center my-10 w-full md:w-[80%] m-auto p-5">
        <div className="grid gap-5 w-full lg:w-1/2">
          <h2 className="text-3xl md:text-4xl font-semibold my-2">
            Art Costa
          </h2>
          <p className="indent-5 text-lg">
            My sculptures are the results of a lifelong passion for the
            re-purposing of found objects and materials. Having grown up on a
            California dairy farm, nothing was ever wasted. Making my own toys
            with whatever was available graduated to the construction of art
            from whatever was free, or at least cheap at yard sales, influenced
            heavily by the California Funk art movement in the 1970’s and ‘80’s.
          </p>
          <p className="indent-5 text-lg">
            My current focus is on sculptures inspired by my interest in life
            forms we are finding in the deepest parts of the ocean. They are
            made of cardboard, scavenged from the back of appliance stores, in
            combination with natural materials and paper mache.
          </p>
        </div>

        <div className="w-full lg:w-1/3">
          <Image
            className="w-full h-auto rounded-md"
            src={`${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/other-images/art_sign.jpg`}
            alt="Art Costa studio sign"
            width={800}
            height={100}
          />
        </div>
      </section>
    </div>
  );
}
