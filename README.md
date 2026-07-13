# Sacred Temple Invitation Website (වැව්ගල පුරාණ විහාරය)

A premium, production-ready invitation website for the foundation-stone laying ceremony of the Peshawalalu and Garbhaya of the **Muniguna Maha Seya** at **Wewgala Purana Viharaya**, Sri Lanka.

Built from scratch utilizing React 18, Vite, Tailwind CSS, Framer Motion, and React Icons. It is highly responsive (Mobile First), SEO-optimized, and configured for instant deployment on GitHub and Vercel.

## 🏯 Key Features & Experience Flow

1. **Sacred Loading Screen**: Minimalist black screen with a slowly rotating golden Dharma Chakra SVG.
2. **Ancient Temple Entrance**: Atmospheric stone doorway featuring pillars, Muragala (guard stones), and a Sandakada Pahana (moonstone) base. Leaking golden volumetric rays and mist evoke a sacred morning vibe.
3. **Heavy Door Opening Experience**: Clicking the invitation button triggers a 3-second heavy door slide animation accompanied by smooth camera forward movement (zoom/pan) into the temple.
4. **Cinematic Background Music**: A global audio instance fades in smoothly (0 to 0.5 volume over 1s) once the doors open. A corner floating control allows visitors to easily Mute / Unmute.
5. **Drifting Lotus Petals**: GPU-accelerated HTML5 canvas overlay mimicking gentle, slow falling lotus petals with pink-to-gold gradients.
6. **Sacred Invitation Details**: Beautifully styled Sinhala text, blessings, and event details outlined in a traditional stone-carving border motif.
7. **Event Countdown**: Real-time responsive timer counting down to the ceremony (September 27, 2026 at 09:09 AM).
8. **Infinite Photo Carousel**: A continuous, seamless horizontal marquee slider (Right → Left) displaying 7 portrait photos (aspect ratio 4:5) with staggered Ken Burns animations.
9. **Responsive Map & Contact**: Fully responsive Google Maps iframe of Wewgala Purana Viharaya and a direct dial CTA button for temple inquiries.
10. **Dhammapada Verse Footer**: Citation of the sacred Dhammapada verse in Pali/Sinhala alongside elegant Nova Shift branding.

---

## 🛠️ Tech Stack
- **Framework**: React 18.3
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v3
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Deployment**: Vercel & GitHub ready

---

## 🚀 Getting Started

### Local Setup
1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd TempleInvitation
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

---

## 🎨 Swapping with Your Custom Assets

To complete the website with your custom files, place them in the following directories:

### 1. Background Music
- Path: `/public/music.mp3`
- Format: MP3 file (recommended size: under 5MB for fast loading).

### 2. 7 Portrait Gallery Photos
- Paths:
  - `/public/assets/gallery1.jpg`
  - `/public/assets/gallery2.jpg`
  - `/public/assets/gallery3.jpg`
  - `/public/assets/gallery4.jpg`
  - `/public/assets/gallery5.jpg`
  - `/public/assets/gallery6.jpg`
  - `/public/assets/gallery7.jpg`
- Aspect Ratio: **4:5** (Desktop: 320x400, Tablet: 260x325, Mobile: 220x275)
- *Note: If a local file is missing, the code automatically falls back to beautiful high-resolution temple/Buddhist Unsplash images, ensuring the site never breaks.*

### 3. Sharing Image (OpenGraph Link Previews)
- Path: `/public/og-image.jpg`
- Format: JPEG/PNG image (size: 1200x630px recommended for social share cards).

---

## 💎 Customizations
- **Countdown Target**: Modify the date inside `src/sections/Countdown.jsx` (`TARGET_DATE` variable).
- **Navbar Links & Scroll**: Sections can be added or updated dynamically in `src/components/Navbar.jsx`.
- **Primary Color Accents**: Change theme colors within `tailwind.config.js` under `theme.extend.colors.temple`.

---

## 📜 License & Credits
- Design & Branding: **Nova Shift**
- Verse Citation: **Dhammapada**
