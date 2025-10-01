// src/components/Hero.jsx

import Link from 'next/link';

export default function Hero() {
  return (
    <section className="text-center py-12 md:py-24 lg:py-56 bg-gray-600/20"> {/* Menyesuaikan padding dan background */}
      <h1 className="text-4xl md:text-5xl lg:text-6xl tracking-tight text-white bg-clip-text bg-gradient-to-r leading-tight">
        Tugas Beres
      </h1>
      <h1 className="text-4xl md:text-5xl lg:text-6xl tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600 leading-tight">
        Kamu Fokus Masa Depan
      </h1>
      <p className="mt-6 text-sm md:text-base text-gray-400 max-w-3xl mx-auto">
        JokiTugas Kilat hadir sebagai solusi cerdas untuk tugas-tugas kuliahmu.
        Mulai dari esai ringan hingga desain website, kami kerjakan dengan cepat, aman, dan hasil terbaik.
      </p>
      <div className="mt-10">
        <Link 
          href="#form-pemesanan" 
          className="text-sm bg-emerald-800 hover:bg-emerald-700 border-1 border-emerald-400 text-white py-3 px-5 rounded-lg transform hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-0 focus:ring-emerald-500/50"
        >
          Mulai Pesan
        </Link>
      </div>
    </section>
  );
}