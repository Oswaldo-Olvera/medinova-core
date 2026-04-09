"use client";
import React from "react";

export default function ExpedientesPage() {
  return (
    <div className="w-full min-h-[500px] flex-1 flex flex-col items-center justify-center bg-linear-to-br from-blue-50 to-blue-200 py-12 px-4">
      <h1 className="text-4xl md:text-5xl font-bold text-blue-950 mb-4 tracking-tight text-center">Solicitud de expedientes</h1>
      <p className="text-blue-900/90 text-lg md:text-xl mb-4 text-center max-w-3xl">Aquí puedes solicitar tu expediente clínico o información médica registrada en la institución. Este documento puede ser requerido para trámites personales, continuidad médica o consultas externas.</p>
      <p className="text-blue-700/80 text-base mb-4 text-center max-w-2xl">Es importante que el solicitante sea el titular o un representante autorizado.</p>
      <p className="text-blue-800 font-semibold mb-4 text-center max-w-2xl">Tiempo de entrega: <span className="font-normal">sujeto a validación administrativa.</span></p>
      <p className="text-blue-700 text-base mb-6 text-center max-w-2xl">Consulta los requisitos y completa el formulario para iniciar tu solicitud.</p>
      <a
        href="https://docs.google.com/forms/d/e/1FAIpQLSdNbq-PKSincZPJO24GDHNGF7pb8jmQuka8QJdxKNCsb5eI6A/viewform?usp=publish-editor"
        className="inline-block px-6 py-3 rounded-xl bg-blue-700 text-white font-semibold text-lg shadow-md hover:bg-blue-800 transition mb-2"
        target="_blank"
        rel="noopener noreferrer"
      >
        Completar formulario de expediente
      </a>
    </div>
  );
}
