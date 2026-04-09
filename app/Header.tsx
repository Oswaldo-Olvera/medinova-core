"use client";
import React, { useState, useRef, useEffect, RefObject } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Cierra el menú si se da click fuera
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }
    if (menuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [menuOpen]);

  return (
    <header className="w-full flex items-center justify-between px-8 py-8 bg-white shadow-md relative">
      <Link href="/" className="flex items-center gap-3 group cursor-pointer">
        <div className="rounded-full p-0 flex items-center justify-center group-hover:scale-105 transition-transform">
          <Image src="/logomedi.png" alt="Logo MediNova" width={112} height={112} priority />
        </div>
        <span className="text-3xl md:text-4xl font-bold text-blue-900 tracking-tight group-hover:text-blue-700 transition-colors">MediNova</span>
      </Link>
      <div className="flex items-center gap-4">
        <button className="p-2 rounded-full hover:bg-blue-100 transition">
          <svg width="24" height="24" fill="none" stroke="#2563eb" strokeWidth="2" viewBox="0 0 24 24">
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
        </button>
        <div className="relative" ref={menuRef}>
          <button
            className="p-2 rounded-full hover:bg-blue-100 transition"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Abrir menú"
          >
            <svg width="28" height="28" fill="none" stroke="#2563eb" strokeWidth="2" viewBox="0 0 28 28">
              <line x1="4" y1="7" x2="24" y2="7"/>
              <line x1="4" y1="14" x2="24" y2="14"/>
              <line x1="4" y1="21" x2="24" y2="21"/>
            </svg>
          </button>
          {menuOpen && (
            <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-blue-100 z-50 animate-fade-in">
              <ul className="flex flex-col py-2">
                <li>
                  <Link href="/consultas" className="block px-6 py-3 text-blue-900 hover:bg-blue-50 hover:text-blue-700 transition" onClick={() => setMenuOpen(false)}>
                    Consultas
                  </Link>
                </li>
                <li>
                  <Link href="/atencion-en-urgencias" className="block px-6 py-3 text-blue-900 hover:bg-blue-50 hover:text-blue-700 transition" onClick={() => setMenuOpen(false)}>
                    Atención en urgencias
                  </Link>
                </li>
                <li>
                  <Link href="/solicitud-de-expedientes" className="block px-6 py-3 text-blue-900 hover:bg-blue-50 hover:text-blue-700 transition" onClick={() => setMenuOpen(false)}>
                    Solicitud de expedientes
                  </Link>
                </li>
                <li>
                  <Link href="/estudios-de-laboratorio" className="block px-6 py-3 text-blue-900 hover:bg-blue-50 hover:text-blue-700 transition" onClick={() => setMenuOpen(false)}>
                    Estudios de laboratorio
                  </Link>
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
