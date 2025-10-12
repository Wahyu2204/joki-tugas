import React from 'react';

export default function CardTugasPopuler({ title, description }) {
  return (
    <div className="group relative cursor-pointer overflow-hidden bg-gray-600/20 px-4 pt-6 pb-6 shadow-xl ring-1 ring-gray-900/5 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl sm:mx-auto sm:max-w-xs sm:rounded-lg sm:px-6">
      <span className="absolute top-6 z-0 h-16 w-16 rounded-full bg-emerald-800 transition-all duration-300 group-hover:scale-[10]"></span>
      <div className="relative z-10 mx-auto max-w-sm">
        <span className="grid h-16 w-16 place-items-center rounded-full bg-emerald-800 transition-all duration-300 group-hover:bg-emerald-800">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="h-8 w-8 text-white transition-all"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8.625 9.75a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375m-13.5 3.01c0 1.6 1.123 2.994 2.707 3.227 1.087.16 2.185.283 3.293.369V21l4.184-4.183a1.14 1.14 0 01.778-.332 48.294 48.294 0 005.83-.498c1.585-.233 2.708-1.626 2.708-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0012 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018z"
            />
          </svg>
        </span>
        <div className="space-y-4 pt-4 text-sm leading-6 text-gray-600 transition-all duration-300 group-hover:text-white/90">
          <h3 className="font-semibold text-white">{title}</h3>
          <p>{description}</p>
        </div>
        <div className="pt-4 text-sm font-semibold leading-6">
          <p>
            <a href="#" className="text-green-400 transition-all duration-300 group-hover:text-white">
              Selengkapnya &rarr;
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}