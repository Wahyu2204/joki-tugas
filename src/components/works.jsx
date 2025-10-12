import styles from "../module/works.module.css"; // Import CSS module

export default function HowItWorks() {
  return (
    <div className="bg-gray-600/20 py-24 sm:py-32">
      <div className="mx-auto max-w-2xl px-6 lg:max-w-7xl lg:px-8">
        <h2 className="text-center text-base/7 font-semibold text-green-400">
          Prosesnya gampang banget
        </h2>
        <h1 className="text-4xl md:text-3xl lg:text-5xl tracking-tight text-center text-white bg-clip-text bg-gradient-to-r leading-tight">
          Cukup 3 Langkah Mudah Saja
        </h1>
        <div className="mt-10 grid gap-4 sm:mt-16 lg:grid-cols-3 lg:grid-rows-2">
          {/* Langkah 1 */}
          <div className="relative lg:row-span-2">
            <div className="absolute inset-px rounded-lg bg-gray-600/20 lg:rounded-l-4xl" />
            <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)] lg:rounded-l-[calc(2rem+1px)]">
              <div className="px-8 pt-8 pb-3 sm:px-10 sm:pt-10 sm:pb-0">
                <p className="mt-2 text-lg font-medium tracking-tight text-white max-lg:text-center">
                  1. Kirim Detail Tugas
                </p>
                <p className="mt-2 max-w-lg text-sm/6 text-gray-400 max-lg:text-center">
                  Upload file tugas atau kirim deskripsi lengkap. Semua mata
                  kuliah dan jenis tugas bisa kami kerjakan.
                </p>
              </div>
              <div className="@container relative min-h-120 w-full grow max-lg:mx-auto max-lg:max-w-sm flex items-center justify-center">
                <svg
                  width="200"
                  height="200"
                  viewBox="0 0 200 200"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="size-full object-contain"
                >
                  <rect
                    x="50"
                    y="40"
                    width="100"
                    height="120"
                    rx="8"
                    stroke="white"
                    strokeWidth="4"
                  />
                  <line
                    x1="65"
                    y1="60"
                    x2="135"
                    y2="60"
                    stroke="white"
                    strokeWidth="3"
                    strokeLinecap="round"
                    className={styles.animateWrite}
                  />
                  <line
                    x1="65"
                    y1="80"
                    x2="120"
                    y2="80"
                    stroke="white"
                    strokeWidth="3"
                    strokeLinecap="round"
                    className={styles.animateWrite}
                    style={{ animationDelay: "0.2s" }}
                  />
                  <line
                    x1="65"
                    y1="100"
                    x2="135"
                    y2="100"
                    stroke="white"
                    strokeWidth="3"
                    strokeLinecap="round"
                    className={styles.animateWrite}
                    style={{ animationDelay: "0.4s" }}
                  />
                  <path
                    d="M145 90L165 90L160 85M165 90L160 95"
                    stroke="#10b981"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={styles.animateSend}
                  />
                </svg>
              </div>
            </div>
            <div className="pointer-events-none absolute inset-px rounded-lg shadow-sm outline outline-white/15 lg:rounded-l-4xl" />
          </div>

          {/* Langkah 2 */}
          <div className="relative max-lg:row-start-1">
            <div className="absolute inset-px rounded-lg bg-gray-600/20 max-lg:rounded-t-4xl" />
            <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)] max-lg:rounded-t-[calc(2rem+1px)]">
              <div className="px-8 pt-8 sm:px-10 sm:pt-10">
                <p className="mt-2 text-lg font-medium tracking-tight text-white max-lg:text-center">
                  2. Lakukan Pembayaran
                </p>
                <p className="mt-2 max-w-lg text-sm/6 text-gray-400 max-lg:text-center">
                  Pilih metode pembayaran yang nyaman. Harga terjangkau dengan
                  kualitas terbaik.
                </p>
              </div>
              <div className="flex flex-1 items-center justify-center px-8 max-lg:pt-10 max-lg:pb-12 sm:px-10 lg:pb-2">
                <svg
                  width="150"
                  height="100"
                  viewBox="0 0 150 100"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full max-lg:max-w-xs"
                >
                  <rect
                    x="10"
                    y="20"
                    width="130"
                    height="80"
                    rx="8"
                    stroke="white"
                    strokeWidth="4"
                  />
                  <rect x="10" y="40" width="130" height="20" fill="white" />
                  <circle
                    cx="120"
                    cy="60"
                    r="18"
                    stroke="#10b981"
                    strokeWidth="4"
                    className={styles.animateScaleIn}
                  />
                  <path
                    d="M110 60L115 65L130 50"
                    stroke="#10b981"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={styles.animateCheckmark}
                  />
                </svg>
              </div>
            </div>
            <div className="pointer-events-none absolute inset-px rounded-lg shadow-sm outline outline-white/15 max-lg:rounded-t-4xl" />
          </div>

          {/* Langkah 3 */}
          <div className="relative max-lg:row-start-3 lg:col-start-2 lg:row-start-2">
            <div className="absolute inset-px rounded-lg bg-gray-600/20" />
            <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)]">
              <div className="px-8 pt-8 sm:px-10 sm:pt-10">
                <p className="mt-2 text-lg font-medium tracking-tight text-white max-lg:text-center">
                  3. Terima Hasil Tugas
                </p>
                <p className="mt-2 max-w-lg text-sm/6 text-gray-400 max-lg:text-center">
                  Tugasmu selesai tepat waktu dengan hasil berkualitas. Bebas
                  plagiarism dan sesuai permintaan.
                </p>
              </div>
              <div className="@container flex flex-1 items-center max-lg:py-6 lg:pb-2">
                <svg
                  width="150"
                  height="150"
                  viewBox="0 0 150 150"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-[min(152px,40cqw)]"
                >
                  <rect
                    x="25"
                    y="20"
                    width="100"
                    height="110"
                    rx="8"
                    stroke="white"
                    strokeWidth="4"
                  />
                  <path
                    d="M50 70L65 85L100 50"
                    stroke="#10b981"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={styles.animateCheckmark}
                  />
                  <path
                    d="M75 130V100M60 115L75 130L90 115"
                    stroke="white"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className={styles.animateDownload}
                  />
                </svg>
              </div>
            </div>
            <div className="pointer-events-none absolute inset-px rounded-lg shadow-sm outline outline-white/15" />
          </div>

          {/* Bagian Kenapa Pilih Kami */}
          <div className="relative lg:row-span-2">
            <div className="absolute inset-px rounded-lg bg-gray-600/20 max-lg:rounded-b-4xl lg:rounded-r-4xl" />
            <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)] max-lg:rounded-b-[calc(2rem+1px)] lg:rounded-r-[calc(2rem+1px)]">
              <div className="px-8 pt-8 pb-3 sm:px-10 sm:pt-10 sm:pb-0">
                <p className="mt-2 text-lg font-medium tracking-tight text-white max-lg:text-center">
                  Kenapa Pilih Kami?
                </p>
                <p className="mt-2 max-w-lg text-sm/6 text-gray-400 max-lg:text-center">
                  Tim ahli berpengalaman, garansi revisi, dan pengerjaan tepat
                  waktu. Privasi terjamin dan hasil berkualitas.
                </p>
              </div>
              <div className="relative min-h-120 w-full grow">
                <div className="absolute top-10 right-0 bottom-0 left-10 overflow-hidden rounded-tl-xl bg-gray-900/20 outline outline-emerald-400/30">
                  <div className="flex bg-gray-900/20 outline outline-white/5">
                    <div className="-mb-px flex text-sm/6 font-medium text-gray-400">
                      <div className="border-r border-b border-r-emerald-400/20 border-b-emerald-400/30 bg-white/5 px-4 py-2 text-white">
                        Testimonial.jsx
                      </div>
                      <div className="border-r border-gray-600/10 px-4 py-2">
                        Rating.jsx
                      </div>
                    </div>
                  </div>
                  <div className="px-6 pt-6 pb-14">
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <div className="flex-shrink-0">
                          <div className="h-8 w-8 rounded-full bg-green-500 flex items-center justify-center text-white text-sm font-bold">
                            A
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center">
                            <p className="text-sm font-medium text-white">
                              Andi
                            </p>
                            <div className="ml-2 flex items-center">
                              {[...Array(5)].map((_, i) => (
                                <svg
                                  key={i}
                                  className="h-4 w-4 text-yellow-400"
                                  fill="currentColor"
                                  viewBox="0 0 20 20"
                                >
                                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                              ))}
                            </div>
                          </div>
                          <p className="mt-1 text-sm text-gray-400">
                            Tugas saya selesai lebih cepat dari deadline,
                            hasilnya juga bagus!
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <div className="flex-shrink-0">
                          <div className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-sm font-bold">
                            S
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center">
                            <p className="text-sm font-medium text-white">
                              Siti
                            </p>
                            <div className="ml-2 flex items-center">
                              {[...Array(5)].map((_, i) => (
                                <svg
                                  key={i}
                                  className="h-4 w-4 text-yellow-400"
                                  fill="currentColor"
                                  viewBox="0 0 20 20"
                                >
                                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                              ))}
                            </div>
                          </div>
                          <p className="mt-1 text-sm text-gray-400">
                            Makalah saya dapat nilai A! Terima kasih atas
                            bantuannya.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="pointer-events-none absolute inset-px rounded-lg shadow-sm outline outline-white/15 max-lg:rounded-b-4xl lg:rounded-r-4xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
