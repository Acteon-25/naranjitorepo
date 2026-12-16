"use client";

import React from "react";
import Image from "next/image";

interface MascotProps {
  className?: string;
  accentColor?: string;
}

export function NaranjitoMascot({
  className = "w-56 h-56",
  accentColor = "#FF6B00",
}: MascotProps) {
  return (
    <svg
      viewBox="0 0 260 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Ilustración de Naranjito Promart"
    >
      {/* Sombra suave */}
      <ellipse cx="130" cy="236" rx="68" ry="12" fill="#222222" fillOpacity="0.08" />

      {/* Cuerpo naranja redondo */}
      <circle cx="130" cy="142" r="72" fill={accentColor} />
      <circle
        cx="130"
        cy="142"
        r="72"
        fill="url(#naranjitoShine)"
        fillOpacity="0.45"
      />

      {/* Brillo lateral */}
      <ellipse
        cx="96"
        cy="112"
        rx="16"
        ry="24"
        transform="rotate(-24 96 112)"
        fill="#FFFFFF"
        fillOpacity="0.22"
      />

      {/* Textura sutil de cítrico */}
      <circle cx="174" cy="164" r="3" fill="#FFFFFF" fillOpacity="0.26" />
      <circle cx="182" cy="150" r="2" fill="#FFFFFF" fillOpacity="0.26" />
      <circle cx="80" cy="166" r="2.5" fill="#FFFFFF" fillOpacity="0.24" />

      {/* Hojita verde fresca saliendo junto al casco */}
      <path
        d="M168 62C184 44 206 46 212 62C196 76 178 76 168 62Z"
        fill="#2E9E5B"
      />
      <path
        d="M168 62C180 60 194 58 205 61"
        stroke="#1C6E3D"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Casco de constructor amigable Promart */}
      <path
        d="M66 98C66 64 94 42 130 42C166 42 194 64 194 98H66Z"
        fill="#FFFFFF"
        stroke="#222222"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      {/* Cresta del casco */}
      <rect
        x="118"
        y="34"
        width="24"
        height="48"
        rx="10"
        fill={accentColor}
        stroke="#222222"
        strokeWidth="3.5"
      />
      {/* Visera del casco */}
      <path
        d="M54 98C54 92 60 88 68 88H192C200 88 206 92 206 98C206 104 200 107 192 107H68C60 107 54 104 54 98Z"
        fill="#F4F5F7"
        stroke="#222222"
        strokeWidth="4"
      />

      {/* Ojos alegres */}
      <circle cx="105" cy="138" r="9.5" fill="#222222" />
      <circle cx="155" cy="138" r="9.5" fill="#222222" />
      <circle cx="102" cy="134" r="3.2" fill="#FFFFFF" />
      <circle cx="152" cy="134" r="3.2" fill="#FFFFFF" />

      {/* Mejillas rosadas */}
      <ellipse cx="86" cy="152" rx="10" ry="6" fill="#FF3D00" fillOpacity="0.28" />
      <ellipse cx="174" cy="152" rx="10" ry="6" fill="#FF3D00" fillOpacity="0.28" />

      {/* Sonrisa grande y cálida */}
      <path
        d="M108 158C115 174 145 174 152 158"
        stroke="#222222"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* Brazo izquierdo saludando */}
      <path
        d="M62 148C42 138 32 118 40 104"
        stroke="#222222"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <circle cx="40" cy="100" r="10" fill="#FFFFFF" stroke="#222222" strokeWidth="3.5" />

      {/* Brazo derecho sosteniendo mini rodillo/brocha amigable */}
      <path
        d="M198 150C216 156 226 144 226 128"
        stroke="#222222"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <circle cx="226" cy="126" r="9.5" fill="#FFFFFF" stroke="#222222" strokeWidth="3.5" />
      <rect
        x="221"
        y="94"
        width="10"
        height="26"
        rx="4"
        fill="#222222"
      />
      <rect
        x="210"
        y="80"
        width="32"
        height="16"
        rx="6"
        fill="#FFFFFF"
        stroke="#222222"
        strokeWidth="3.5"
      />
      <rect x="214" y="83" width="24" height="5" rx="2.5" fill={accentColor} />

      {/* Botitas amigables */}
      <rect
        x="96"
        y="206"
        width="24"
        height="18"
        rx="9"
        fill="#222222"
      />
      <rect
        x="140"
        y="206"
        width="24"
        height="18"
        rx="9"
        fill="#222222"
      />

      <defs>
        <radialGradient
          id="naranjitoShine"
          cx="0"
          cy="0"
          r="1"
          gradientUnits="userSpaceOnUse"
          gradientTransform="translate(106 112) rotate(50) scale(110)"
        >
          <stop stopColor="#FFE1A8" />
          <stop offset="1" stopColor="#F26522" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  );
}

export function AnonymousNaranjitoAvatar({
  className = "w-10 h-10",
  accentColor = "#FF6B00",
}: MascotProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Avatar Naranjito Anónimo"
    >
      <circle cx="32" cy="32" r="32" fill="#FFF1E6" />
      <circle cx="32" cy="36" r="17" fill={accentColor} />
      {/* Casco */}
      <path
        d="M17 27C17 18.5 23.7 13 32 13C40.3 13 47 18.5 47 27H17Z"
        fill="#FFFFFF"
        stroke="#222222"
        strokeWidth="2.2"
      />
      <rect
        x="14"
        y="25.5"
        width="36"
        height="4.5"
        rx="2.25"
        fill="#F4F5F7"
        stroke="#222222"
        strokeWidth="2"
      />
      {/* Lentes oscuros simpáticos de incógnito */}
      <rect x="20" y="32" width="10" height="6" rx="2.5" fill="#222222" />
      <rect x="34" y="32" width="10" height="6" rx="2.5" fill="#222222" />
      <path d="M30 34.5H34" stroke="#222222" strokeWidth="2.2" />
      {/* Sonrisa */}
      <path
        d="M27 42.5C29 45 35 45 37 42.5"
        stroke="#222222"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PromartOrangeSliceIcon({
  className = "w-6 h-6",
  accentColor = "#FF6B00",
}: MascotProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <circle cx="16" cy="17" r="12" fill={accentColor} />
      <circle cx="16" cy="17" r="9.5" stroke="#FFFFFF" strokeWidth="1.5" strokeOpacity="0.8" />
      <path d="M16 7.5V26.5M6.5 17H25.5M9.3 10.3L22.7 23.7M22.7 10.3L9.3 23.7" stroke="#FFFFFF" strokeWidth="1.3" strokeOpacity="0.7" />
      <path d="M16 5C18.5 2.5 22 2.8 23.2 5.2C20.5 7 17.8 6.8 16 5Z" fill="#2E9E5B" />
    </svg>
  );
}

export function FloatingNaranjitoDecorations({
  accentColor = "#FF6B00",
}: {
  accentColor?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Naranjita flotante arriba izquierda */}
      <svg
        viewBox="0 0 80 80"
        className="absolute top-14 left-6 w-14 h-14 opacity-20 animate-float-slow"
      >
        <circle cx="40" cy="44" r="24" fill={accentColor} />
        <path d="M40 18C47 10 58 11 60 19C52 24 44 23 40 18Z" fill="#2E9E5B" />
      </svg>

      {/* Llave / herramienta geométrica abajo izquierda */}
      <svg
        viewBox="0 0 96 96"
        className="hidden md:block absolute bottom-12 left-12 w-20 h-20 opacity-15"
      >
        <rect
          x="18"
          y="40"
          width="60"
          height="16"
          rx="8"
          transform="rotate(-30 48 48)"
          fill={accentColor}
        />
        <circle cx="30" cy="58" r="12" fill="#222222" fillOpacity="0.4" />
      </svg>

      {/* Formas geométricas redondeadas arriba derecha */}
      <div
        className="absolute -top-12 right-12 w-48 h-48 rounded-full opacity-10 blur-2xl"
        style={{ backgroundColor: accentColor }}
      />
      <svg
        viewBox="0 0 100 100"
        className="hidden lg:block absolute top-24 right-16 w-16 h-16 opacity-20 animate-float-slow"
      >
        <rect
          x="20"
          y="20"
          width="60"
          height="60"
          rx="18"
          stroke={accentColor}
          strokeWidth="8"
          fill="none"
        />
        <circle cx="50" cy="50" r="12" fill={accentColor} />
      </svg>
    </div>
  );
}

export function NaranjitoSectionBackground({
  priority = false,
}: {
  priority?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none hidden md:block absolute inset-0 z-0 overflow-hidden bg-white"
    >
      <div className="relative h-full w-full opacity-45 sm:opacity-55">
        <Image
          src="/fotos/fondoNaranjito.jpeg"
          alt=""
          fill
          sizes="100vw"
          className="object-contain object-center"
          priority={priority}
        />
      </div>
    </div>
  );
}
