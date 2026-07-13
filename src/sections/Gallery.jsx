import React from 'react'

// Import local photos directly so Vite can hash and bundle them correctly
import img1 from '../assets/1.jpg'
import img2 from '../assets/2.jpg'
import img3 from '../assets/3.jpg'
import img4 from '../assets/4.jpg'
import img5 from '../assets/5.jpg'
import img6 from '../assets/6.jpg'
import img7 from '../assets/7.jpg'

const FALLBACK_IMAGES = [
  "https://images.unsplash.com/photo-1546708973-b339540b5162?q=80&w=600&auto=format&fit=crop", // Sri Lankan Dagoba
  "https://images.unsplash.com/photo-1608958416752-9bfbdab38db0?q=80&w=600&auto=format&fit=crop", // Serene Buddha Statue
  "https://images.unsplash.com/photo-1560160290-7db075a31a98?q=80&w=600&auto=format&fit=crop", // Lotus Flower
  "https://images.unsplash.com/photo-1590001155093-a3c66ab0c3ff?q=80&w=600&auto=format&fit=crop", // Temple Carving Detail
  "https://images.unsplash.com/photo-1620619767323-b95a89183081?q=80&w=600&auto=format&fit=crop", // Ancient Stone Pillar
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=600&auto=format&fit=crop", // Sunset sky
  "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?q=80&w=600&auto=format&fit=crop"  // Moonstone Carving
]

const GALLERY_IMAGES = [img1, img2, img3, img4, img5, img6, img7]

const GALLERY_ITEMS = Array.from({ length: 7 }).map((_, idx) => ({
  id: idx,
  localSrc: GALLERY_IMAGES[idx],
  fallbackSrc: FALLBACK_IMAGES[idx],
  alt: `වැව්ගල පුරාණ විහාරය සේයාරුව ${idx + 1}`
}))

export default function Gallery() {
  const handleImageError = (e, fallback) => {
    e.target.src = fallback
  }

  return (
    <section
      id="gallery"
      className="relative w-full py-12 overflow-hidden bg-[#0d0907]/20 flex flex-col items-center"
    >
      {/* Self-contained CSS injection for Ken Burns effects */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes kb-pan-1 {
          0% { transform: scale(1) translate(0, 0); }
          50% { transform: scale(1.1) translate(1%, -1%); }
          100% { transform: scale(1) translate(0, 0); }
        }
        @keyframes kb-pan-2 {
          0% { transform: scale(1.05) translate(0, 0); }
          50% { transform: scale(1.15) translate(-1%, 1%); }
          100% { transform: scale(1.05) translate(0, 0); }
        }
        .animate-kb-odd {
          animation: kb-pan-1 20s ease-in-out infinite;
        }
        .animate-kb-even {
          animation: kb-pan-2 24s ease-in-out infinite;
        }
      `}} />

      {/* Marquee Outer Container */}
      <div className="w-full flex overflow-hidden select-none py-6 mask-fade-edges">
        {/* Rolling Track (slides 0% to -50% forever) */}
        <div className="flex gap-0 animate-marquee hover:[animation-play-state:running] will-change-transform">
          
          {/* Track 1: First copy */}
          <div className="flex gap-6 pr-6 shrink-0">
            {GALLERY_ITEMS.map((item, index) => {
              const isEven = index % 2 === 0
              return (
                <div
                  key={`${item.id}-c1-${index}`}
                  className="relative overflow-hidden rounded-lg bg-[#140f0c] border border-temple-gold/15 shadow-md shadow-black/50 transition-all duration-500 hover:border-temple-gold/40 flex-shrink-0 group cursor-pointer
                             w-[220px] h-[275px] 
                             sm:w-[260px] h-[325px] 
                             md:w-[260px] md:h-[325px] 
                             lg:w-[320px] lg:h-[400px]"
                >
                  {/* Image Wrapper */}
                  <div className="w-full h-full overflow-hidden relative">
                    <img
                      src={item.localSrc}
                      alt={item.alt}
                      onError={(e) => handleImageError(e, item.fallbackSrc)}
                      loading="lazy"
                      className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                        isEven ? 'animate-kb-even' : 'animate-kb-odd'
                      }`}
                    />
                    {/* Subtle inner dark gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                  </div>
                </div>
              )
            })}
          </div>

          {/* Track 2: Identical copy for seamless looping */}
          <div className="flex gap-6 pr-6 shrink-0" aria-hidden="true">
            {GALLERY_ITEMS.map((item, index) => {
              const isEven = index % 2 === 0
              return (
                <div
                  key={`${item.id}-c2-${index}`}
                  className="relative overflow-hidden rounded-lg bg-[#140f0c] border border-temple-gold/15 shadow-md shadow-black/50 transition-all duration-500 hover:border-temple-gold/40 flex-shrink-0 group cursor-pointer
                             w-[220px] h-[275px] 
                             sm:w-[260px] h-[325px] 
                             md:w-[260px] md:h-[325px] 
                             lg:w-[320px] lg:h-[400px]"
                >
                  {/* Image Wrapper */}
                  <div className="w-full h-full overflow-hidden relative">
                    <img
                      src={item.localSrc}
                      alt={item.alt}
                      onError={(e) => handleImageError(e, item.fallbackSrc)}
                      loading="lazy"
                      className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                        isEven ? 'animate-kb-even' : 'animate-kb-odd'
                      }`}
                    />
                    {/* Subtle inner dark gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                  </div>
                </div>
              )
            })}
          </div>

        </div>
      </div>

      {/* CSS-based horizontal fade masking for a premium transition on edges */}
      <style dangerouslySetInnerHTML={{__html: `
        .mask-fade-edges {
          mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
          -webkit-mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
        }
      `}} />
    </section>
  )
}
