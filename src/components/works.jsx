// src/components/HowItWorks.jsx

export default function HowItWorks() {
  return (
    <section className="py-20 md:py-24 bg-gray-600/20">
      {/* Judul Seksi */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl tracking-tight text-gray-200">
          Prosesnya Gampang Banget
        </h2>
        <p className="mt-6 text-sm md:text-base text-gray-400 max-w-xl mx-auto">
          Hanya dalam 3 langkah mudah, tugasmu langsung kami kerjakan dan kirim tepat waktu.
        </p>
      </div>

      {/* Grid Tiga Kolom untuk Langkah-langkah (dengan Card Style) */}
      <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
        
        {/* Card Langkah 1 */}
        <div className="bg-gray-800/50 backdrop-blur-sm border border-emerald-500/30 rounded-xl p-6 flex flex-col items-center text-center">
          <div className="flex items-center justify-center h-16 w-16 rounded-full bg-emerald-900/50 border-2 border-emerald-500/30 text-emerald-400 font-bold text-2xl mb-5">
            1
          </div>
          <h3 className="text-xl font-semibold text-white">Isi Form & Kirim Materi</h3>
          <p className="mt-2 text-gray-400">
            Jelaskan detail tugas, upload semua file materi pendukung. Semakin detail, semakin baik!
          </p>
        </div>

        {/* Card Langkah 2 */}
        <div className="bg-gray-800/50 backdrop-blur-sm border border-emerald-500/30 rounded-xl p-6 flex flex-col items-center text-center">
          <div className="flex items-center justify-center h-16 w-16 rounded-full bg-emerald-900/50 border-2 border-emerald-500/30 text-emerald-400 font-bold text-2xl mb-5">
            2
          </div>
          <h3 className="text-xl font-semibold text-white">Konfirmasi & Pembayaran</h3>
          <p className="mt-2 text-gray-400">
            Kami akan menghubungimu untuk konfirmasi harga dan petunjuk pembayaran yang mudah.@TyronBache twitter image
          </p>
        </div>

        {/* Card Langkah 3 */}
        <div className="bg-gray-800/50 backdrop-blur-sm border border-emerald-500/30 rounded-xl p-6 flex flex-col items-center text-center">
          <div className="flex items-center justify-center h-16 w-16 rounded-full bg-emerald-900/50 border-2 border-emerald-500/30 text-emerald-400 font-bold text-2xl mb-5">
            3
          </div>
          <h3 className="text-xl font-semibold text-white">Tugas Selesai & Dikirim</h3>
          <p className="mt-2 text-gray-400">
            Tugasmu kami selesaikan tepat waktu dan hasilnya langsung kami kirim via email/WA.
          </p>
        </div>
      </div>
    </section>
  );
}