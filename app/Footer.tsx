import React from "react";

export default function Footer() {
  return (
    <footer className="w-full px-0 py-0 bg-[#232846] text-gray-100 border-t border-blue-900">
      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Columna 1: Logo y descripción */}
        <div className="flex flex-col gap-3">
          <span className="text-2xl font-bold tracking-wide text-white mb-2">MediNova</span>
          <p className="text-sm text-gray-300">Tu salud, nuestra prioridad. Atención médica integral y trámites rápidos en un solo lugar.</p>
        </div>
        {/* Columna 2: Contacto */}
        <div className="flex flex-col gap-2">
          <h3 className="text-base font-semibold mb-1 text-white">Contacto</h3>
          <div className="flex items-start gap-2 text-sm"><span>📍</span><span>Av. Salud Integral #245, Col. Bienestar, CDMX, C.P. 01230</span></div>
          <div className="flex items-center gap-2 text-sm"><span>📞</span><span>55 1234 5678</span></div>
          <div className="flex items-center gap-2 text-sm"><span>📧</span><a href="mailto:contacto@vidasanaclinica.com" className="underline hover:text-blue-300">contacto@vidasanaclinica.com</a></div>
          <div className="flex items-center gap-2 text-sm"><span>🕒</span><span>Lun-Vie 8:00-18:00, Sáb 9:00-14:00</span></div>
        </div>
        {/* Columna 3: Trámites y formularios */}
        <div className="flex flex-col gap-2">
          <h3 className="text-base font-semibold mb-1 text-white">Trámites y ayuda</h3>
          <span className="text-sm">¿Tienes dudas o trámites?</span>
          <span className="text-sm">Utiliza nuestros <span className="font-medium">formularios en línea</span> para solicitudes rápidas y sencillas.</span>
        </div>
        {/* Columna 4: Legal */}
        <div className="flex flex-col gap-2">
          <h3 className="text-base font-semibold mb-1 text-white">Legal</h3>
          <a href="#" className="text-sm hover:underline">Aviso de privacidad</a>
          <a href="#" className="text-sm hover:underline">Términos y condiciones</a>
          <a href="#" className="text-sm hover:underline">Política de cookies</a>
        </div>
      </div>
      <div className="w-full text-center text-xs text-gray-400 py-3 bg-[#232846] border-t border-blue-900">© 2026 MediNova. Todos los derechos reservados.</div>
    </footer>
  );
}
