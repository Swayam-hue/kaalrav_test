<div align="center">

  <img src="https://ik.imagekit.io/aursh/assets/random/kaalrav2026_final.webp?updatedAt=1772011793733" alt="Kaalrav 2026 Logo" width="500" />

  # 🏮 Kaalrav 2026: Echoes of Asia 🏮
  ### The Annual Cultural Fest of Sikkim Manipal Institute of Technology (SMIT)

  [![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)](https://react.dev/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
  [![Vite](https://img.shields.io/badge/Vite-7.x-646CFF?style=for-the-badge&logo=vite)](https://vitejs.dev/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.x-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
  [![Supabase](https://img.shields.io/badge/Supabase-DB-3ECF8E?style=for-the-badge&logo=supabase)](https://supabase.com/)

  <p align="center">
    <b>A premium, high-performance web experience for Northeast India's most awaited cultural extravaganza.</b>
    <br />
    Explore the vibrant cultures of Asia through a cinematic digital interface.
  </p>

  [🌐 Live Demo](https://kaalrav.in) • [🎨 Design Vibe](https://kaalrav.in/gallery) • [📅 Events](https://kaalrav.in/events)

</div>

---

## 🏛️ About The Theme: "Echoes of Asia"
**Kaalrav 2026** invites you to a journey across the diverse landscapes of Asia. From the serene traditions of the East to the pulsating energy of modern metropolitan hubs, we celebrate the threads that bind the continent together—art, music, and shared heritage.

---

## ✨ Key Features

- **🎬 Cinematic Hero Experience**: Immersive parallax video background with dynamic ambient light leakage synchronized with video edges.
- **🎨 Interactive Artist Reveal**: A skeuomorphic "Move the Cards" interaction built with GSAP and Motion to build hype for headliners.
- **🖼️ Premium Galleries**: Choose between a high-performance **Circular Gallery** for mobile or a smooth **Parallax Scroll Gallery** for desktop.
- **🎫 Robust Registration System**: 
  - Dynamic event slotting with live Supabase synchronization.
  - Multi-event registration in a single flow.
  - Team member management with real-time validation.
  - College-specific registration limits and verification.
- **💳 Integrated Payment Gateway**: 
  - On-site UPI QR generation via `qrcode.react`.
  - UTR-based transaction tracking and verification.
  - Manual admin verification dashboard for payment approvals.
- **🛡️ Admin Suite**: A full-featured internal dashboard to manage registrations, verify payments, and monitor event footfall.
- **🚀 Ultra Fast**: Built on Vite 7 and React 19 for instantaneous page transitions and sub-second load times.

---

## 🛠️ Tech Stack

### Frontend
- **Framework**: React 19 (Functional Components, Hooks)
- **Styling**: Tailwind CSS 4.x, CSS Modules, Styled Components
- **Animations**: Framer Motion (Motion), GSAP (GreenSock)
- **Icons**: Lucide React
- **Routing**: React Router 7

### Backend & Infrastructure
- **Database/Auth**: Supabase (PostgreSQL)
- **State/Data**: Live JSON-based event configuration
- **Deployment**: Vercel

---

## 📂 Project Structure

```bash
frontend/
├── src/
│   ├── assets/           # Static assets, fonts, and global JSON data
│   ├── components/       # Reusable UI components (Nav, Footer, Cards)
│   │   ├── ui/           # High-level interactive UI elements (Galleries, Scramble text)
│   │   └── ...           # Specialized components (Lanterns, Stars, Ambient Light)
│   ├── config/           # Application configuration (Supabase, API keys)
│   ├── hooks/            # Custom React hooks
│   ├── lib/              # Library initializations (Supabase client)
│   ├── pages/            # Page-level components (Home, Events, Register, Admin)
│   ├── utils/            # Helper functions and business logic
│   └── main.tsx          # Application entry point
├── public/               # Static public assets (Videos, Logos)
└── tailwind.config.js    # Tailwind CSS configuration
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/aursh24/kaalrav26.git
   cd kaalrav26/frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Environment Variables**
   Create a `.env` file in the root directory:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   VITE_UPI_ID=your_festival_upi_id
   ```

4. **Run development server**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

---

## 📸 Screenshots

<div align="center">
  <table>
    <tr>
      <td><img src="https://ik.imagekit.io/aursh/assets/random/home.webp" width="200" alt="Home Screen" /><br /><sub>Home Screen</sub></td>
      <td><img src="https://ik.imagekit.io/aursh/assets/random/events.webp" width="200" alt="Events Page" /><br /><sub>Events Page</sub></td>
    </tr>
  </table>
</div>

---

## 🤝 Contributing
Kaalrav is a community-driven festival. If you're an SMIT student looking to contribute to the tech team, feel free to reach out to the Cultural Committee.

---

## 📄 License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

<div align="center">
  <br />
  <p>Made with ❤️ by the <b>SMIT Kaalrav Dev Team</b></p>
  <p>🏮 See you at Kaalrav '26! 🏮</p>
</div>
