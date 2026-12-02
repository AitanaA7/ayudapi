import { Eye, Lock, Stethoscope } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Indica al paciente, mientras completa su perfil, quién podrá ver cada dato
 * (RF-PAC-11): el Perfil Público (cualquiera que escanee el QR), solo médicos
 * verificados (Nivel 3) o solo médicos y almacenado cifrado (RF-PAC-02).
 */
export type Visibilidad = "cifrado" | "medicos" | "publico" | "publico-criticas";

const CONFIG: Record<Visibilidad, { className: string; icon: typeof Eye; label: string }> = {
  cifrado: { className: "bg-violet-50 text-violet-700 border-violet-200", icon: Lock, label: "Cifrado · solo médicos" },
  medicos: { className: "bg-slate-50 text-slate-600 border-slate-200", icon: Stethoscope, label: "Privado · solo médicos" },
  publico: { className: "bg-emerald-50 text-emerald-700 border-emerald-200", icon: Eye, label: "Perfil público" },
  "publico-criticas": { className: "bg-emerald-50 text-emerald-700 border-emerald-200", icon: Eye, label: "Perfil público · solo críticas" },
};

export function VisibilityTag({ className, tipo }: { className?: string; tipo: Visibilidad }) {
  // eslint-disable-next-line security/detect-object-injection -- `tipo` es un literal del union type Visibilidad, no input de usuario.
  const { className: estilo, icon: Icono, label } = CONFIG[tipo];
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap", estilo, className)}>
      <Icono aria-hidden size={11} />
      {label}
    </span>
  );
}
