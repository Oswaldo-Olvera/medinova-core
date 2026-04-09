"use client";
import React from "react";

export default function LaboratorioPage() {
  return (
    <div className="w-full min-h-[500px] flex-1 flex flex-col items-center justify-center bg-linear-to-br from-blue-50 to-blue-200 py-12 px-4">
      <h1 className="text-4xl md:text-5xl font-bold text-blue-950 mb-4 tracking-tight text-center">Estudios de laboratorio</h1>
      <p className="text-blue-900/90 text-lg md:text-xl mb-4 text-center max-w-3xl">En esta sección podrás solicitar estudios de laboratorio indicados por un médico, así como descargar o consultar resultados o solicitar una copia impresa.<br/>Es importante seguir las indicaciones previas, como ayuno u otras preparaciones, según el tipo de estudio.</p>
      <p className="text-blue-700/80 text-base mb-4 text-center max-w-2xl">Debes contar con una orden médica vigente para realizar el estudio.</p>
      <div className="mb-8 w-full max-w-xl">
        <h2 className="text-xl font-semibold text-blue-800 mb-2">Proceso:</h2>
        <ol className="list-decimal list-inside text-blue-700 space-y-1 pl-4">
          <li>Solicita tu estudio</li>
          <li>Se valida la orden médica</li>
          <li>Se asigna fecha para la toma de muestra</li>
        </ol>
      </div>
      <a
        href="https://docs.google.com/forms/d/e/1FAIpQLScKX5_ZFh-UzIXLGMHCBpqLA8k5O-Gtlh9eHf33fUwm_kweZw/viewform?usp=publish-editor"
        className="inline-block px-6 py-3 rounded-xl bg-blue-700 text-white font-semibold text-lg shadow-md hover:bg-blue-800 transition mb-2"
        target="_blank"
        rel="noopener noreferrer"
      >
        Completar formulario de laboratorio
      </a>
    </div>
  );
}
