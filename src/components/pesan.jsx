{/* --- FORM PEMESANAN --- */}
        <main>
          <div className="max-w-3xl mx-auto bg-gray-800/50 backdrop-blur-sm border border-emerald-500/30 rounded-2xl p-6 md:p-8">
            <h2 className="text-2xl font-semibold mb-6 text-center text-gray-200">Form Pemesanan Jasa</h2>
            
            <form className="space-y-6">
              {/* Nama & Kontak dalam satu baris di layar besar */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="nama_pemesan" className="block text-sm font-medium text-gray-300 mb-2">
                    Nama Kamu
                  </label>
                  <input 
                    type="text" 
                    id="nama_pemesan"
                    placeholder="Contoh: Budi Santoso"
                    className="w-full bg-gray-900/70 border border-gray-700 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all duration-300" 
                  />
                </div>
                <div>
                  <label htmlFor="kontak_pemesan" className="block text-sm font-medium text-gray-300 mb-2">
                    Kontak (WA / Email)
                  </label>
                  <input 
                    type="text" 
                    id="kontak_pemesan"
                    placeholder="0812xxxxxxxx / budi@email.com"
                    className="w-full bg-gray-900/70 border border-gray-700 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all duration-300" 
                  />
                </div>
              </div>

              {/* Mata Kuliah */}
              <div>
                <label htmlFor="mata_kuliah" className="block text-sm font-medium text-gray-300 mb-2">
                  Mata Kuliah
                </label>
                <input 
                  type="text" 
                  id="mata_kuliah"
                  placeholder="Contoh: Pemrograman Web Lanjut"
                  className="w-full bg-gray-900/70 border border-gray-700 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all duration-300" 
                />
              </div>

              {/* Deskripsi Tugas */}
              <div>
                <label htmlFor="deskripsi_tugas" className="block text-sm font-medium text-gray-300 mb-2">
                  Deskripsi Singkat Tugas
                </label>
                <textarea 
                  id="deskripsi_tugas" 
                  rows="4"
                  placeholder="Jelaskan detail tugasnya di sini. Misalnya: 'Buat website landing page produk kopi dengan Next.js dan Tailwind CSS...'"
                  className="w-full bg-gray-900/70 border border-gray-700 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all duration-300"
                ></textarea>
              </div>

              {/* Upload File & Deadline */}
              <div className="grid md:grid-cols-2 gap-6 items-end">
                <div>
                  <label htmlFor="file_materi" className="block text-sm font-medium text-gray-300 mb-2">
                    Upload File Materi (Opsional)
                  </label>
                  <input 
                    type="file" 
                    id="file_materi"
                    className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-emerald-500/10 file:text-emerald-300 hover:file:bg-emerald-500/20"
                  />
                </div>
                <div>
                  <label htmlFor="deadline" className="block text-sm font-medium text-gray-300 mb-2">
                    Deadline
                  </label>
                  <input 
                    type="date" 
                    id="deadline"
                    className="w-full bg-gray-900/70 border border-gray-700 rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all duration-300" 
                  />
                </div>
              </div>

              {/* Tombol Kirim */}
              <div className="pt-4">
                <button 
                  type="submit"
                  className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-3 px-4 rounded-lg shadow-lg shadow-emerald-500/20 transform hover:scale-[1.02] transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-emerald-500/50"
                >
                  Kirim Pesanan
                </button>
              </div>
            </form>
          </div>
        </main>