import { ChevronDown, ArrowRight, Lock, RotateCw, ChevronLeft, ChevronRight, Share, BookOpen, Copy } from "lucide-react"

/**
 * iPhone (proporción 393 × 852) con el paso 8 del formulario real (form.canadoctors.com),
 * con el nombre y el color del dispensario. Sin datos de pacientes.
 */
export function IPhoneForm({ brand, color }: { brand: string; color: string }) {
  const metal = "linear-gradient(90deg,#6e6c69 0%,#c9c6c1 4%,#8d8a86 9%,#a5a29d 50%,#8d8a86 91%,#c9c6c1 96%,#6e6c69 100%)"
  const key = "absolute w-[3px] bg-[#85827e]"
  return (
    <div role="img" aria-label={`Formulario de licencia de ${brand} en un iPhone`} className="relative mx-auto w-[300px] select-none">
      {/* Botones: acción, volumen y encendido */}
      <span className={`${key} -left-[2px] top-[112px] h-[22px] rounded-l-sm`} />
      <span className={`${key} -left-[2px] top-[156px] h-[42px] rounded-l-sm`} />
      <span className={`${key} -left-[2px] top-[208px] h-[42px] rounded-l-sm`} />
      <span className={`${key} -right-[2px] top-[176px] h-[68px] rounded-r-sm`} />

      <div className="relative rounded-[52px] p-[3px] shadow-[0_24px_48px_-16px_rgba(26,28,27,0.45)]" style={{ background: metal }}>
        <div className="rounded-[49px] bg-black p-[7px]">
          <div className="relative flex h-[606px] flex-col overflow-hidden rounded-[42px]" style={{ background: color }}>
            <div className="absolute inset-0" style={{ background: "linear-gradient(135deg,rgba(255,255,255,.22),rgba(255,255,255,.06) 60%,transparent)" }} />

            {/* Barra de estado e isla dinámica */}
            <div className="relative flex h-[46px] shrink-0 items-center justify-between px-[26px] pt-[6px] text-[13px] font-semibold text-white">
              <span className="tabular-nums">9:41</span>
              <span className="flex items-center gap-[5px]">
                <svg width="16" height="11" viewBox="0 0 16 11" fill="currentColor"><rect y="7" width="3" height="4" rx=".8" /><rect x="4.3" y="5" width="3" height="6" rx=".8" /><rect x="8.6" y="2.5" width="3" height="8.5" rx=".8" /><rect x="12.9" width="3" height="11" rx=".8" /></svg>
                <svg width="15" height="11" viewBox="0 0 15 11" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"><path d="M1 3.6a9.4 9.4 0 0 1 13 0M3.3 6.1a6 6 0 0 1 8.4 0" /><circle cx="7.5" cy="9" r=".9" fill="currentColor" /></svg>
                <svg width="24" height="12" viewBox="0 0 24 12"><rect x=".5" y=".5" width="20" height="11" rx="3.4" fill="none" stroke="currentColor" opacity=".45" /><rect x="2" y="2" width="17" height="8" rx="2.1" fill="currentColor" /><path d="M22 4v4c.8-.3 1.4-1.1 1.4-2S22.8 4.3 22 4Z" fill="currentColor" opacity=".5" /></svg>
              </span>
            </div>
            <div className="absolute left-1/2 top-[10px] h-[25px] w-[84px] -translate-x-1/2 rounded-full bg-black">
              <span className="absolute right-[8px] top-1/2 h-[9px] w-[9px] -translate-y-1/2 rounded-full bg-[#10131f] ring-1 ring-[#1d2233]" />
            </div>

            {/* Formulario real, paso 8 */}
            <div className="relative flex flex-1 flex-col justify-center px-[14px]">
              <p className="mb-4 break-words px-2 text-center text-[25px] font-bold leading-[1.1] tracking-tight text-white">{brand}</p>
              <div className="rounded-[14px] bg-white/95 p-4 text-[11px] text-gray-700 shadow-2xl">
                <div className="flex justify-between"><span className="font-semibold">Paso 8 de 10</span><span className="text-gray-500">80%</span></div>
                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-gray-200"><div className="h-full w-4/5 rounded-full" style={{ background: color }} /></div>
                <p className="mt-4 text-center text-[17px] font-bold text-gray-900">Tipo de licencia</p>
                {[["Tipo de licencia", "Renovación"], ["Lugar de recogido", "Dispensario"], ["Dispensario", "Local 1"]].map(([l, v]) => (
                  <div key={l} className="mt-3">
                    <p className="font-medium">{l}</p>
                    <div className="mt-1 flex h-[34px] items-center justify-between rounded-md border border-gray-200 bg-white px-2.5 text-[12px] text-gray-900">{v}<ChevronDown className="h-3.5 w-3.5 text-gray-400" /></div>
                  </div>
                ))}
                <div className="mt-4 flex gap-2 text-[12px] font-medium">
                  <span className="grid h-9 flex-1 place-items-center rounded-md border border-gray-200 text-gray-900">Atrás</span>
                  <span className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-md text-white" style={{ background: color }}>Siguiente <ArrowRight className="h-3.5 w-3.5" /></span>
                </div>
              </div>
            </div>

            {/* Safari */}
            <div className="relative shrink-0 bg-[#f4f4f6]/95 px-3 pb-[7px] pt-2 text-[#0a7aff]">
              <div className="flex h-[32px] items-center justify-between rounded-[10px] bg-white px-2.5 text-[11.5px] text-black shadow-[0_1px_4px_rgba(0,0,0,.12)]">
                <span className="text-[12px]">aA</span>
                <span className="flex items-center gap-1"><Lock className="h-2.5 w-2.5" />form.canadoctors.com</span>
                <RotateCw className="h-3 w-3" />
              </div>
              <div className="mt-2 flex items-center justify-between px-2">
                <ChevronLeft className="h-[18px] w-[18px]" /><ChevronRight className="h-[18px] w-[18px] text-gray-300" /><Share className="h-4 w-4" /><BookOpen className="h-4 w-4" /><Copy className="h-4 w-4 -scale-x-100" />
              </div>
              <div className="mx-auto mt-[9px] h-[4px] w-[102px] rounded-full bg-black" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
