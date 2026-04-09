"use client";
import React from "react";

import { useRouter } from "next/navigation";

function LandingCard({ title }: { title: string }) {
  const router = useRouter();
  const handleClick = () => {
    if (title === "Consultas") {
      router.push("/consultas");
    } else if (title === "Atención en urgencias") {
      router.push("/atencion-en-urgencias");
    } else if (title === "Solicitud de expedientes") {
      router.push("/solicitud-de-expedientes");
    } else if (title === "Estudios de laboratorio") {
      router.push("/estudios-de-laboratorio");
    }
  };
  return (
    <button
      className="bg-white/90 rounded-2xl shadow-lg px-4 sm:px-8 py-8 text-xl font-medium text-blue-800 hover:scale-105 hover:shadow-2xl transition-all border-2 border-blue-100 hover:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-300 w-full min-h-30 flex items-center justify-center text-center"
      style={{ marginLeft: 'auto', marginRight: 'auto' }}
      onClick={handleClick}
    >
      {title}
    </button>
  );
}

export default function LandingPage() {
  return (
        <div className="w-full min-h-125 flex-1 flex flex-col bg-linear-to-br from-blue-50 to-blue-200 px-4 py-8 sm:px-8 sm:pt-8 md:px-12 md:pt-10">
      {/* Main Content */}
      <main className="flex-1 w-full flex flex-col items-stretch justify-center">
        <div className="w-full max-w-6xl mx-auto flex flex-col md:flex-row md:items-start md:gap-16 gap-8">
          <div className="flex-1 flex flex-col justify-start md:justify-center md:pt-8">
            <h1 className="text-4xl md:text-5xl font-semibold text-blue-900 mb-8 md:mb-12 tracking-tight text-left md:text-left">Trámites</h1>
            <p className="text-blue-800 text-lg md:text-xl mb-8 md:mb-0 max-w-md md:max-w-none">Accede a los servicios y gestiones más importantes de MediNova de forma rápida y sencilla.</p>
          </div>
          <div className="flex-2 w-full">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8 w-full">
              <LandingCard title="Consultas" />
              <LandingCard title="Atención en urgencias" />
              <LandingCard title="Solicitud de expedientes" />
              <LandingCard title="Estudios de laboratorio" />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
