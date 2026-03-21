import { Info } from 'lucide-react';

export function NeutralityDisclaimer() {
  return (
    <div className="flex items-start gap-4 rounded-2xl bg-slate-100 p-6">
      <Info className="mt-0.5 h-6 w-6 shrink-0 text-slate-500" />
      <p className="type-body-sm text-slate-500">
        <strong>Nota de neutralidad:</strong> Los datos presentados en esta
        plataforma son resúmenes extraídos directamente de los planes de
        gobierno oficiales radicados ante la Registraduría Nacional del Estado
        Civil. Esta herramienta no tiene afiliación política y busca únicamente
        facilitar el acceso a la información.
      </p>
    </div>
  );
}
