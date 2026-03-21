'use client';

import { BrainCircuit, Scale } from 'lucide-react';

export const Hero = () => {
  return (
    <header className="mx-auto flex w-full max-w-7xl flex-col items-start px-6 py-16 md:py-24 lg:py-32">
      <div className="mb-8 flex items-center gap-3">
        <div className="flex h-12 w-12 -rotate-6 transform items-center justify-center rounded-2xl bg-slate-900 shadow-lg">
          <Scale className="h-7 w-7 text-white" />
        </div>
        <p className="type-hero-brand font-display text-slate-900">VotoClaro</p>
      </div>

      <h1 className="mb-8 max-w-4xl text-[48px] leading-[1.1] font-bold text-slate-900">
        Compara las propuestas.
        <br />
        <span className="bg-gradient-to-r from-indigo-600 to-blue-500 bg-clip-text text-transparent">
          Decide con claridad.
        </span>
      </h1>

      <p className="type-hero-body mb-12 max-w-2xl text-slate-600">
        Analizamos los planes de gobierno de los candidatos a la presidencia.
        Una herramienta neutral y minimalista para un voto informado.
      </p>

      <div className="flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
        <button
          onClick={() =>
            document
              .getElementById('comparador')
              ?.scrollIntoView({ behavior: 'smooth' })
          }
          className="flex items-center justify-center gap-2 rounded-2xl border-2 border-slate-200 bg-white px-8 py-4 text-lg font-bold text-slate-900 transition-all hover:border-slate-900 active:scale-[0.98]"
        >
          <Scale className="h-5 w-5" />
          Comparar Candidatos
        </button>
        <button
          onClick={() =>
            document
              .getElementById('analisis-ai')
              ?.scrollIntoView({ behavior: 'smooth' })
          }
          className="flex items-center justify-center gap-2 rounded-2xl border-2 border-slate-200 bg-white px-8 py-4 text-lg font-bold text-slate-900 transition-all hover:border-slate-900 active:scale-[0.98]"
        >
          <BrainCircuit className="h-5 w-5" />
          Ver Análisis AI
        </button>
      </div>
    </header>
  );
};
