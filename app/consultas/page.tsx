"use client";
import React from "react";

export default function ConsultasPage() {
  return (
    <div className="w-full min-h-[500px] flex-1 flex flex-col items-center justify-center bg-linear-to-br from-blue-50 to-blue-200 py-12 px-4">
      <h1 className="text-4xl md:text-5xl font-bold text-blue-950 mb-4 tracking-tight text-center">Consultas</h1>
      <p className="text-blue-900/90 text-lg md:text-xl mb-4 text-center max-w-3xl">En esta sección podrás agendar consultas médicas en tu clínica correspondiente. Puedes solicitar consultas de medicina general, especialidad o seguimiento, dependiendo de tus necesidades.</p>
      <p className="text-blue-700/80 text-base mb-6 text-center max-w-2xl">Para realizar tu solicitud es necesario contar con tus datos personales y tener vigente tu derecho al servicio médico.</p>
      <div className="mb-8 w-full max-w-xl">
        <h2 className="text-xl font-semibold text-blue-800 mb-2">Proceso:</h2>
        <ol className="list-decimal list-inside text-blue-700 space-y-1 pl-4">
          <li>Llena el formulario con tus datos</li>
          <li>Se validará tu información</li>
          <li>Se asignará fecha y horario disponible</li>
        </ol>
      </div>
      <a
        href="https://docs.google.com/forms/d/e/1FAIpQLSfzpy3b8evoT7i45gRITSX6WEgVgxyw_SW1XOTK4ekYYRS4Lg/viewform?usp=publish-editor"
        className="inline-block px-6 py-3 rounded-xl bg-blue-700 text-white font-semibold text-lg shadow-md hover:bg-blue-800 transition mb-2"
        target="_blank"
        rel="noopener noreferrer"
      >
        Agendar consulta
      </a>
    </div>
  );
}