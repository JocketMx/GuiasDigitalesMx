// The footer links to the existing dashboard policy even while measurement is disabled.
export const controller = "GDMXLOGISTICS, S.A.S. de C.V."
export const notice = "https://dashboard.guiasdigitales.mx/privacy"

export function PrivacyLink() {
  return <a href={notice} target="_blank" rel="noopener noreferrer"
    className="text-sm font-medium text-[#09696B] underline underline-offset-2">Aviso de privacidad</a>
}
