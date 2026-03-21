import { Github } from 'lucide-react';
import Link from 'next/link';

export const Footer = () => {
  return (
    <footer className="relative mt-auto border-t border-slate-200 bg-white">
      {/* Colombian Flag Accent Bar */}
      <div className="absolute top-0 left-0 flex h-1 w-full">
        <div className="w-1/2 bg-[#FCD116]"></div>
        <div className="w-1/4 bg-[#003893]"></div>
        <div className="w-1/4 bg-[#CE1126]"></div>
      </div>

      <div className="container mx-auto px-6 py-12">
        <div className="mb-10 flex flex-col items-center justify-between gap-8 text-center md:flex-row md:items-start md:text-left">
          <div className="max-w-sm">
            <Link
              href="/"
              className="mb-4 flex items-center justify-center gap-2 text-slate-900 md:justify-start"
            >
              <span className="font-display text-xl font-bold tracking-tight md:text-2xl">
                VotoClaro
              </span>
            </Link>
            <p className="type-body-sm text-slate-500">
              Democratizando el acceso a la información política en Colombia.
              Utilizamos inteligencia artificial para analizar y comparar las
              propuestas de los candidatos de manera neutral.
            </p>
          </div>

          <div className="flex flex-col items-center justify-center pt-2 md:items-end">
            <p className="type-meta-eyebrow mb-3 text-slate-400">
              Proyecto Open Source
            </p>
            <a
              href="https://github.com/JoseCortezz25"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 shadow-sm transition-all hover:border-slate-900 hover:bg-slate-900 hover:text-white"
            >
              <Github className="h-4 w-4" />
              Creado por <span className="font-bold">JoseCortezz25</span>
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-8 text-xs text-slate-400 md:flex-row">
          <p>{new Date().getFullYear()} VotoClaro Colombia.</p>
          <p className="flex items-center gap-1">
            Diseñado con <span className="text-sm text-[#CE1126]">♥</span> para
            un voto informado.
          </p>
        </div>
      </div>
    </footer>
  );
};
