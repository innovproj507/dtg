"use client";

import { CONSENT_KEY } from "@/lib/tracking";

/** Borra la decisión y recarga: así se descargan las etiquetas y vuelve a salir el aviso. */
export default function CambiarCookies() {
  return (
    <button
      type="button"
      className="font-bold text-[#0f5f73] underline"
      onClick={() => {
        try {
          localStorage.removeItem(CONSENT_KEY);
        } catch {}
        location.reload();
      }}
    >
      Cambiar mi elección de cookies
    </button>
  );
}
