"use client";
import React from "react";

export default function UrgenciasPage() {
  return (
    <div className="w-full min-h-[500px] flex-1 flex flex-col items-center justify-center bg-linear-to-br from-blue-50 to-blue-200 py-12 px-4">
      <h1 className="text-4xl md:text-5xl font-bold text-blue-950 mb-4 tracking-tight text-center">Atención en urgencias</h1>
      <p className="text-blue-900/90 text-lg md:text-xl mb-4 text-center max-w-3xl">En esta sección, familiares o acompañantes pueden reportar una situación de urgencia médica para una atención más rápida y oportuna. Se consideran urgencias aquellos casos que ponen en riesgo la salud o la vida de la persona.</p>
      <div className="mb-4 w-full max-w-xl">
        <h2 className="text-xl font-semibold text-blue-800 mb-2">Ejemplos:</h2>
        <ul className="list-disc list-inside text-blue-700 space-y-1 pl-4">
          <li>Dolor intenso</li>
          <li>Accidentes</li>
          <li>Dificultad para respirar</li>
          <li>Pérdida del conocimiento</li>
        </ul>
      </div>
      <p className="text-blue-700/80 text-base mb-4 text-center max-w-2xl">Se recomienda proporcionar la información más completa posible para facilitar la atención del paciente.</p>
      <p className="text-red-700 font-semibold mb-6 text-center max-w-2xl">En caso de una emergencia grave, acude directamente a la unidad médica más cercana o comunícate a los servicios de emergencia.</p>
      <a
        href="https://docs.google.com/forms/d/e/1FAIpQLSeGwq6j86K5-IkVtZA6hm6byooPLVKQAkV5u-HGCp6XKGe92g/viewform?usp=publish-editor"
        className="inline-block px-6 py-3 rounded-xl bg-blue-700 text-white font-semibold text-lg shadow-md hover:bg-blue-800 transition mb-2"
        target="_blank"
        rel="noopener noreferrer"
      >
        Completar formulario de urgencia
      </a>
    </div>
  );
}
