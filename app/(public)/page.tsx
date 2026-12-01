import type { Metadata, Viewport } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Instagram, ExternalLink } from 'lucide-react';
import { getRecentArtworks, getHomeContent } from '@/lib/data';
import HeroSoundControl from '@/components/HeroSoundControl';

export const metadata: Metadata = {
  title: 'Art Costa | Cardboard Sculptor | Putney, Vermont',
  description:
    "Discover Art Costa's innovative cardboard sculptures. Handcrafted from recycled materials in Putney, Vermont. Transforming cardboard into timeless art.",
  keywords: [
    'Art Costa',
    'Vermont sculpture',
    'Vermont artist',
    'cardboard sculptures',
    'Putney Vermont art',
    'eco-friendly art Vermont',
    'sustainable sculpture',
    'New England artist',
    'recycled art',
    'contemporary Vermont art',
  ],
  alternates: {
    canonical: 'https://www.artcostasculpture.com/',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.artcostasculpture.com/',
    title: 'Art Costa | Cardboard Sculptor | Putney, Vermont',
    description:
      "Transforming recycled cardboard into timeless sculptures from Putney, Vermont.",
    images: ['/og-image.jpg'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Art Costa | Cardboard Sculptor',
    description: "Handcrafted cardboard sculptures from Vermont.",
    images: ['/og-image.jpg'],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#000000',
};

export default async function Home() {
  const [recentArtworks, homeContent] = await Promise.all([
    getRecentArtworks(3),
    getHomeContent(),
  ]);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[calc(100svh-73px)] w-full px-2 pt-2">
        <div className="relative w-full h-full overflow-hidden rounded-3xl">
          {/* Video Background */}
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
            poster="/og-image.jpg"
          >
            <source src="/costa_hero.mp4" type="video/mp4" />
          </video>

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent rounded-3xl" />

          {/* Soundscape controls */}
          <HeroSoundControl />

          {/* Hero Content */}
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-16 lg:p-20">
            <div className="flex items-center gap-4 md:gap-6">
              {/* White Logo */}
              <div className="w-12 md:w-16 lg:w-20 flex-shrink-0">
                <svg className="w-full h-auto" viewBox="0 0 179 172" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <mask id="hero-mask" maskUnits="userSpaceOnUse" x="20" y="10" width="147" height="146">
                    <ellipse cx="93.5376" cy="82.6274" rx="72.6767" ry="72.5098" fill="white"/>
                  </mask>
                  <g mask="url(#hero-mask)">
                    <path d="M164.334 84.2949C164.334 45.0484 132.573 13.2303 93.3913 13.2303C54.2093 13.2304 22.4482 45.0484 22.4482 84.2949C22.4483 123.541 54.2094 155.359 93.3913 155.359V157.382C53.4104 157.382 20.9403 125.169 20.4353 85.2395L20.4294 84.2949C20.4294 43.9297 53.0955 11.2068 93.3913 11.2068C133.687 11.2068 166.353 43.9297 166.353 84.2949L166.347 85.2395C165.842 125.169 133.372 157.382 93.3913 157.382V155.359C132.573 155.359 164.334 123.541 164.334 84.2949Z" fill="white"/>
                    <path d="M91.4093 34.0417C87.7697 34.9972 82.9367 37.4458 82.9367 38.3417C82.9367 38.5805 82.2207 39.5361 81.3853 40.4319C79.5357 42.4028 77.7457 46.2847 77.149 49.7486C76.3733 53.8694 76.791 63.6639 77.7457 65.5153C79.5953 68.9792 80.192 70.8305 80.3113 73.3389C80.371 74.7722 80.8483 76.3847 81.445 77.0417C83.5333 79.3111 80.8483 81.4611 76.97 80.5653C73.2707 79.6694 67.304 79.9681 64.6787 81.1625C61.755 82.4764 57.7573 86.5375 57.459 88.4486C57.3397 89.225 57.0413 90.0014 56.743 90.1806C56.5043 90.3597 56.1463 91.1958 55.9673 92.1514C55.7287 93.4653 56.027 94.1222 57.459 95.3167C58.4137 96.0931 59.1297 96.9292 58.9507 97.0486C58.4137 97.5861 54.4757 93.4055 51.3133 88.9861C47.0173 83.0139 45.287 81.5208 42.065 80.6847C38.843 79.9083 36.2773 80.6847 33.7713 83.3722C32.3393 84.925 32.1603 85.4625 32.399 88.2694C32.757 93.0472 35.263 95.2569 39.201 94.2417C41.4683 93.6444 42.5423 91.9722 42.0053 89.9417C41.528 87.9708 36.9933 86.0597 36.9933 87.8514C36.9933 88.2097 37.411 88.3889 37.8883 88.15C38.4253 87.9708 39.1413 88.3889 39.738 89.2847C40.5733 90.5986 40.5733 90.8375 39.7977 91.6736C38.5447 92.868 37.8287 92.8083 36.3967 91.375C33.9503 88.9264 35.7403 84.8056 39.201 84.8056C40.9313 84.8056 44.75 87.5528 44.75 88.8069C44.75 89.1653 44.929 89.5833 45.2273 89.7028C45.466 89.7625 46.4207 91.4944 47.3753 93.4653C49.404 97.6458 53.9983 102.424 57.459 103.917C61.8147 105.768 67.3637 105.469 72.9127 103.081L75.1203 102.125L74.2253 104.633C73.748 105.947 73.2707 107.918 73.1513 108.933C71.7193 119.086 70.4663 123.625 68.4377 125.656C67.0653 127.029 63.9627 127.387 62.3517 126.372C60.502 125.178 60.323 123.446 61.576 119.325C62.1727 117.414 62.4113 115.383 62.2323 114.846C61.576 113.174 59.8457 111.501 59.1297 111.979C58.7717 112.158 58.4733 112.039 58.4733 111.681C58.4733 110.725 55.311 111.621 54.1773 112.994C52.8647 114.428 52.805 115.682 53.9387 116.817C55.132 118.011 56.5043 117.951 55.49 116.757C54.7143 115.801 55.2513 113.472 56.2657 113.472C58.6523 113.532 59.3683 115.981 57.9363 119.146C55.9673 123.625 56.0867 126.312 58.354 128.881C62.5307 133.539 70.2277 132.942 74.464 127.507C76.075 125.476 78.1037 120.042 78.76 116.16C79.5953 110.964 83.5333 102.603 83.5333 105.947C83.5333 107.022 85.4427 110.486 86.099 110.486C86.3377 110.486 86.5167 110.844 86.5167 111.262C86.5167 111.681 87.173 112.696 88.0083 113.592C89.679 115.443 89.858 115.861 88.7243 115.861C86.457 115.861 84.846 127.806 86.815 129.776C87.2923 130.314 87.71 131.09 87.71 131.508C87.71 131.926 88.3663 133.001 89.142 133.897L90.6337 135.45L88.1873 136.047C85.4427 136.764 82.6383 135.808 81.9223 133.897C81.6837 133.36 80.7887 132.106 79.8937 131.15C78.5213 129.717 78.044 129.537 76.3137 129.896C75.18 130.194 74.7027 130.493 75.18 130.612C77.3877 131.269 78.76 132.285 78.76 133.3C78.76 133.897 79.1777 134.554 79.655 134.733C80.1323 134.972 80.55 135.569 80.55 136.167C80.55 136.764 81.3853 137.958 82.3997 138.794C84.7267 140.765 88.8437 140.944 91.0513 139.212C92.4237 138.137 92.4833 138.018 91.469 137.421C90.8723 137.122 90.574 136.644 90.8723 136.406C91.111 136.167 91.7673 136.525 92.4237 137.242C94.333 139.511 97.4953 140.467 100.419 139.69C103.462 138.914 104.775 137.779 106.326 134.793C107.46 132.524 109.369 131.269 110.861 131.807C111.219 131.986 111.577 131.867 111.577 131.508C111.577 130.971 109.667 130.194 108.176 130.194C107.579 130.194 105.729 131.926 102.149 135.749C101.433 136.525 100.658 136.764 99.4643 136.525C97.734 136.167 94.0943 133.778 94.5717 133.3C94.691 133.121 95.228 133.36 95.7053 133.718C96.4213 134.315 96.839 134.017 98.0323 131.867C100.359 127.865 101.135 123.565 100.061 120.639C99.882 120.161 99.4047 118.728 99.0467 117.474C98.6887 116.279 98.092 115.264 97.7937 115.264C97.4953 115.264 97.2567 114.846 97.2567 114.308C97.2567 113.831 97.555 113.592 97.8533 113.771C98.7483 114.308 102.388 110.008 103.283 107.321L104.059 105.051L105.192 107.321C106.863 110.665 107.4 112.636 107.997 117.772C108.295 120.281 109.071 123.326 109.727 124.581C110.443 125.835 110.98 127.089 110.98 127.387C110.98 128.224 113.844 130.732 116.171 131.986C118.677 133.3 124.763 133.36 125.181 132.106C125.3 131.687 125.718 131.389 126.135 131.389C127.03 131.389 129.059 127.985 129.357 126.133C129.417 125.357 129.119 123.267 128.582 121.535C127.448 117.593 127.448 116.219 128.582 115.264C129.298 114.667 129.656 114.667 130.372 115.264C131.386 116.1 131.565 118.25 130.67 118.25C130.372 118.25 130.073 118.489 130.073 118.787C130.073 119.922 132.52 118.608 132.818 117.294C133.594 114.308 129.715 111.501 126.911 112.994C126.314 113.293 125.419 114.487 124.942 115.622C124.107 117.533 124.345 119.982 125.658 124.342C126.135 125.954 123.391 128.224 121.123 128.044C120.109 127.985 118.856 127.567 118.319 127.149C117.066 126.074 115.157 121.594 114.858 118.907C113.068 104.156 113.009 104.036 110.741 102.662C107.997 101.05 105.55 99.0194 105.849 98.6611C106.028 98.5417 107.102 99.1986 108.235 100.154C110.92 102.543 117.663 105.708 120.765 106.067C122.138 106.246 123.629 106.485 124.166 106.604C124.644 106.783 126.374 106.485 128.045 106.007C131.565 104.932 131.267 104.992 131.267 105.768C131.267 106.664 133.952 109.053 136.338 110.307C139.859 112.218 145.109 111.561 147.794 108.933C148.988 107.739 149.584 105.589 149.226 103.618C148.928 102.304 148.391 101.767 146.959 101.349C144.572 100.632 143.2 101.767 143.618 104.096C143.976 106.007 145.169 106.306 144.871 104.394C144.751 103.499 145.05 102.961 145.766 102.842C147.198 102.543 147.675 104.275 146.601 105.947C144.692 108.814 139.143 108.276 135.98 104.992L134.19 103.081L135.443 101.886C136.1 101.169 137.77 98.9 139.143 96.75C144.035 89.1055 144.632 88.2694 146.124 87.7319C148.272 86.8958 150.658 87.6125 151.494 89.3444C152.448 91.4944 152.329 92.3903 150.837 93.7639C149.286 95.1972 149.107 95.1972 147.735 94.1819C146.78 93.4653 146.72 93.1667 147.377 92.0319C147.914 90.9569 148.391 90.7778 149.644 91.0764C151.076 91.4347 151.136 91.375 150.36 90.5389C148.868 88.9861 146.004 90.1208 145.348 92.5694C144.811 94.3014 144.93 94.6597 146.422 95.9736C148.451 97.7056 151.016 97.4069 153.284 95.1972C154.477 94.0625 154.775 93.1667 154.775 90.5389C154.835 87.7319 154.596 87.0153 153.105 85.4625C152.15 84.5069 150.599 83.4917 149.644 83.3125C147.436 82.775 143.379 83.4917 142.365 84.5667C141.887 85.0444 141.291 85.4028 140.992 85.4028C140.754 85.4028 139.859 86.4181 139.023 87.6125C136.219 91.8528 130.73 97.9444 130.67 96.8694C130.67 96.5111 130.968 96.1528 131.267 96.1528C132.758 96.1528 130.61 89.1056 128.164 86.0597C125.24 82.2972 117.484 79.968 112.472 81.3417C108.295 82.4167 105.133 79.6694 107.46 76.9819C108.653 75.6083 108.772 75.1305 108.653 73.1C108.593 72.3833 109.13 70.7708 109.846 69.5167C113.128 63.6042 114.023 55.6014 112.173 48.375C111.517 45.9264 110.741 43.8361 110.383 43.7167C110.085 43.5972 109.787 43.1194 109.787 42.6417C109.787 41.268 104.238 36.0125 101.672 34.9375C97.6147 33.2653 95.407 33.0861 91.4093 34.0417ZM73.8673 87.5528C74.5833 87.7917 75.18 88.2694 75.18 88.6278C75.18 89.5833 70.8243 94.3611 69.989 94.3611C69.631 94.3611 69.2133 94.5403 69.094 94.7792C68.6167 95.9736 63.4257 97.825 61.6357 97.5264C60.5617 97.3472 59.6667 97.1083 59.6667 96.9889C59.6667 96.5111 62.5903 91.0764 63.4257 90.0014C63.903 89.4639 64.5593 88.9861 64.977 88.9861C65.335 88.9861 65.6333 88.7472 65.6333 88.4486C65.6333 87.3736 71.063 86.8361 73.8673 87.5528ZM122.436 89.5236C123.391 90.0611 124.107 90.8375 124.107 91.1958C124.107 91.6139 124.345 91.9722 124.584 91.9722C124.882 91.9722 125.718 93.2861 126.434 94.8986C127.567 97.2875 128.045 97.7653 129.119 97.4667C130.133 97.2278 130.252 97.3472 129.656 97.9444C128.582 99.1389 124.166 98.9 121.123 97.5264C118.319 96.3319 112.77 91.1361 112.77 89.8222C112.77 88.2694 119.87 88.0903 122.436 89.5236ZM95.407 96.093C96.9583 97.1083 96.7793 102.185 95.1087 105.051C93.617 107.5 92.4833 107.799 92.4833 105.828C92.4833 105.29 92.0657 104.275 91.5883 103.678C91.111 103.021 90.6933 101.349 90.6933 99.975C90.6933 98.0042 90.9917 97.2278 92.006 96.5111C93.5573 95.4361 94.2137 95.3764 95.407 96.093ZM83.414 99.7361C83.3543 101.408 83.1157 102.901 82.877 103.021C82.4593 103.319 81.8627 97.4069 82.2803 96.9889C83.1157 96.2125 83.4737 97.1083 83.414 99.7361ZM105.371 98.3028C105.192 98.8403 105.013 100.453 105.013 101.886C105.013 103.379 104.775 104.454 104.536 104.275C104.297 104.156 104.118 102.722 104.178 101.11C104.297 97.4069 104.297 97.3472 105.073 97.3472C105.431 97.3472 105.55 97.7653 105.371 98.3028ZM81.7433 98.5417C81.7433 98.8403 81.5047 99.1389 81.1467 99.1389C80.8483 99.1389 80.55 98.8403 80.55 98.5417C80.55 98.1833 80.8483 97.9444 81.1467 97.9444C81.5047 97.9444 81.7433 98.1833 81.7433 98.5417ZM78.7003 100.871C77.149 102.185 75.7767 102.483 75.7767 101.528C75.7767 101.169 76.1943 100.931 76.7313 100.931C77.2087 100.931 78.044 100.512 78.581 100.035C79.0583 99.4972 79.655 99.1986 79.834 99.3778C79.9533 99.5569 79.476 100.214 78.7003 100.871ZM133.057 104.514C133.057 104.812 132.818 105.111 132.46 105.111C132.162 105.111 131.863 104.812 131.863 104.514C131.863 104.156 132.162 103.917 132.46 103.917C132.818 103.917 133.057 104.156 133.057 104.514ZM95.4667 109.292C95.4667 109.59 95.228 109.889 94.87 109.889C94.5717 109.889 94.2733 109.59 94.2733 109.292C94.2733 108.933 94.5717 108.694 94.87 108.694C95.228 108.694 95.4667 108.933 95.4667 109.292ZM96.8987 111.979C97.0777 112.457 96.9583 112.875 96.66 112.875C96.302 112.875 96.0633 112.457 96.0633 111.979C96.0633 111.501 96.1827 111.083 96.302 111.083C96.4213 111.083 96.66 111.501 96.8987 111.979ZM91.29 117.653C92.1253 117.653 94.2733 122.729 94.3927 124.879C94.4523 127.268 93.796 129.597 93.08 129.597C92.2447 129.597 91.7673 126.074 92.1253 122.789C92.4833 119.982 92.364 119.564 91.0513 118.31C90.216 117.533 89.7387 116.578 89.9773 116.219C90.216 115.801 90.4547 115.921 90.574 116.578C90.6933 117.175 90.9917 117.653 91.29 117.653ZM94.2733 131.449C94.2733 131.747 94.0347 131.986 93.6767 131.986C93.3783 131.986 93.08 131.568 93.08 131.031C93.08 130.553 93.3783 130.314 93.6767 130.493C94.0347 130.672 94.2733 131.09 94.2733 131.449Z" fill="white"/>
                    <path d="M39.201 98.9597C38.0673 99.2583 36.9933 101.408 36.9933 103.319C36.9933 105.051 40.633 108.515 43.1987 109.172C45.8837 109.949 50.5973 108.754 53.5807 106.544C55.9077 104.753 56.027 103.618 53.879 102.483C52.3873 101.707 52.1487 101.767 50.7167 103.319C49.2847 104.813 45.8837 106.186 44.4517 105.768C44.1533 105.649 43.6163 105.529 43.2583 105.469C41.0507 104.992 39.917 104.275 39.6187 103.021C38.9623 100.453 41.2893 99.0792 42.065 101.528C42.6617 103.319 43.4373 102.961 43.0793 101.05C42.6617 98.7208 41.8263 98.3028 39.201 98.9597Z" fill="white"/>
                  </g>
                </svg>
              </div>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight">
                Art Costa
              </h1>
            </div>
            <p className="mt-4 text-xl md:text-2xl text-white/80 font-light tracking-wide">
              Cardboard Sculptor&ensp;|&ensp;Putney, Vermont
            </p>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 md:py-32 px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight mb-8">
            {homeContent.intro_headline}
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            {homeContent.intro_description}
          </p>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 mt-10 text-sm font-medium tracking-wide uppercase hover:gap-3 transition-all"
          >
            Learn More <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Recent Work Section */}
      <section className="py-16 md:py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
                Recent Work
              </h2>
              <p className="mt-2 text-muted-foreground">
                Latest sculptures from the studio
              </p>
            </div>
            <Link
              href="/work"
              className="hidden md:inline-flex items-center gap-2 text-sm font-medium tracking-wide uppercase hover:gap-3 transition-all"
            >
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* 3 Project Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
            {recentArtworks.map((artwork, index) => (
              <Link
                key={artwork.id}
                href={`/${artwork.folder_path}`}
                className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-card"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {artwork.images?.[0] ? (
                  <Image
                    src={artwork.images[0]}
                    alt={artwork.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                ) : (
                  <div className="w-full h-full bg-secondary/20 animate-pulse" />
                )}

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />

                {/* Card Content */}
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="text-xl md:text-2xl font-semibold text-white tracking-tight group-hover:translate-y-[-4px] transition-transform">
                    {artwork.title}
                  </h3>
                  {artwork.year && (
                    <p className="mt-1 text-white/70 text-sm">
                      {new Date(artwork.year).getUTCFullYear()}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>

          {/* Mobile View All Link */}
          <div className="mt-8 text-center md:hidden">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-sm font-medium tracking-wide uppercase"
            >
              View All Work <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Connect Section - Instagram & Flickr */}
      <section className="py-24 md:py-32 px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
              Stay Connected
            </h2>
            <p className="mt-2 text-muted-foreground">
              Follow the latest work and discoveries
            </p>
          </div>

          {/* Two Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            {/* Instagram Card */}
            <a
              href="https://www.instagram.com/artcostasculpture"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-purple-600 via-pink-500 to-orange-400 p-8 md:p-10 transition-transform hover:scale-[1.02]"
            >
              <div className="relative z-10">
                <Instagram className="w-10 h-10 text-white mb-6" />
                <h3 className="text-2xl md:text-3xl font-semibold text-white mb-2">
                  Instagram
                </h3>
                <p className="text-white/80 mb-6">
                  Follow @artcostasculpture for the latest updates, works in progress, and studio moments.
                </p>
                <span className="inline-flex items-center gap-2 text-white font-medium text-sm tracking-wide uppercase group-hover:gap-3 transition-all">
                  Follow <ArrowRight className="w-4 h-4" />
                </span>
              </div>
              {/* Decorative circles */}
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-2xl" />
              <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-white/10 rounded-full blur-xl" />
            </a>

            {/* Flickr Card */}
            <a
              href="https://www.flickr.com/photos/brattmuseum/albums/72177720312063835/"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-400 p-8 md:p-10 transition-transform hover:scale-[1.02]"
            >
              <div className="relative z-10">
                <ExternalLink className="w-10 h-10 text-white mb-6" />
                <h3 className="text-2xl md:text-3xl font-semibold text-white mb-2">
                  Flickr Gallery
                </h3>
                <p className="text-white/80 mb-6">
                  Explore additional photos from the Brattleboro Museum collection featuring Art Costa&apos;s work.
                </p>
                <span className="inline-flex items-center gap-2 text-white font-medium text-sm tracking-wide uppercase group-hover:gap-3 transition-all">
                  View Gallery <ArrowRight className="w-4 h-4" />
                </span>
              </div>
              {/* Decorative circles */}
              <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full blur-2xl" />
              <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-white/10 rounded-full blur-xl" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
