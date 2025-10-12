import React from "react";
import CardTugasPopuler from "./card/cardTugasPopuler";
import dataTugasPopuler from "@/utils/dataTugasPopuler";

export default function TugasPopuler() {
  return (
    <div className="relative py-4 sm:py-8 bg-gray-600/20">
      <div className="container mx-auto px-2 max-w-4xl">
        <h1 className="text-4xl md:text-5xl lg:text-6xl pb-3 tracking-tight text-center text-white bg-clip-text bg-gradient-to-r leading-tight">
          Tugas Paling{" "}
          <span className="text-4xl md:text-5xl lg:text-6xl tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600 leading-tight">
            Populer
          </span>
        </h1>
        <p className="mt-6 text-sm md:text-base pb-8 text-center text-gray-400 max-w-3xl mx-auto">
          Kami telah berkomitmen dan dipercaya untuk mengerjakan ratusan tugas
          kuliah dan sekolah yang berbeda setiap bulannya. Berikut ini adalah
          beberapa tugas paling populer dan sering dikerjakan versi Kami selama
          beberapa bulan terakhir. Yuk buruan cek apakah tugas kamu ada di
          daftar tugas populer.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {dataTugasPopuler.map((tugas) => (
            <CardTugasPopuler
              key={tugas.id}
              title={tugas.title}
              description={tugas.description}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
